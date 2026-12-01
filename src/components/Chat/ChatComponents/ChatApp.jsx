import React, { useState, useRef, useEffect, useCallback } from 'react';
import io from 'socket.io-client';
import { NavBar } from '../../NavBar/NavBar.jsx';
import { Footer } from '../../Footer/Footer.jsx';
import { jwtDecode } from 'jwt-decode';
import './ChatApp.css';
import { SkeletonContact } from '../../../shared/ui/Skeleton.jsx';
import { Tooltip } from '../../../shared/ui/Tooltip.jsx';
import { sendPrivateMessage, sendUserMessage, getPrivateMessages, getUserMessages, getContacts, searchUsers, searchOrganizations } from '../../../services/api.js';

const socket = io('http://localhost:2690');

export const ChatApp = () => {
    const [messageInput, setMessageInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearch, setShowSearch] = useState(false);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [contactsLoading, setContactsLoading] = useState(true);
    const [currentUser, setCurrentUser] = useState(null);

    const messagesEndRef = useRef(null);
    const currentUserRef = useRef(null);
    const activeChatRef = useRef(null);

    useEffect(() => {
        currentUserRef.current = currentUser;
    }, [currentUser]);

    useEffect(() => {
        activeChatRef.current = activeChat;
    }, [activeChat]);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setCurrentUser(decoded);
                currentUserRef.current = decoded;
            } catch (e) {
                console.error('Invalid token');
            }
        }
        loadContacts();
    }, []);

    useEffect(() => {
        const handleReceiveMessage = (data) => {
            const user = currentUserRef.current;
            const chat = activeChatRef.current;
            
            if (chat && user && data.senderId !== user.uid) {
                setMessages(prev => [...prev, {
                    id: Date.now(),
                    sender: 'other',
                    content: data.message,
                    time: formatTime(data.timestamp)
                }]);
            }
        };

        socket.on('receiveMessage', handleReceiveMessage);
        return () => socket.off('receiveMessage', handleReceiveMessage);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const formatTime = (timestamp) => {
        try {
            if (!timestamp) return '--:--';
            const date = new Date(timestamp);
            if (isNaN(date.getTime())) return '--:--';
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch {
            return '--:--';
        }
    };

    const loadContacts = async () => {
        try {
            const token = localStorage.getItem('authToken');
            if (!token) return;
            
            const data = await getContacts(token);
            const allContacts = [
                ...(data.users || []).map(u => ({ ...u, type: 'user' })),
                ...(data.organizations || []).map(o => ({ ...o, type: 'organization', name: o.name }))
            ];
            setContacts(allContacts);
        } catch (error) {
            console.error('Error loading contacts:', error);
            setContacts([]);
        } finally {
            setContactsLoading(false);
        }
    };

    const handleChatClick = async (contact) => {
        const user = currentUserRef.current;
        if (!user) return;

        const receiverId = contact._id;

        socket.emit('joinRoom', { senderId: user.uid, receiverId });

        const chatData = { ...contact, receiverId };
        setActiveChat(chatData);
        activeChatRef.current = chatData;

        try {
            let oldMessages = [];
            if (contact.type === 'organization') {
                oldMessages = await getPrivateMessages(user.uid, receiverId);
            } else {
                oldMessages = await getUserMessages(user.uid, receiverId);
            }

            const formatted = [];
            if (Array.isArray(oldMessages)) {
                oldMessages.forEach(msg => {
                    formatted.push({
                        id: msg._id || Date.now(),
                        sender: msg.isSelf ? 'self' : 'other',
                        content: msg.message,
                        time: formatTime(msg.timestamp)
                    });
                });
            }

            setMessages(formatted);
        } catch (error) {
            console.error('Error fetching messages:', error);
            setMessages([]);
        }
    };

    const handleSendMessage = async () => {
        const user = currentUserRef.current;
        const chat = activeChatRef.current;
        
        if (messageInput.trim() === '' || !chat || !user) return;

        const newMessage = {
            id: Date.now(),
            sender: 'self',
            content: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, newMessage]);

        const msgContent = messageInput;
        setMessageInput('');

        try {
            if (chat.type === 'organization') {
                await sendPrivateMessage({
                    user: user.uid,
                    organization: chat.receiverId,
                    username: 'You',
                    message: msgContent
                });
            } else {
                await sendUserMessage({
                    sender: user.uid,
                    receiver: chat.receiverId,
                    message: msgContent
                });
            }

            socket.emit('sendMessage', {
                senderId: user.uid,
                receiverId: chat.receiverId,
                message: msgContent
            });
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const handleSearch = async (value) => {
        setSearchQuery(value);
        if (value.trim() !== '') {
            try {
                const users = await searchUsers(value);
                const orgs = await searchOrganizations(value);
                setSearchResults([
                    ...users.map(u => ({ ...u, type: 'user' })),
                    ...orgs.map(o => ({ ...o, type: 'organization' }))
                ]);
            } catch (error) {
                setSearchResults([]);
            }
        } else {
            setSearchResults([]);
        }
    };

    const handleSelectSearchResult = (result) => {
        setActiveChat(null);
        setMessages([]);
        handleChatClick(result);
        setSearchQuery('');
        setSearchResults([]);
        setShowSearch(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    return (
        <div className="chat-page">
            <NavBar />
            <div className="chat-container">
                <div className={`chat-sidebar ${activeChat ? 'chat-sidebar--hidden' : ''}`}>
                    <div className="chat-sidebar__header">
                        <h2>Mensajes</h2>
                        <button className="chat-sidebar__search-toggle" onClick={() => setShowSearch(!showSearch)} aria-label="Buscar contactos">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
                            </svg>
                        </button>
                    </div>

                    {showSearch && (
                        <div className="chat-sidebar__search">
                            <input
                                type="text"
                                placeholder="Buscar personas u organizaciones..."
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                                autoFocus
                            />
                            {searchResults.length > 0 && (
                                <div className="chat-sidebar__search-results">
                                    {searchResults.map(r => (
                                        <div key={r._id} className="chat-sidebar__search-result" onClick={() => handleSelectSearchResult(r)}>
                                            <div className="chat-sidebar__avatar chat-sidebar__avatar--sm" style={{ background: r.type === 'organization' ? '#1f4d3f' : '#e85d42' }}>
                                                {(r.username || r.name || '?').charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="chat-sidebar__contact-name">{r.username || r.name}</p>
                                                <span className="chat-sidebar__contact-type">{r.type === 'organization' ? 'Organizacion' : 'Voluntario'}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="chat-sidebar__contacts" data-lenis-prevent>
                        {contactsLoading ? (
                            Array.from({ length: 6 }).map((_, i) => <SkeletonContact key={i} />)
                        ) : contacts.length > 0 ? contacts.map(contact => (
                            <div
                                key={contact._id}
                                className={`chat-sidebar__contact ${activeChat?._id === contact._id ? 'chat-sidebar__contact--active' : ''}`}
                                onClick={() => handleChatClick(contact)}
                            >
                                <div className="chat-sidebar__avatar" style={{ background: contact.type === 'organization' ? '#1f4d3f' : '#e85d42' }}>
                                    {(contact.username || contact.name || '?').charAt(0).toUpperCase()}
                                </div>
                                <div className="chat-sidebar__contact-info">
                                    <p className="chat-sidebar__contact-name">{contact.username || contact.name}</p>
                                    <span className="chat-sidebar__contact-type">{contact.type === 'organization' ? 'Organizacion' : 'Voluntario'}</span>
                                </div>
                            </div>
                        )) : (
                            <div className="chat-sidebar__empty">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                                <p>No hay contactos</p>
                                <span>Busca personas u organizaciones para empezar a chatear</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className={`chat-main ${activeChat ? '' : 'chat-main--empty'}`}>
                    {activeChat ? (
                        <>
                            <div className="chat-main__header">
                                <button className="chat-main__back" onClick={() => { setActiveChat(null); activeChatRef.current = null; }} aria-label="Volver a contactos">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                        <path d="M19 12H5M12 19l-7-7 7-7"/>
                                    </svg>
                                </button>
                                <div className="chat-sidebar__avatar" style={{ background: activeChat.type === 'organization' ? '#1f4d3f' : '#e85d42' }}>
                                    {(activeChat.username || activeChat.name || '?').charAt(0).toUpperCase()}
                                </div>
                                <div className="chat-main__header-info">
                                    <h3>{activeChat.username || activeChat.name}</h3>
                                    <span>{activeChat.type === 'organization' ? 'Organizacion' : 'Voluntario'}</span>
                                </div>
                            </div>

                            <div className="chat-main__messages" data-lenis-prevent>
                                {messages.length > 0 ? messages.map(msg => (
                                    <div key={msg.id} className={`chat-msg ${msg.sender === 'self' ? 'chat-msg--self' : ''}`}>
                                        <div className="chat-msg__bubble">
                                            <p className="chat-msg__text">{msg.content}</p>
                                            <span className="chat-msg__time">{msg.time}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="chat-main__no-messages">
                                        <p>No hay mensajes aun. Envia el primero!</p>
                                    </div>
                                )}
                                <div ref={messagesEndRef}></div>
                            </div>

                            <div className="chat-main__input">
                                <input
                                    type="text"
                                    placeholder="Escribe un mensaje..."
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                />
                                <Tooltip label="Enviar mensaje">
                                    <button className="chat-main__send" onClick={handleSendMessage} disabled={messageInput.trim() === ''} aria-label="Enviar mensaje">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                            <line x1="22" y1="2" x2="11" y2="13"/>
                                            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                                        </svg>
                                    </button>
                                </Tooltip>
                            </div>
                        </>
                    ) : (
                        <div className="chat-main__placeholder">
                            <div className="chat-main__placeholder-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="64" height="64">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                                </svg>
                            </div>
                            <h2>HeartReach Chat</h2>
                            <p>Selecciona una conversacion o busca alguien para empezar a chatear</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

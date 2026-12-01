import { FaRegCommentDots } from 'react-icons/fa';
import './ChatButton.css';

export const ChatButton = ({ onClick }) => {
  // Solo visible para sesiones iniciadas (el chat es protegido)
  const hasSession = typeof window !== 'undefined' && !!localStorage.getItem('authToken');
  if (!hasSession) return null;

  return (
    <button className="chat-fab" onClick={onClick} aria-label="Abrir mensajes">
      <span className="chat-fab__pulse" aria-hidden="true"></span>
      <FaRegCommentDots className="chat-fab__icon" />
      <span className="chat-fab__label">Mensajes</span>
    </button>
  );
};

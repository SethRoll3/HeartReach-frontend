import React, { useEffect, useState } from 'react';
import { getUser } from '../../services/api';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer.jsx';
import { Skeleton } from '../../shared/ui/Skeleton.jsx';
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaIdCard,
  FaEdit,
  FaCog,
  FaStar
} from 'react-icons/fa';
import './UserProfile.css';

export const UserProfile = () => {
  const [user, setUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      try {
        const response = await getUser();
        if (response.error) {
          toast.error(
            response?.err?.data?.message ||
            response?.err?.response?.data?.message ||
            response?.err?.message ||
            'Error al obtener el usuario'
          );
        } else {
          setUser(response.data);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        toast.error('Error al obtener el usuario');
      }
      setIsLoading(false);
    };

    fetchUser();
  }, []);

  return (
    <div className="user-profile">
      <NavBar />
      <div className="user-profile__wrapper">
        {isLoading ? (
          <div className="user-profile__card">
            <div className="user-profile__avatar-section">
              <div className="user-profile__avatar-ring">
                <Skeleton variant="circle" w={116} h={116} />
              </div>
              <Skeleton variant="text" w={180} h={24} style={{ marginTop: 8 }} />
              <Skeleton variant="text" w={110} h={14} style={{ marginTop: 8 }} />
            </div>
            <div className="user-profile__info-grid">
              {Array.from({ length: 4 }).map((_, i) => (
                <div className="user-profile__info-item" key={i}>
                  <Skeleton variant="block" w={42} h={42} radius={11} />
                  <div className="user-profile__info-content" style={{ flex: 1 }}>
                    <Skeleton variant="text" w="40%" h={10} />
                    <Skeleton variant="text" w="75%" h={14} style={{ marginTop: 6 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="user-profile__actions">
              <Skeleton variant="pill" w="100%" h={50} />
            </div>
          </div>
        ) : (
          <div className="user-profile__card">
            <div className="user-profile__avatar-section">
              <div className="user-profile__avatar-ring">
                <div className="user-profile__avatar">
                  {user.imageProfile ? (
                    <img src={user.imageProfile} alt="Profile" />
                  ) : (
                    <FaUser className="user-profile__avatar-placeholder" />
                  )}
                </div>
              </div>
              <h2 className="user-profile__name">
                {user.name} {user.surname}
              </h2>
              <span className="user-profile__username">@{user.username}</span>
            </div>

            <div className="user-profile__info-grid">
              <div className="user-profile__info-item">
                <FaEnvelope className="user-profile__info-icon" />
                <div className="user-profile__info-content">
                  <span className="user-profile__info-label">Email</span>
                  <span className="user-profile__info-value">{user.email}</span>
                </div>
              </div>
              <div className="user-profile__info-item">
                <FaPhone className="user-profile__info-icon" />
                <div className="user-profile__info-content">
                  <span className="user-profile__info-label">Teléfono</span>
                  <span className="user-profile__info-value">{user.phone}</span>
                </div>
              </div>
              <div className="user-profile__info-item">
                <FaIdCard className="user-profile__info-icon" />
                <div className="user-profile__info-content">
                  <span className="user-profile__info-label">DPI</span>
                  <span className="user-profile__info-value">{user.dpi}</span>
                </div>
              </div>
              <div className="user-profile__info-item">
                <FaStar className="user-profile__info-icon" />
                <div className="user-profile__info-content">
                  <span className="user-profile__info-label">Habilidades</span>
                  <span className="user-profile__info-value">{user.habilities || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="user-profile__actions">
              <Link to="/userEditProfile" className="user-profile__edit-btn">
                <FaEdit /> Editar Perfil
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

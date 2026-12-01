import React, { useEffect, useState } from 'react';
import { getUser, updateUser } from '../../services/api';
import toast from 'react-hot-toast';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer.jsx';
import { Skeleton } from '../../shared/ui/Skeleton.jsx';
import {
  FaCamera,
  FaSave,
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaIdCard,
  FaAt,
  FaStar
} from 'react-icons/fa';
import './UserEditProfile.css';

export const UserEditProfile = () => {
  const [user, setUser] = useState({
    name: '',
    surname: '',
    email: '',
    phone: '',
    dpi: '',
    username: '',
    habilities: '',
    imageProfile: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const toggleEdit = () => setIsEditable(!isEditable);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setUser((prev) => ({ ...prev, imageProfile: reader.result }));
      };
    }
  };

  const handleSave = async () => {
    try {
      const response = await updateUser(user);
      if (response.error) {
        toast.error(
          response?.err?.data?.message ||
          response?.err?.response?.data?.message ||
          response?.err?.message ||
          'Error al actualizar el perfil'
        );
      } else {
        toast.success('Perfil actualizado exitosamente');
        setIsEditable(false);
      }
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Error al actualizar el perfil');
    }
  };

  const fields = [
    { name: 'name', label: 'Nombre', icon: <FaUser />, type: 'text' },
    { name: 'surname', label: 'Apellido', icon: <FaUser />, type: 'text' },
    { name: 'email', label: 'Correo electrónico', icon: <FaEnvelope />, type: 'email' },
    { name: 'phone', label: 'Teléfono', icon: <FaPhone />, type: 'text' },
    { name: 'dpi', label: 'DPI', icon: <FaIdCard />, type: 'text' },
    { name: 'username', label: 'Username', icon: <FaAt />, type: 'text' },
  ];

  return (
    <div className="edit-profile">
      <NavBar />
      <div className="edit-profile__wrapper">
        {isLoading ? (
          <div className="edit-profile__card">
            <div className="edit-profile__avatar-section">
              <div className="edit-profile__avatar-ring">
                <Skeleton variant="circle" w={116} h={116} />
              </div>
              <Skeleton variant="text" w={180} h={24} style={{ marginTop: 8 }} />
              <Skeleton variant="text" w={110} h={14} style={{ marginTop: 8 }} />
            </div>
            <div className="edit-profile__form">
              <div className="edit-profile__fields">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div className="edit-profile__field" key={i}>
                    <Skeleton variant="text" w="35%" h={12} />
                    <Skeleton variant="block" w="100%" h={50} radius={12} style={{ marginTop: 6 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="edit-profile__card">
            <div className="edit-profile__avatar-section">
              <div className="edit-profile__avatar-ring">
                <div className="edit-profile__avatar">
                  {user.imageProfile ? (
                    <img src={user.imageProfile} alt="Profile" />
                  ) : (
                    <FaUser className="edit-profile__avatar-placeholder" />
                  )}
                  {isEditable && (
                    <label className="edit-profile__camera-overlay" htmlFor="avatar-upload">
                      <FaCamera />
                      <input
                        type="file"
                        id="avatar-upload"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </label>
                  )}
                </div>
              </div>
              <h2 className="edit-profile__name">
                {user.name} {user.surname}
              </h2>
              <span className="edit-profile__username">@{user.username}</span>
            </div>

            <div className="edit-profile__form">
              <div className="edit-profile__fields">
                {fields.map((field) => (
                  <div key={field.name} className="edit-profile__field">
                    <label htmlFor={field.name}>
                      {field.icon} {field.label}
                    </label>
                    <input
                      id={field.name}
                      type={field.type}
                      name={field.name}
                      value={user[field.name] || ''}
                      onChange={handleChange}
                      disabled={!isEditable}
                    />
                  </div>
                ))}
                <div className="edit-profile__field edit-profile__field--full">
                  <label htmlFor="habilities">
                    <FaStar /> Habilidades
                  </label>
                  <textarea
                    id="habilities"
                    name="habilities"
                    value={user.habilities || ''}
                    onChange={handleChange}
                    disabled={!isEditable}
                    rows="4"
                  />
                </div>
              </div>

              <div className="edit-profile__actions">
                {isEditable ? (
                  <>
                    <button className="edit-profile__btn edit-profile__btn--cancel" onClick={toggleEdit}>
                      <FaTimes /> Cancelar
                    </button>
                    <button className="edit-profile__btn edit-profile__btn--save" onClick={handleSave}>
                      <FaSave /> Guardar
                    </button>
                  </>
                ) : (
                  <button className="edit-profile__btn edit-profile__btn--edit" onClick={toggleEdit}>
                    <FaCamera /> Editar Perfil
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

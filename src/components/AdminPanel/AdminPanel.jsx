import React, { useState } from 'react';
import { useAdminPanel } from '../../shared/hooks/useAdminPanel';
import './AdminPanel.css';
import { SkeletonUserRow } from '../../shared/ui/Skeleton.jsx';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer';
import defaultImage from '../../assets/img/default.png';
import {
  FaUsers,
  FaUserShield,
  FaSearch,
  FaEdit,
  FaEnvelope,
  FaPhone,
  FaIdCard,
  FaAt
} from 'react-icons/fa';

export const AdminPanel = () => {
  const { users = [], admins = [], adminAssociations = [], loading, error } = useAdminPanel();
  const [activeTab, setActiveTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');

  const filterList = (list) =>
    list.filter(
      (u) =>
        u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.surname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.username?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const tabs = [
    { id: 'users', label: 'Usuarios', icon: <FaUsers />, count: users.length },
    { id: 'admins', label: 'Admins', icon: <FaUserShield />, count: admins.length },
    { id: 'associations', label: 'Admin Associations', icon: <FaUserShield />, count: adminAssociations.length },
  ];

  const activeList =
    activeTab === 'users'
      ? filterList(users)
      : activeTab === 'admins'
      ? filterList(admins)
      : filterList(adminAssociations);

  return (
    <div className="admin-panel">
      <NavBar />
      <div className="admin-panel__container">
        <div className="admin-panel__header">
          <div className="admin-panel__header-text">
            <FaUserShield className="admin-panel__header-icon" />
            <div>
              <h1>Admin Panel</h1>
              <p>Gestiona usuarios, administradores y asociaciones</p>
            </div>
          </div>
          <div className="admin-panel__stats">
            <div className="admin-panel__stat">
              <span className="admin-panel__stat-number">{users.length}</span>
              <span className="admin-panel__stat-label">Usuarios</span>
            </div>
            <div className="admin-panel__stat">
              <span className="admin-panel__stat-number">{admins.length}</span>
              <span className="admin-panel__stat-label">Admins</span>
            </div>
            <div className="admin-panel__stat">
              <span className="admin-panel__stat-number">{adminAssociations.length}</span>
              <span className="admin-panel__stat-label">Asociaciones</span>
            </div>
          </div>
        </div>

        <div className="admin-panel__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`admin-panel__tab ${activeTab === tab.id ? 'admin-panel__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span className="admin-panel__tab-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="admin-panel__search">
          <FaSearch className="admin-panel__search-icon" />
          <input
            type="text"
            placeholder="Buscar por nombre, email o username..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="admin-panel__list">
          {error && <p className="admin-panel__error">{error}</p>}
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <SkeletonUserRow key={i} />)
          ) : activeList.length === 0 ? (
            <div className="admin-panel__empty">
              <FaUsers className="admin-panel__empty-icon" />
              <p>No se encontraron resultados.</p>
            </div>
          ) : (
            activeList.map((user) => (
              <div key={user._id} className="admin-panel__user-card">
                <div className="admin-panel__user-avatar">
                  <img
                    src={user.imageProfile && user.imageProfile.length > 0 ? user.imageProfile[0] : defaultImage}
                    alt={user.name}
                  />
                </div>
                <div className="admin-panel__user-info">
                  <h3 className="admin-panel__user-name">
                    {user.name} {user.surname}
                  </h3>
                  <div className="admin-panel__user-details">
                    <span>
                      <FaIdCard /> {user.dpi}
                    </span>
                    <span>
                      <FaAt /> {user.username}
                    </span>
                    <span>
                      <FaEnvelope /> {user.email}
                    </span>
                    <span>
                      <FaPhone /> {user.phone}
                    </span>
                  </div>
                  {user.habilities && (
                    <span className="admin-panel__user-skills">
                      <FaEdit /> {user.habilities}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

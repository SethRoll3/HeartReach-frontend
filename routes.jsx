import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ProtectedRoute } from './src/components/ProtectedRoute.jsx';
import { Spinner } from './src/assets/spinner/spinner.jsx';
import { PageTransition } from './src/shared/motion/PageTransition.jsx';

// Code-splitting por ruta: cada vista se carga bajo demanda.
const Login = lazy(() => import('./src/components/Login.jsx').then(m => ({ default: m.Login })));
const HomePage = lazy(() => import('./src/components/HomePage/HomePage.jsx').then(m => ({ default: m.HomePage })));
const OrganizationView = lazy(() => import('./src/components/Organization/OrganizationView.jsx').then(m => ({ default: m.OrganizationView })));
const InfoOrganization = lazy(() => import('./src/components/Organization/InfoOrganization.jsx').then(m => ({ default: m.InfoOrganization })));
const UserProfile = lazy(() => import('./src/components/UserProfile/UserProfile.jsx').then(m => ({ default: m.UserProfile })));
const UserEditProfile = lazy(() => import('./src/components/UserEditProfile/UserEditProfile.jsx').then(m => ({ default: m.UserEditProfile })));
const ChatApp = lazy(() => import('./src/components/Chat/ChatComponents/ChatApp.jsx').then(m => ({ default: m.ChatApp })));
const VolunteerRegistrationForm = lazy(() => import('./src/volunteer/VolunteerRegister.jsx').then(m => ({ default: m.VolunteerRegistrationForm })));
const InfoVoluntering = lazy(() => import('./src/volunteer/InfoVoluntering.jsx').then(m => ({ default: m.InfoVoluntering })));
const VoluntersView = lazy(() => import('./src/volunteer/VolunteersView.jsx').then(m => ({ default: m.VoluntersView })));
const EditOrganization = lazy(() => import('./src/components/Organization/EditOrganization.jsx').then(m => ({ default: m.EditOrganization })));
const SoliOrganization = lazy(() => import('./src/components/Organization/SoliOrganization.jsx').then(m => ({ default: m.SoliOrganization })));
const Solicitudes = lazy(() => import('./src/components/Solicitudes/Solicitudes.jsx').then(m => ({ default: m.Solicitudes })));
const AdminPanel = lazy(() => import('./src/components/AdminPanel/AdminPanel.jsx').then(m => ({ default: m.AdminPanel })));
const AboutUs = lazy(() => import('./src/components/AboutUs/AboutUs.jsx').then(m => ({ default: m.AboutUs })));
const NotFound = lazy(() => import('./src/components/NotFound/NotFound.jsx').then(m => ({ default: m.NotFound })));

export const AppRoutes = () => {
  const location = useLocation();
  return (
    <Suspense fallback={<Spinner />}>
      <PageTransition key={location.pathname}>
      <Routes location={location}>
        {/* Públicas */}
        <Route path='/' element={<Navigate to="/login" />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<HomePage />} />
        <Route path='/AboutUs' element={<AboutUs />} />
        <Route path='/organizations' element={<OrganizationView />} />
        <Route path='/infoOrganization/:id' element={<InfoOrganization />} />

        {/* Requieren sesión (cualquier rol) */}
        <Route path='/userProfile' element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path='/userEditProfile' element={<ProtectedRoute><UserEditProfile /></ProtectedRoute>} />
        <Route path='/Chat' element={<ProtectedRoute><ChatApp /></ProtectedRoute>} />
        <Route path='/infoVoluntering/:id' element={<ProtectedRoute><InfoVoluntering /></ProtectedRoute>} />
        <Route path='/VoluntersView' element={<ProtectedRoute><VoluntersView /></ProtectedRoute>} />
        <Route path='/SoliOrganization' element={<ProtectedRoute><SoliOrganization /></ProtectedRoute>} />

        {/* Solo administradores de asociación */}
        <Route path='/VolunteerRegister' element={<ProtectedRoute roles={['ADMIN-ASOCIATION']}><VolunteerRegistrationForm /></ProtectedRoute>} />
        <Route path='/EditOrganization' element={<ProtectedRoute roles={['ADMIN-ASOCIATION']}><EditOrganization /></ProtectedRoute>} />

        {/* Solo administradores de plataforma */}
        <Route path='/Solicitudes' element={<ProtectedRoute roles={['ADMIN']}><Solicitudes /></ProtectedRoute>} />
        <Route path='/AdminPanel' element={<ProtectedRoute roles={['ADMIN']}><AdminPanel /></ProtectedRoute>} />

        {/* 404 */}
        <Route path='*' element={<NotFound />} />
      </Routes>
      </PageTransition>
    </Suspense>
  );
};

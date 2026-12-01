import { AppRoutes } from '../routes.jsx';
import { Toaster } from "react-hot-toast";
import { ChatButton } from './components/Chat/ChatButton/ChatButton.jsx';
import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import { SmoothScroll } from './shared/motion/SmoothScroll.jsx';
import { ScrollProgress } from './shared/motion/ScrollProgress.jsx';
import { BackToTop } from './shared/motion/BackToTop.jsx';
import { useNavigate } from 'react-router-dom';

function App() {
  const navigate = useNavigate();

  const handleChatButtonClick = () => {
    navigate('/Chat');
  };

  return (
    <ErrorBoundary>
      <SmoothScroll>
        <ScrollProgress />
        <AppRoutes />
        <Toaster
          position='bottom-right'
          reverseOrder={false}
          toastOptions={{
            duration: 3500,
            style: {
              background: 'var(--surface)',
              color: 'var(--text)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--r-md)',
              boxShadow: 'var(--sh-lg)',
              fontFamily: 'var(--font-body)',
              padding: '0.85rem 1rem',
            },
            success: { iconTheme: { primary: 'var(--brand)', secondary: '#fff' } },
            error: { iconTheme: { primary: 'var(--danger)', secondary: '#fff' } },
          }}
        />
        <ChatButton onClick={handleChatButtonClick} />
        <BackToTop />
      </SmoothScroll>
    </ErrorBoundary>
  );
}

export default App;

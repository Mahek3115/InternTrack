import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { ToastProvider } from './components/Toast';
import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import AddInternshipPage from './pages/AddInternshipPage';
import { checkHealth } from './services/api';

function getPageMeta(pathname) {
  if (pathname === '/') {
    return {
      title: 'Dashboard',
      subtitle: 'Overview of your internship application pipeline',
    };
  }
  if (pathname === '/applications') {
    return {
      title: 'Manage Applications',
      subtitle: 'Search, filter, update, or remove your tracked internships',
    };
  }
  if (pathname === '/add') {
    return {
      title: 'Add Internship',
      subtitle: 'Record a new internship application',
    };
  }
  if (pathname.startsWith('/edit/')) {
    return {
      title: 'Edit Internship',
      subtitle: 'Update status, compensation, or notes',
    };
  }
  return {
    title: 'InternTrack',
    subtitle: 'Student Internship Application Management System',
  };
}

function AppLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');

  const meta = getPageMeta(location.pathname);

  useEffect(() => {
    let active = true;

    const verifyHealth = async () => {
      try {
        const res = await checkHealth();
        if (active) {
          setApiStatus(res.success ? 'online' : 'offline');
        }
      } catch {
        if (active) {
          setApiStatus('offline');
        }
      }
    };

    verifyHealth();
    const interval = setInterval(verifyHealth, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-area">
        <Topbar
          title={meta.title}
          subtitle={meta.subtitle}
          apiStatus={apiStatus}
          onOpenMenu={() => setSidebarOpen(true)}
        />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/add" element={<AddInternshipPage />} />
            <Route path="/edit/:id" element={<AddInternshipPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ToastProvider>
  );
}

import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { ToastProvider } from './contexts/ToastContext.jsx';
import { isConfigured } from './lib/supabase.js';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import SetupPage from './pages/SetupPage.jsx';
import StretchDetailPage from './pages/StretchDetailPage.jsx';
import StretchEditPage from './pages/StretchEditPage.jsx';
import StretchListPage from './pages/StretchListPage.jsx';
import StretchNewPage from './pages/StretchNewPage.jsx';

export default function App() {
  if (!isConfigured) return <SetupPage />;

  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="stretches" element={<StretchListPage />} />
            <Route path="stretches/:id" element={<StretchDetailPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="stretches/new" element={<StretchNewPage />} />
              <Route path="stretches/:id/edit" element={<StretchEditPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}

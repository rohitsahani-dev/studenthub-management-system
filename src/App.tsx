import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { StudentProvider } from './context/StudentContext';
import { Analytics } from './pages/Analytics';
import { Dashboard } from './pages/Dashboard';
import { EditStudent } from './pages/EditStudent';
import { RegisterStudent } from './pages/RegisterStudent';
import { Settings } from './pages/Settings';
import { StudentDetails } from './pages/StudentDetails';
import { Students } from './pages/Students';

export default function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/register" element={<RegisterStudent />} />
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/students/:id/edit" element={<EditStudent />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </StudentProvider>
  );
}

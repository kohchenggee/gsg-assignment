import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { Container} from '@mui/material';
import { RouterNavTabs } from './RouterNavBar';
import Teachers from './Teachers/Teachers';
import Classes from './Classes/Classes';
import { AddTeacherForm } from './Teachers/AddTeacherForm';

function AddTeacherRoute() {
  const navigate = useNavigate();
  return <AddTeacherForm onCancel={() => navigate('/classes')} />;
}

export function App() {
  return (
    <div style={{ backgroundColor: '#E2E2E2', height: '100vh' }}>
      <RouterNavTabs />
      <Container sx={{ px: 6, py: 5 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/classes" replace />} />
          <Route
            path="/classes"
            element={
              <Classes />
            }
          />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/teachers/add" element={<AddTeacherRoute />} />
        </Routes>
      </Container>
    </div>
  );
}

export default App;

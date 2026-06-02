import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './contexts/AuthContext';
import LuxuryLoader from './components/common/LuxuryLoader';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LuxuryLoader duration={5000} onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </Router>
      )}
    </>
  );
}

export default App;

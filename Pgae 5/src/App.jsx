import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import WithinHostSimulationPage from './page5/WithinHostSimulationPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<WithinHostSimulationPage />} />
          <Route path="/organ-simulator" element={<WithinHostSimulationPage />} />
          <Route path="*" element={<Navigate to="/organ-simulator" replace />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
}

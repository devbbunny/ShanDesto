import { useState } from 'react'
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from './layout/applayout';
import Dashboard from './pages/dashboard/Dashboard';
import { PagetitleProvide } from './context/PageTitleContext';
import PatientScreen from './pages/patient/patientscreen';

function App() {
  return (
    <BrowserRouter>
      <PagetitleProvide>
        <Routes>
            <Route element={<AppLayout />}>
            <Route path='/' element={<Dashboard />} />
            <Route path='/patient' element={<PatientScreen />} />
          </Route>
        </Routes>
      </PagetitleProvide>
    </BrowserRouter>
  );
};

export default App

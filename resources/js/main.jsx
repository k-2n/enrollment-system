import './bootstrap';
import '../css/app.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";

import EnrollmentForm from './pages/EnrollmentForm.jsx'
import LoginPage from './pages/Login.jsx'
import Enrollments from './pages/Enrollments.jsx'

const root = document.getElementById("root");

createRoot(root).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/enrollment-form" element={<EnrollmentForm />} />
                
                <Route path="/staff/login" element={<LoginPage />} />
                <Route path="/staff/enrollments" element={<Enrollments />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
)

import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet";

// 🔹 Páginas
import Dashboard from "@/pages/Dashboard";
import Clientes from "@/pages/Clientes";
import LibrosContables from "@/pages/LibrosContables";
import Declaraciones from "@/pages/Declaraciones";
import Reportes from "@/pages/Reportes";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";

// 🔹 Toaster (notificaciones)
import { Toaster } from 'sonner';

// 🔹 Contexto de autenticación
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// 🔹 Ruta protegida
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Helmet>
          <title>ContaPro - Sistema de Contabilidad Perú</title>
          <meta
            name="description"
            content="Sistema automatizado de contabilidad para contadores públicos del Perú. Gestión de clientes, libros contables, declaraciones SUNAT y reportes."
          />
        </Helmet>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/clientes" element={<PrivateRoute><Clientes /></PrivateRoute>} />
          <Route path="/libros-contables" element={<PrivateRoute><LibrosContables /></PrivateRoute>} />
          <Route path="/declaraciones" element={<PrivateRoute><Declaraciones /></PrivateRoute>} />
          <Route path="/reportes" element={<PrivateRoute><Reportes /></PrivateRoute>} />
        </Routes>

        {/* 🔹 Componente global para toasts */}
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </Router>
  );
}

export default App;

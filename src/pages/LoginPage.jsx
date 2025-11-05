import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner'; // ✅ toast directo
import { useAuth } from '@/contexts/AuthContext';
import { BookOpen, LogIn, Mail, Lock } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulamos llamada a API
    setTimeout(() => {
      const success = login(email, password);
      if (success) {
        toast.success('✅ ¡Bienvenido de nuevo! Has iniciado sesión correctamente.');
        navigate('/dashboard');
      } else {
        toast.error('❌ Error de autenticación. El email o la contraseña son incorrectos.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Iniciar Sesión - ContaPro</title>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-slate-200">
            <div className="text-center mb-8">
              <div className="flex justify-center items-center gap-3 mb-4">
                <BookOpen className="w-10 h-10 text-blue-600" />
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  ContaPro
                </span>
              </div>
              <h1 className="text-2xl font-bold text-slate-800">Bienvenido de Nuevo</h1>
              <p className="text-slate-500">Inicia sesión para acceder a tu dashboard.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="tu@correo.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg text-lg py-6 hover:opacity-90 transition-all"
              >
                {isLoading ? 'Iniciando...' : (
                  <>
                    <LogIn className="mr-2 h-5 w-5" />
                    Iniciar Sesión
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500">
                ¿No tienes una cuenta?{' '}
                <span
                  onClick={() => navigate('/')}
                  className="font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  Obtén tu acceso
                </span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginPage;

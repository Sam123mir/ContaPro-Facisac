import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, TrendingUp, Shield, Zap, FileText, BarChart3, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';


const LandingPage = () => {
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleGetAccess = () => {
        toast({
            title: "🚀 ¡Próximamente!",
            description: "Esta función estará disponible muy pronto para que puedas adquirir tu acceso.",
        });
    };

    const features = [
        {
            icon: Zap,
            title: "Automatización Inteligente",
            description: "Conecta con SUNAT y automatiza la carga de datos para ahorrar tiempo y reducir errores.",
        },
        {
            icon: Users,
            title: "Gestión Centralizada",
            description: "Administra todos tus clientes, sus credenciales y obligaciones desde un solo lugar.",
        },
        {
            icon: FileText,
            title: "Libros y Declaraciones",
            description: "Genera libros electrónicos (PLE) y declaraciones (PDT) de forma rápida y segura.",
        },
        {
            icon: BarChart3,
            title: "Reportes Financieros",
            description: "Crea balances, estados de resultados y otros reportes clave con solo unos clics.",
        },
    ];

    return (
        <>
            <Helmet>
                <title>ContaPro - La Revolución Contable para Contadores en Perú</title>
            </Helmet>
            <div className="min-h-screen bg-slate-50">
                <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
                    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <BookOpen className="w-8 h-8 gradient-text" />
                            <span className="text-2xl font-bold gradient-text">ContaPro</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" onClick={handleGetAccess}>Obtener Mi Acceso</Button>
                            <Button onClick={() => navigate('/login')} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                                Iniciar Sesión
                            </Button>
                        </div>
                    </div>
                </header>

                <main className="pt-24">
                    {/* Hero Section */}
                    <section className="text-center py-20 px-6 bg-gradient-to-b from-white to-blue-50">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
                                La <span className="gradient-text">Revolución Contable</span> para Contadores en Perú
                            </h1>
                            <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
                                Olvídate del trabajo manual. Con ContaPro, automatiza tus procesos, gestiona a tus clientes y cumple con la SUNAT sin complicaciones.
                            </p>
                            <div className="mt-10 flex justify-center gap-4">
                                <Button size="lg" onClick={handleGetAccess} className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
                                    <TrendingUp className="mr-2 h-5 w-5" /> Obtener Mi Acceso Contable
                                </Button>
                                <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
                                    <Shield className="mr-2 h-5 w-5" /> Ya tengo cuenta
                                </Button>
                            </div>
                        </motion.div>
                    </section>

                    {/* Features Section */}
                    <section className="py-20 px-6 bg-white">
                        <div className="container mx-auto">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Todo lo que necesitas, en un solo lugar</h2>
                                <p className="mt-4 text-slate-600 max-w-xl mx-auto">
                                    Diseñado por contadores para contadores. Potencia tu productividad y ofrece un mejor servicio.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="bg-slate-50 p-8 rounded-xl border border-slate-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                    >
                                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                                            <feature.icon className="h-6 w-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                        <p className="text-slate-600">{feature.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="bg-slate-900 text-white py-8">
                    <div className="container mx-auto px-6 text-center">
                        <p className="text-slate-400">&copy; 2025 ContaPro. Todos los derechos reservados. Creado para contadores peruanos.</p>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default LandingPage;
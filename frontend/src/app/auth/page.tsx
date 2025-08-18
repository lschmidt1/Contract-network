'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  UserCheck, 
  Users, 
  Star, 
  Shield, 
  Eye, 
  EyeOff,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Clock,
  Wrench,
  Home,
  Zap,
  MessageCircle,
  Phone,
  IdCard
} from 'lucide-react';

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const { isAuthenticated, checkAuth, login, register } = useAuthStore();
  const router = useRouter();

  // Check if user is already authenticated
  useEffect(() => {
    const checkAuthentication = async () => {
      const authenticated = await checkAuth();
      if (authenticated) {
        router.push('/dashboard');
      }
    };
    
    checkAuthentication();
  }, [checkAuth, router]);

  // If user is authenticated, don't render the auth page
  if (isAuthenticated) {
    return null;
  }

  const features = [
    {
      icon: IdCard,
      title: "Verificación de Identidad Argentina",
      description: "Verificamos la identidad de todos los profesionales con DNI argentino para garantizar seguridad y confianza.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: MessageCircle,
      title: "Conexión Directa y Gratuita", 
      description: "Conectamos familias con profesionales sin costo. Los pagos y acuerdos se manejan directamente entre las partes.",
      color: "bg-green-50 text-green-600"
    },
    {
      icon: Star,
      title: "Sistema de Reputación",
      description: "Calificaciones y reseñas reales de trabajos anteriores para tomar decisiones informadas.",
      color: "bg-yellow-50 text-yellow-600"
    },
    {
      icon: Shield,
      title: "Plataforma Segura",
      description: "Información personal protegida. Solo compartimos datos de contacto cuando ambas partes están interesadas.",
      color: "bg-purple-50 text-purple-600"
    }
  ];

  const stats = [
    { number: "15K+", label: "Profesionales Verificados" },
    { number: "50K+", label: "Conexiones Exitosas" },
    { number: "4.9★", label: "Calificación Promedio" },
    { number: "100%", label: "Gratis" }
  ];

  const serviceCategories = [
    { icon: Wrench, name: "Plomería", color: "text-blue-600" },
    { icon: Zap, name: "Electricidad", color: "text-yellow-600" },
    { icon: Home, name: "Limpieza", color: "text-green-600" },
    { icon: UserCheck, name: "Jardinería", color: "text-emerald-600" }
  ];

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    // This would be handled by the auth store
    console.log('Auth action triggered');
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3JrZXJzJTIwY29uc3RydWN0aW9uJTIwZWxlY3RyaWNpYW4lMjBwbHVtYmVyfGVufDF8fHx8MTc1NTIyNjMxNHww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Profesionales trabajando"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-blue-800/90 to-indigo-900/95"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-white">
            <h1 className="text-xl">TrabAppo</h1>
            <p className="text-xs text-blue-200">Siempre Gratis</p>
          </div>
          <div className="hidden md:flex space-x-6 text-white/90">
            <a href="#" className="hover:text-white transition-colors">Cómo funciona</a>
            <a href="#" className="hover:text-white transition-colors">Profesionales</a>
            <a href="#" className="hover:text-white transition-colors">Soporte</a>
          </div>
        </div>
      </nav>

      <div className="flex min-h-[calc(100vh-80px)] relative z-10">
        {/* Left side - Hero Content */}
        <div className="flex-1 px-6 py-12 flex flex-col justify-center">
          <div className="max-w-xl mx-auto lg:mx-0 lg:mr-12">
            {/* Hero Section */}
            <div className="mb-12">
              <Badge className="mb-4 bg-green-500/20 text-green-200 border-green-400/30">
                🇦🇷 100% Gratis - Verificación Argentina
              </Badge>
              <h1 className="text-4xl lg:text-5xl mb-6 text-white leading-tight">
                Conecta con profesionales
                <span className="block text-blue-200">verificados cerca tuyo</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                La plataforma gratuita que conecta familias argentinas con profesionales del hogar 
                verificados con DNI. Sin comisiones, sin costos ocultos.
              </p>
              
              {/* Service Categories */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                {serviceCategories.map((category, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-2 mx-auto w-fit">
                      <category.icon className={`h-6 w-6 text-white`} />
                    </div>
                    <div className="text-sm text-blue-200">{category.name}</div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl text-white mb-1">{stat.number}</div>
                    <div className="text-sm text-blue-200">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
                  Buscar Profesional
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Registrarme como Profesional
                </Button>
              </div>

              {/* Value Proposition */}
              <div className="bg-white/15 backdrop-blur-sm rounded-lg p-4 mb-8">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-300" />
                  <span className="text-white text-sm">100% Gratuito para todos</span>
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <IdCard className="h-5 w-5 text-green-300" />
                  <span className="text-white text-sm">Verificación con DNI argentino</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-green-300" />
                  <span className="text-white text-sm">Contacto directo entre las partes</span>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <div className={`p-2 rounded-lg ${feature.color} bg-white`}>
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-white mb-2">{feature.title}</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Auth Form */}
        <div className="w-full max-w-md bg-white flex items-center justify-center px-6 py-12">
          <Card className="w-full max-w-sm border-0 shadow-xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-2xl mb-2">
                {isLogin ? "Bienvenido de vuelta" : "Únete gratis"}
              </CardTitle>
              <p className="text-muted-foreground text-sm">
                {isLogin 
                  ? "Inicia sesión para conectar con profesionales" 
                  : "Crea tu cuenta gratis en menos de 2 minutos"
                }
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleAuth} className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Email</label>
                  <Input 
                    type="email" 
                    placeholder="tu@email.com"
                    className="h-11"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Contraseña</label>
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••"
                      className="h-11 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                
                {!isLogin && (
                  <div>
                    <label className="block text-sm mb-2">Tipo de cuenta</label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="h-11" type="button">
                        Cliente
                      </Button>
                      <Button variant="outline" className="h-11" type="button">
                        Profesional
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Los profesionales deben verificar su identidad con DNI argentino
                    </p>
                  </div>
                )}

                <Button 
                  type="submit"
                  className="w-full h-11 bg-blue-600 hover:bg-blue-700" 
                >
                  {isLogin ? "Iniciar Sesión" : "Crear Cuenta Gratis"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              <div className="text-center space-y-4">
                {isLogin && (
                  <a href="#" className="text-sm text-blue-600 hover:underline">
                    ¿Olvidaste tu contraseña?
                  </a>
                )}
                
                <div className="text-sm text-muted-foreground">
                  {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}
                  <button 
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-blue-600 hover:underline ml-1"
                  >
                    {isLogin ? "Créala gratis" : "Inicia sesión"}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

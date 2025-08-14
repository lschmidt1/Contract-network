'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';
import { Wrench, Users, Star, CheckCircle } from 'lucide-react';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { isAuthenticated, checkAuth } = useAuthStore();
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="flex min-h-screen">
        {/* Left Side - Features */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 p-12 text-white">
          <div className="max-w-md mx-auto">
            <div className="mb-12">
              <h1 className="text-4xl font-bold mb-4">
                Contract Network
              </h1>
              <p className="text-xl text-blue-100">
                La plataforma líder para conectar trabajadores calificados con clientes en Argentina
              </p>
            </div>

            {/* Features */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Wrench className="h-8 w-8 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Trabajadores Verificados</h3>
                  <p className="text-blue-100">
                    Todos nuestros trabajadores pasan por un proceso de verificación riguroso
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Users className="h-8 w-8 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Comunidad Confiable</h3>
                  <p className="text-blue-100">
                    Miles de clientes satisfechos confían en nuestra plataforma
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <Star className="h-8 w-8 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Calificaciones Reales</h3>
                  <p className="text-blue-100">
                    Sistema de reseñas y calificaciones para garantizar la calidad
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-8 w-8 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Pagos Seguros</h3>
                  <p className="text-blue-100">
                    Integración con MercadoPago para transacciones seguras
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-blue-500">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm text-blue-200">Trabajadores</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">1000+</div>
                  <div className="text-sm text-blue-200">Clientes</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">4.8★</div>
                  <div className="text-sm text-blue-200">Calificación</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Forms */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Contract Network
              </h1>
              <p className="text-gray-600">
                Conectando trabajadores con clientes
              </p>
            </div>

            {/* Auth Forms */}
            {isLogin ? (
              <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
            )}

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-gray-500">
              <p>
                Al continuar, aceptas nuestros{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  Términos de Servicio
                </a>{' '}
                y{' '}
                <a href="#" className="text-blue-600 hover:text-blue-500">
                  Política de Privacidad
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

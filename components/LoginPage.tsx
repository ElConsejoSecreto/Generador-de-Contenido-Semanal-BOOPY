import React from 'react';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-md mx-auto bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-700">
                <div className="text-center mb-8">
                     <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                        BOOPY
                    </h1>
                    <p className="text-gray-300 mt-2">Tu copiloto de contenido IA.</p>
                </div>
                
                <div className="space-y-4">
                    <button 
                        onClick={onLogin} 
                        className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                    >
                        <i className="fab fa-google text-red-500"></i>
                        Registrarse con Google
                    </button>
                    <button 
                        onClick={onLogin} 
                        className="w-full flex items-center justify-center gap-3 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-envelope"></i>
                        Registrarse con Correo
                    </button>
                </div>

                <p className="text-center text-xs text-gray-500 mt-8">
                    Al registrarte, aceptas nuestros Términos de Servicio.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
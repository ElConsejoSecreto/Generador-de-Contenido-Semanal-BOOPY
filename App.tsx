import React, { useState } from 'react';
import ContentGeneratorPage from './components/ContentGeneratorPage';
import LoginPage from './components/LoginPage';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 font-sans">
            {isAuthenticated ? <ContentGeneratorPage /> : <LoginPage onLogin={handleLogin} />}
        </div>
    );
};

export default App;
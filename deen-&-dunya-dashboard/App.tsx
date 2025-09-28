import React, { useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { useTheme } from './hooks/useTheme';
import { useAuth } from './hooks/useAuth';
import DashboardPage from './pages/DashboardPage';
import AuthPage from './pages/AuthPage';

/**
 * This component handles the core application logic:
 * 1. Applies the correct theme (light/dark) to the entire app.
 * 2. Shows a loading state while checking for a user session.
 * 3. Renders the main Dashboard if the user is logged in, otherwise shows the Auth page.
 */
const AppRouter: React.FC = () => {
    const { theme } = useTheme();
    const { session, loading } = useAuth();

    // Apply the current theme to the root <html> element for app-wide styling.
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === 'dark' ? 'light' : 'dark');
        root.classList.add(theme);
    }, [theme]);

    // Show a loading indicator while the authentication state is being determined.
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-background-light dark:bg-background-dark">
                 <div className="text-center">
                    <p className="text-lg font-semibold text-foreground-light dark:text-foreground-dark">Loading Dashboard...</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Please wait a moment.</p>
                </div>
            </div>
        );
    }

    // Render the appropriate page based on whether a user session exists.
    return (
        <div className="min-h-screen text-foreground-light dark:text-foreground-dark transition-colors duration-300">
            {session ? <DashboardPage /> : <AuthPage />}
        </div>
    );
};


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <AuthProvider>
                    <AppRouter />
                </AuthProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
};

export default App;
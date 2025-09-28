import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

const AuthPage: React.FC = () => {
    const { signIn, signUp } = useAuth();
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showConfirmation, setShowConfirmation] = useState(false); // New state

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setShowConfirmation(false);
        try {
            const { error } = await signIn({ email, password });
            if (error) throw error;
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setShowConfirmation(false);
        try {
            const { error } = await signUp({ email, password });
             if (error) throw error;
             // On success, show confirmation message
             setShowConfirmation(true);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <main className="flex-grow flex items-center justify-center p-4">
                <div className="w-full max-w-sm p-8 space-y-6 bg-card-light dark:bg-card-dark rounded-lg shadow-md">
                    <h1 className="text-2xl font-bold text-center text-primary-light dark:text-primary-dark">
                        Deen & Dunya Dashboard
                    </h1>
                    
                    {showConfirmation ? (
                        <div className="text-center py-4">
                            <h2 className="text-xl font-semibold text-secondary-light dark:text-secondary-dark">{t('checkYourEmail')}</h2>
                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                               {t('confirmationSent')}
                            </p>
                        </div>
                    ) : (
                        <>
                            <p className="text-center text-sm text-gray-600 dark:text-gray-400">{t('loginPrompt')}</p>
                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {t('email')}
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 bg-gray-100 dark:bg-slate-700 border border-border-light dark:border-border-dark rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-light focus:border-primary-light"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="password"  className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                       {t('password')}
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 bg-gray-100 dark:bg-slate-700 border border-border-light dark:border-border-dark rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-light focus:border-primary-light"
                                    />
                                </div>
                                 {error && <p className="text-sm text-red-500 text-center">{error}</p>}
                                <div className="flex space-x-4">
                                    <button
                                        type="submit"
                                        onClick={handleLogin}
                                        disabled={loading}
                                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-light hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light disabled:opacity-50"
                                    >
                                        {loading ? t('loggingIn') : t('login')}
                                    </button>
                                    <button
                                        type="button"
                                         onClick={handleSignUp}
                                         disabled={loading}
                                         className="w-full flex justify-center py-2 px-4 border border-border-light dark:border-border-dark rounded-md shadow-sm text-sm font-medium text-foreground-light dark:text-foreground-dark bg-transparent hover:bg-gray-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50"
                                    >
                                        {loading ? t('signingUp') : t('signUp')}
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </main>
            <footer className="text-center text-xs text-gray-500 dark:text-gray-400 p-4">
                Created By: Sayeed M Mobtasim
            </footer>
        </div>
    );
};

export default AuthPage;
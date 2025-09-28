import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../utils/supabaseClient';
// FIX: AuthCredentials is not exported from supabase-js. Use specific credential types.
import type { Session, User, AuthError, SignInWithPasswordCredentials, SignUpWithPasswordCredentials } from '@supabase/supabase-js';

interface AuthContextType {
    user: User | null;
    session: Session | null;
    loading: boolean;
    signIn: (credentials: SignInWithPasswordCredentials) => Promise<{ error: AuthError | null }>;
    signUp: (credentials: SignUpWithPasswordCredentials) => Promise<{ error: AuthError | null }>;
    signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getSession = async () => {
            if (!supabase) {
                setLoading(false);
                return;
            };

            const { data: { session } } = await supabase.auth.getSession();
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);

            const { data: { subscription } } = supabase.auth.onAuthStateChange(
                (_event, session) => {
                    setSession(session);
                    setUser(session?.user ?? null);
                }
            );

            return () => {
                subscription?.unsubscribe();
            };
        }

        getSession();
    }, []);
    
    const signIn = async (credentials: SignInWithPasswordCredentials) => {
        if (!supabase) {
            return { error: { message: "Supabase not configured", name: "ConfigError", status: 500 } as AuthError };
        }
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword(credentials);
        setLoading(false);
        return { error };
    };

    const signUp = async (credentials: SignUpWithPasswordCredentials) => {
        if (!supabase) {
            return { error: { message: "Supabase not configured", name: "ConfigError", status: 500 } as AuthError };
        }
        setLoading(true);
        const { error } = await supabase.auth.signUp(credentials);
        setLoading(false);
        return { error };
    };

    const signOut = async () => {
        if (!supabase) return;
        await supabase.auth.signOut();
    };


    const value = {
        session,
        user,
        loading,
        signIn,
        signUp,
        signOut,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
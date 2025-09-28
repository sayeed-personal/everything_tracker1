import { supabase } from '../utils/supabaseClient';

export const logActivity = async (activity_type: string, details?: Record<string, any>) => {
    if (!supabase) return;

    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const { error } = await supabase.from('user_activity').insert({
            user_id: user.id,
            activity_type,
            details,
        });

        if (error) {
            throw error;
        }

    } catch (err) {
        console.error("Error logging activity:", err);
    }
};
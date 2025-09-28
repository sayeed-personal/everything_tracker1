import React, { useState, useEffect } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { PRAYER_NAMES } from '../../constants';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../utils/supabaseClient';

const MosqueIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 3.085A1.5 1.5 0 0 1 12.75 2.25h.5a1.5 1.5 0 0 1 1.5 1.5v3.75a1.5 1.5 0 0 1-1.5 1.5h-2.25a1.5 1.5 0 0 0-1.5 1.5v9a1.5 1.5 0 0 0 1.5 1.5h3.75a1.5 1.5 0 0 0 1.5-1.5v-3.75a1.5 1.5 0 0 1 1.5-1.5h.5a1.5 1.5 0 0 1 1.5 1.5v3.75a1.5 1.5 0 0 1-1.5 1.5h-9a1.5 1.5 0 0 1-1.5-1.5v-9a1.5 1.5 0 0 1 1.5-1.5h3.75a1.5 1.5 0 0 1 1.5 1.5V3.085Z" />
    </svg>
);


interface PrayerState {
    [key: string]: boolean;
}

const NamazTrackerWidget: React.FC = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [prayers, setPrayers] = useState<PrayerState>(
        PRAYER_NAMES.reduce((acc, name) => ({ ...acc, [name]: false }), {})
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getToday = () => new Date().toISOString().split('T')[0];

    useEffect(() => {
        const fetchPrayerStatus = async () => {
            if (!user || !supabase) {
                setLoading(false);
                return;
            }
            setLoading(true);
            setError(null);

            try {
                const today = getToday();
                const { data, error: fetchError } = await supabase
                    .from('daily_prayers')
                    .select('*')
                    .eq('user_id', user.id)
                    .eq('date', today)
                    .single();

                if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 means 0 rows found, which is fine.
                    throw fetchError;
                }

                if (data) {
                    const fetchedPrayers: PrayerState = {
                        Fajr: data.fajr,
                        Dhuhr: data.dhuhr,
                        Asr: data.asr,
                        Maghrib: data.maghrib,
                        Isha: data.isha,
                    };
                    setPrayers(fetchedPrayers);
                }
            } catch (err: any) {
                console.error("Error fetching prayer status:", err);
                setError("Could not load prayer data.");
            } finally {
                setLoading(false);
            }
        };

        fetchPrayerStatus();
    }, [user]);

    const togglePrayer = async (name: string) => {
        if (!user || !supabase) return;

        const originalPrayers = { ...prayers };
        const newPrayers = { ...prayers, [name]: !prayers[name] };
        setPrayers(newPrayers); // Optimistic UI update

        const prayerDataForDb: { [key: string]: boolean } = {};
        PRAYER_NAMES.forEach(pName => {
            prayerDataForDb[pName.toLowerCase()] = newPrayers[pName];
        });

        try {
            const today = getToday();
            const { error: upsertError } = await supabase.from('daily_prayers').upsert({
                user_id: user.id,
                date: today,
                ...prayerDataForDb,
            }, { onConflict: 'user_id, date' });

            if (upsertError) throw upsertError;

        } catch (err: any) {
            console.error("Error updating prayer status:", err);
            setError("Failed to save. Please check your connection.");
            setPrayers(originalPrayers); // Revert on error
        }
    };

    const completedCount = Object.values(prayers).filter(Boolean).length;
    const progress = (completedCount / PRAYER_NAMES.length) * 100;

    return (
        <Widget title={t('namazTracker')} icon={<MosqueIcon className="w-5 h-5" />}>
            {loading ? (
                <div className="flex items-center justify-center h-full"><p>Loading prayers...</p></div>
            ) : error ? (
                <div className="flex items-center justify-center h-full text-red-500"><p>{error}</p></div>
            ) : (
                <>
                    <div className="space-y-3">
                        {PRAYER_NAMES.map(name => (
                            <div key={name} className="flex items-center justify-between">
                                <label htmlFor={`prayer-${name}`} className="flex items-center cursor-pointer">
                                    <input
                                        id={`prayer-${name}`}
                                        type="checkbox"
                                        checked={prayers[name]}
                                        onChange={() => togglePrayer(name)}
                                        className="h-5 w-5 rounded border-gray-300 text-primary-light focus:ring-primary-light"
                                    />
                                    <span className={`ml-3 ${prayers[name] ? 'line-through text-gray-500' : ''}`}>{name}</span>
                                </label>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4">
                        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                            <div className="bg-secondary-light dark:bg-secondary-dark h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                        </div>
                        <p className="text-center text-sm mt-2">{completedCount} / {PRAYER_NAMES.length} completed</p>
                    </div>
                </>
            )}
        </Widget>
    );
};

export default NamazTrackerWidget;
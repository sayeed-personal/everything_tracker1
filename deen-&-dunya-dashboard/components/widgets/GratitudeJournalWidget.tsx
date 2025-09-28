import React, { useState, useEffect, useCallback } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../utils/supabaseClient';

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
);


const GratitudeJournalWidget: React.FC = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [entries, setEntries] = useState<string[]>(['', '', '']);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

    const getToday = () => new Date().toISOString().split('T')[0];

    // Debounce utility function
    const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
        let timeoutId: number;
        return (...args: Parameters<F>): void => {
            clearTimeout(timeoutId);
            timeoutId = window.setTimeout(() => func(...args), delay);
        };
    };

    const saveEntries = useCallback(async (currentEntries: string[]) => {
        if (!user || !supabase) return;
        setSaveStatus('saving');
        const today = getToday();
        const [entry1, entry2, entry3] = currentEntries;

        const { error: upsertError } = await supabase.from('gratitude_entries').upsert({
            user_id: user.id,
            date: today,
            entry1,
            entry2,
            entry3,
        }, { onConflict: 'user_id, date' });

        if (upsertError) {
            console.error("Error saving gratitude entries:", upsertError);
            setSaveStatus('error');
        } else {
            setSaveStatus('saved');
            setTimeout(() => setSaveStatus('idle'), 2000);
        }
    }, [user]);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSave = useCallback(debounce(saveEntries, 1500), [saveEntries]);

    useEffect(() => {
        const fetchEntries = async () => {
            if (!user || !supabase) {
                setLoading(false);
                return;
            }
            setLoading(true);
            setError(null);

            try {
                const today = getToday();
                const { data, error: fetchError } = await supabase
                    .from('gratitude_entries')
                    .select('*')
                    .eq('user_id', user.id)
                    .eq('date', today)
                    .single();

                if (fetchError && fetchError.code !== 'PGRST116') {
                    throw fetchError;
                }

                if (data) {
                    setEntries([data.entry1 || '', data.entry2 || '', data.entry3 || '']);
                }
            } catch (err: any) {
                console.error("Error fetching gratitude entries:", err);
                setError("Could not load entries.");
            } finally {
                setLoading(false);
            }
        };

        fetchEntries();
    }, [user]);

    const handleEntryChange = (index: number, value: string) => {
        const newEntries = [...entries];
        newEntries[index] = value;
        setEntries(newEntries);
        setSaveStatus('saving');
        debouncedSave(newEntries);
    };

    const renderSaveStatus = () => {
        const statusClasses = "transition-opacity duration-300";
        switch(saveStatus) {
            case 'saving': return <span className={statusClasses}>Saving...</span>;
            case 'saved': return <span className={`${statusClasses} text-green-500`}>Saved!</span>;
            case 'error': return <span className={`${statusClasses} text-red-500`}>Error.</span>;
            default: return <span className={statusClasses}></span>;
        }
    }

    return (
        <Widget title={t('gratitudeJournal')} icon={<SparklesIcon className="w-5 h-5" />}>
            {loading ? (
                <div className="flex items-center justify-center h-full"><p>Loading journal...</p></div>
            ) : error ? (
                <div className="flex items-center justify-center h-full text-red-500"><p>{error}</p></div>
            ) : (
                <div className="flex flex-col h-full">
                    <div className="space-y-2 flex-grow">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Today, I am grateful for...</p>
                        {entries.map((entry, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <span className="text-primary-light dark:text-primary-dark">{index + 1}.</span>
                                <input
                                    type="text"
                                    value={entry}
                                    onChange={(e) => handleEntryChange(index, e.target.value)}
                                    className="w-full bg-transparent border-b border-border-light dark:border-border-dark focus:outline-none focus:border-primary-light dark:focus:border-primary-dark"
                                    placeholder="A small joy..."
                                />
                            </div>
                        ))}
                    </div>
                    <div className="text-right text-xs text-gray-400 dark:text-gray-500 h-4 mt-2">
                       {renderSaveStatus()}
                    </div>
                </div>
            )}
        </Widget>
    );
};

export default GratitudeJournalWidget;

import React, { useState, useEffect } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { getPrayerTimes } from '../../services/prayerTimeService';
import { PRAYER_NAMES } from '../../constants';

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const PrayerTimesWidget: React.FC = () => {
    const { t } = useLanguage();
    const [prayerTimes, setPrayerTimes] = useState<Partial<Record<string, string>>>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTimes = async () => {
            setLoading(true);
            const times = await getPrayerTimes("London", "UK"); // Example location
            if (times) {
                setPrayerTimes(times);
            }
            setLoading(false);
        };
        fetchTimes();
    }, []);

    return (
        <Widget title={t('prayerTimes')} icon={<ClockIcon className="w-5 h-5" />}>
            {loading ? (
                <div className="flex justify-center items-center h-full">
                    <p>Loading prayer times...</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {PRAYER_NAMES.map(name => (
                        <div key={name} className="flex justify-between items-center text-sm p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700">
                            <span>{name}</span>
                            <span className="font-semibold">{prayerTimes[name] || 'N/A'}</span>
                        </div>
                    ))}
                    <p className="text-xs text-center text-gray-500 pt-2">Location: London, UK</p>
                </div>
            )}
        </Widget>
    );
};

export default PrayerTimesWidget;

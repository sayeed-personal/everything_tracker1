
import React, { useState } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
);


const HealthTrackerWidget: React.FC = () => {
    const { t } = useLanguage();
    const [gymCompleted, setGymCompleted] = useState(false);
    const [waterCups, setWaterCups] = useState(3);

    return (
        <Widget title={t('healthTracker')} icon={<HeartIcon className="w-5 h-5" />}>
            <div className="space-y-4">
                {/* Gym Tracker */}
                <div className="flex items-center justify-between">
                    <label htmlFor="gym-check" className="flex items-center cursor-pointer">
                        <input
                            id="gym-check"
                            type="checkbox"
                            checked={gymCompleted}
                            onChange={() => setGymCompleted(!gymCompleted)}
                            className="h-5 w-5 rounded border-gray-300 text-red-500 focus:ring-red-500"
                        />
                        <span className={`ml-3 font-medium ${gymCompleted ? 'line-through text-gray-500' : ''}`}>{t('gym')} Workout</span>
                    </label>
                    <span className="text-2xl">{gymCompleted ? '🏆' : '💪'}</span>
                </div>

                {/* Water Tracker */}
                <div className="flex items-center justify-between">
                    <span className="font-medium">{t('water')} Intake</span>
                    <div className="flex items-center space-x-2">
                        <button onClick={() => setWaterCups(Math.max(0, waterCups - 1))} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-slate-700 font-bold">-</button>
                        <span>{waterCups} {t('cups')}</span>
                        <button onClick={() => setWaterCups(waterCups + 1)} className="w-8 h-8 rounded-full bg-blue-200 dark:bg-blue-800 font-bold">+</button>
                    </div>
                </div>
            </div>
        </Widget>
    );
};

export default HealthTrackerWidget;

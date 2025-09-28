
import React, { useState } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { Habit } from '../../types';

const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
);


const HabitTrackerWidget: React.FC = () => {
    const { t } = useLanguage();
    const [habits] = useState<Habit[]>([
        { id: '1', name: "Read Quran", icon: "📖", streak: 12, progress: 100, target: 1 },
        { id: '2', name: "Workout", icon: "💪", streak: 5, progress: 100, target: 1 },
        { id: '3', name: "Drink 8 glasses of water", icon: "💧", streak: 2, progress: 75, target: 8 },
        { id: '4', name: "Code for 1 hour", icon: "💻", streak: 21, progress: 50, target: 2 },
    ]);

    return (
        <Widget title={t('habitTracker')} icon={<ChartBarIcon className="w-5 h-5" />}>
            <div className="space-y-3">
                {habits.map(habit => (
                    <div key={habit.id}>
                        <div className="flex justify-between items-center text-sm mb-1">
                            <span className="font-semibold">{habit.icon} {habit.name}</span>
                            <span className="text-amber-500 font-bold">{habit.streak} day streak</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                            <div
                                className="bg-gradient-to-r from-secondary-light to-blue-500 dark:from-secondary-dark dark:to-blue-400 h-2.5 rounded-full"
                                style={{ width: `${habit.progress}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </Widget>
    );
};

export default HabitTrackerWidget;

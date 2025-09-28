
import React, { useState } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const AcademicCapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path d="M12 14.25a.75.75 0 0 1-.75-.75V11.25a.75.75 0 0 1 1.5 0v2.25c0 .414-.336.75-.75.75Z" />
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.563 15.312a.75.75 0 0 1 .75-.75h3.375a.75.75 0 0 1 0 1.5H10.313a.75.75 0 0 1-.75-.75Zm3.093-3.656a.75.75 0 0 1 .657.443l.5 1a.75.75 0 0 1-1.314.657l-.5-1a.75.75 0 0 1 .657-1.1Z" clipRule="evenodd" />
        <path d="M10.03 15.312c-.12.12-.26.23-.4.342-.314.246-.64.468-.978.666-3.237 1.93-4.045 5.29-4.045 7.232a.75.75 0 0 1-1.5 0c0-2.31 1.02-6.09 4.673-8.33.32-.19.658-.39 1-.598.34-.208.69-.406 1.05-.592a.75.75 0 0 1 .858 1.306c-.318.21-.62.43-.9.654-.14.112-.28.223-.42.33Z" />
        <path d="M13.97 15.312c.12.12.26.23.4.342.314.246.64.468.978.666 3.237 1.93 4.045 5.29 4.045 7.232a.75.75 0 1 1-1.5 0c0-2.31-1.02-6.09-4.673-8.33a25.545 25.545 0 0 0-1-.598c-.34-.208-.69-.406-1.05-.592a.75.75 0 0 1-.858-1.306c.318.21.62.43.9.654.14.112.28.223.42.33Z" />
    </svg>
);


const StudyTrackerWidget: React.FC = () => {
    const { t } = useLanguage();
    // Placeholder data
    const studyTasks = [
        { id: 1, text: "Review Chapter 3", completed: true },
        { id: 2, text: "Practice 10 math problems", completed: false },
        { id: 3, text: "Work on essay outline", completed: false },
    ];
    const streak = 5; // 5-day streak

    return (
        <Widget title={t('studyTracker')} icon={<AcademicCapIcon className="w-5 h-5" />}>
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Today's Goals</h3>
                <div className="text-right">
                    <p className="font-bold text-lg text-amber-500">{streak} Day</p>
                    <p className="text-xs text-gray-500">Streak</p>
                </div>
            </div>
            <div className="space-y-2">
                {studyTasks.map(task => (
                    <div key={task.id} className="flex items-center">
                        <input type="checkbox" defaultChecked={task.completed} className="h-4 w-4 rounded border-gray-300 text-secondary-light focus:ring-secondary-light" />
                        <span className={`ml-2 text-sm ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</span>
                    </div>
                ))}
            </div>
        </Widget>
    );
};

export default StudyTrackerWidget;

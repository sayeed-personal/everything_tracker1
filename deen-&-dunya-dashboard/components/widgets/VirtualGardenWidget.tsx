
import React from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const BeakerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c.139-.023.284-.044.432-.062a12.033 12.033 0 0 1 3.414 0c.148.018.293.039.432.062M9.75 3.104a12.033 12.033 0 0 0-3.414 0c-.148.018-.293.039-.432.062m3.846 0a12.033 12.033 0 0 1 3.414 0c.148.018.293.039.432.062m-7.26 0c.148.018.293.039.432.062M5.25 14.5c.348-.15.71-.274 1.084-.368m2.582 0c.348-.15.71-.274 1.084-.368m2.582 0c.348-.15.71-.274 1.084-.368m2.582 0c.348-.15.71-.274 1.084-.368m-9.332 0c.348-.15.71-.274 1.084-.368m8.248 0c.348-.15.71-.274 1.084-.368M5.25 14.5v5.25a2.25 2.25 0 0 0 2.25 2.25h8.25a2.25 2.25 0 0 0 2.25-2.25V14.5m-13.5 0v5.25c0 1.24 1.01 2.25 2.25 2.25h8.25c1.24 0 2.25-1.01 2.25-2.25V14.5" />
    </svg>
);


const VirtualGardenWidget: React.FC = () => {
    const { t } = useLanguage();
    const tasksCompleted = 25; // Example tasks completed
    const growthStage = Math.min(Math.floor(tasksCompleted / 5), 5); // 5 stages

    const growthImages = [
        '🌱', // Sprout
        '🌿', // Sapling
        '🌳', // Small tree
        '🌲', // Tree
        '🌳🌳', // Forest
        '🌳🌳🌳',
    ];

    return (
        <Widget title={t('virtualGarden')} icon={<BeakerIcon className="w-5 h-5" />}>
            <div className="flex flex-col items-center justify-center h-full">
                <div className="text-7xl mb-4">{growthImages[growthStage]}</div>
                <p className="font-semibold">Your garden is growing!</p>
                <p className="text-sm text-gray-500">{tasksCompleted} tasks completed.</p>
                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5 mt-4">
                    <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${(tasksCompleted % 5) * 20}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{5 - (tasksCompleted % 5)} tasks to next stage.</p>
            </div>
        </Widget>
    );
};

export default VirtualGardenWidget;

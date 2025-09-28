
import React, { ReactNode } from 'react';

interface WidgetProps {
    title: string;
    icon: ReactNode;
    children: ReactNode;
}

const DotsVerticalIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
    </svg>
);


const Widget: React.FC<WidgetProps> = ({ title, icon, children }) => {
    return (
        <div className="flex flex-col h-full">
            <header className="drag-handle cursor-move p-4 flex justify-between items-center border-b border-border-light dark:border-border-dark bg-gray-50 dark:bg-slate-800/50">
                <div className="flex items-center space-x-2">
                    <span className="text-primary-light dark:text-primary-dark">{icon}</span>
                    <h2 className="font-semibold text-sm">{title}</h2>
                </div>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <DotsVerticalIcon className="h-5 w-5" />
                </button>
            </header>
            <div className="p-4 flex-grow overflow-y-auto">
                {children}
            </div>
        </div>
    );
};

export default Widget;



import React from 'react';
import Header from '../components/layout/Header';
import DashboardGrid from '../components/dashboard/DashboardGrid';

const DashboardPage: React.FC = () => {
    return (
        <div className="flex flex-col h-screen">
            <Header />
            <main className="flex-grow p-4 md:p-6 overflow-y-auto">
                <DashboardGrid />
            </main>
            <footer className="text-center text-xs text-gray-500 dark:text-gray-400 p-4 border-t border-border-light dark:border-border-dark">
                Created By: Sayeed M Mobtasim
            </footer>
        </div>
    );
};

export default DashboardPage;
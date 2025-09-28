
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { getAIProgressReport } from '../../services/geminiService';

const ChartPieIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
    </svg>
);

const data = [
    { name: 'Mon', tasks: 4, prayers: 5 },
    { name: 'Tue', tasks: 3, prayers: 5 },
    { name: 'Wed', tasks: 5, prayers: 4 },
    { name: 'Thu', tasks: 2, prayers: 5 },
    { name: 'Fri', tasks: 6, prayers: 5 },
    { name: 'Sat', tasks: 3, prayers: 3 },
    { name: 'Sun', tasks: 1, prayers: 5 },
];


const AnalyticsWidget: React.FC = () => {
    const { t } = useLanguage();
    const [aiReport, setAiReport] = useState("Generating report...");

    useEffect(() => {
        const fetchReport = async () => {
            const totalPrayers = data.reduce((sum, day) => sum + day.prayers, 0);
            const prayerPercentage = Math.round((totalPrayers / (data.length * 5)) * 100);
            const report = await getAIProgressReport("User", prayerPercentage);
            setAiReport(report);
        };
        fetchReport();
    }, []);

    return (
        <Widget title={t('analytics')} icon={<ChartPieIcon className="w-5 h-5" />}>
            <div className="h-full flex flex-col">
                <h3 className="text-sm font-semibold mb-2">Weekly Productivity</h3>
                <div className="flex-grow h-48">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                            <XAxis dataKey="name" fontSize={12} />
                            <YAxis fontSize={12} />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '0.5rem' }} />
                            <Legend wrapperStyle={{ fontSize: "12px" }}/>
                            <Bar dataKey="tasks" fill="#4f46e5" name="Tasks Completed" />
                            <Bar dataKey="prayers" fill="#10b981" name="Prayers" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                 <div className="mt-4 text-xs p-2 bg-primary-light/10 dark:bg-primary-dark/10 rounded-md">
                    <p><span className="font-bold">AI Insight:</span> {aiReport}</p>
                </div>
            </div>
        </Widget>
    );
};

export default AnalyticsWidget;

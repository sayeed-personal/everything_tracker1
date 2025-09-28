import React from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const PuzzlePieceIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.69.56-1.25 1.25-1.25h3.5c.69 0 1.25.56 1.25 1.25v3.5c0 .69-.56 1.25-1.25 1.25h-1.75a.75.75 0 0 0-.75.75v2.25c0 .414-.336.75-.75.75h-2.25a.75.75 0 0 0-.75.75v1.75c0 .69-.56 1.25-1.25 1.25h-3.5c-.69 0-1.25-.56-1.25-1.25v-3.5c0-.69.56-1.25 1.25-1.25h1.75a.75.75 0 0 0 .75-.75V9.337a.75.75 0 0 0-.75-.75H5.25c-.69 0-1.25-.56-1.25-1.25v-3.5c0-.69.56-1.25 1.25-1.25h3.5c.69 0 1.25.56 1.25 1.25v1.75a.75.75 0 0 0 .75.75h2.25c.414 0 .75-.336.75-.75V6.087Z" />
    </svg>
);

interface QuizAttempt {
    id: string;
    subject: string;
    score: number;
    total: number;
    date: string;
}

const mockQuizzes: QuizAttempt[] = [
    { id: '1', subject: 'Fiqh of Salah', score: 9, total: 10, date: '2 days ago' },
    { id: '2', subject: 'Seerah: Makkan Period', score: 7, total: 10, date: '5 days ago' },
    { id: '3', subject: 'Tafsir: Surah Al-Fatiha', score: 5, total: 5, date: 'Last week' },
];

const getScoreColor = (score: number, total: number) => {
    const percentage = (score / total) * 100;
    if (percentage >= 90) return 'text-green-500';
    if (percentage >= 60) return 'text-yellow-500';
    return 'text-red-500';
};

const QuizTrackerWidget: React.FC = () => {
    const { t } = useLanguage();

    return (
        <Widget title={t('quizTracker')} icon={<PuzzlePieceIcon className="w-5 h-5" />}>
            <div className="space-y-3">
                <h3 className="text-sm font-semibold">Recent Attempts</h3>
                {mockQuizzes.map(quiz => (
                    <div key={quiz.id} className="flex justify-between items-center text-sm p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700/50">
                        <div>
                            <p className="font-medium">{quiz.subject}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{quiz.date}</p>
                        </div>
                        <p className={`font-bold text-lg ${getScoreColor(quiz.score, quiz.total)}`}>
                            {quiz.score}/{quiz.total}
                        </p>
                    </div>
                ))}
            </div>
        </Widget>
    );
};

export default QuizTrackerWidget;
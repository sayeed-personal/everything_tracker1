
import React, { useState, useEffect, useRef } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const FireIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.362-3.797A8.33 8.33 0 0 1 15.362 5.214Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75a7.5 7.5 0 0 0 15 0c0-4.142-3.358-7.5-7.5-7.5s-7.5 3.358-7.5 7.5Z" />
    </svg>
);


const FOCUS_DURATION = 25 * 60;
const BREAK_DURATION = 5 * 60;

const PomodoroWidget: React.FC = () => {
    const { t } = useLanguage();
    const [time, setTime] = useState(FOCUS_DURATION);
    const [isActive, setIsActive] = useState(false);
    const [isBreak, setIsBreak] = useState(false);
    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        if (isActive) {
            intervalRef.current = window.setInterval(() => {
                setTime(prevTime => {
                    if (prevTime <= 1) {
                        handleTimerEnd();
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        } else if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current !== null) clearInterval(intervalRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isActive]);

    const handleTimerEnd = () => {
        setIsActive(false);
        setIsBreak(!isBreak);
        setTime(isBreak ? FOCUS_DURATION : BREAK_DURATION);
    };

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setIsBreak(false);
        setTime(FOCUS_DURATION);
    };
    
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    return (
        <Widget title={t('pomodoroTimer')} icon={<FireIcon className="w-5 h-5" />}>
            <div className="flex flex-col items-center justify-center h-full">
                <div className={`w-36 h-36 rounded-full flex items-center justify-center border-8 ${isBreak ? 'border-green-500' : 'border-red-500'}`}>
                    <span className="text-4xl font-bold">{formatTime(time)}</span>
                </div>
                <p className="mt-4 font-semibold text-lg">{isBreak ? t('break') : t('focus')}</p>
                <div className="flex space-x-4 mt-4">
                    <button onClick={toggleTimer} className="px-4 py-2 bg-primary-light dark:bg-primary-dark text-white rounded-md w-20">{isActive ? t('pause') : t('start')}</button>
                    <button onClick={resetTimer} className="px-4 py-2 bg-gray-200 dark:bg-slate-600 rounded-md w-20">{t('reset')}</button>
                </div>
            </div>
        </Widget>
    );
};

export default PomodoroWidget;

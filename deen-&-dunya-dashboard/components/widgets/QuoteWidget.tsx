
import React, { useState, useEffect } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const BookOpenIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25" />
    </svg>
);


const quotes = [
    {
        quote: "The best of you are those who are best to their women.",
        source: "Prophet Muhammad (ﷺ)"
    },
    {
        quote: "Indeed, with hardship [will be] ease.",
        source: "Quran 94:6"
    },
    {
        quote: "So remember Me; I will remember you.",
        source: "Quran 2:152"
    },
];

const QuoteWidget: React.FC = () => {
    const { t } = useLanguage();
    const [quote, setQuote] = useState({ quote: '', source: ''});

    useEffect(() => {
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
        setQuote(quotes[dayOfYear % quotes.length]);
    }, []);

    return (
        <Widget title={t('quoteOfTheDay')} icon={<BookOpenIcon className="w-5 h-5" />}>
            <div className="flex flex-col justify-center items-center h-full text-center">
                <blockquote className="text-md italic">"{quote.quote}"</blockquote>
                <cite className="mt-2 text-sm font-semibold text-primary-light dark:text-primary-dark">- {quote.source}</cite>
            </div>
        </Widget>
    );
};

export default QuoteWidget;


import React, { useState } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';

const PencilIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);
const MicrophoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 0 1 6 0v8.25a3 3 0 0 1-3 3Z" />
    </svg>
);


const NotesWidget: React.FC = () => {
    const { t } = useLanguage();
    const [note, setNote] = useState('');
    const [isRecording, setIsRecording] = useState(false);

    const handleVoiceNote = () => {
        if (!isRecording) {
            // Placeholder for starting voice recording logic
            console.log("Starting recording...");
            setIsRecording(true);
        } else {
            // Placeholder for stopping voice recording logic
            console.log("Stopping recording...");
            setIsRecording(false);
        }
    };
    
    return (
        <Widget title={t('quickNotes')} icon={<PencilIcon className="w-5 h-5" />}>
            <div className="flex flex-col h-full">
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="flex-grow w-full bg-transparent resize-none focus:outline-none text-sm p-2 rounded-md border border-transparent focus:border-border-light dark:focus:border-border-dark"
                    placeholder="Jot down a quick thought..."
                ></textarea>
                <div className="flex justify-end items-center mt-2">
                    <button onClick={handleVoiceNote} className={`p-2 rounded-full transition-colors ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'hover:bg-gray-200 dark:hover:bg-slate-700'}`}>
                        <MicrophoneIcon className="h-5 w-5"/>
                    </button>
                </div>
            </div>
        </Widget>
    );
};

export default NotesWidget;

import React, { useState, useEffect } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { Task, Priority } from '../../types';
import { supabase } from '../../utils/supabaseClient';
import { logActivity } from '../../services/activityService';

const ClipboardListIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75c0-.231-.035-.454-.1-.664M6.75 7.5h.75v.75h-.75V7.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 6.108V8.25c0 .414.336.75.75.75h2.25a.75.75 0 0 0 .75-.75V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15 6.108a2.25 2.25 0 0 1-2.25-2.25V3.75c0-1.135.845-2.098 1.976-2.192a48.424 48.424 0 0 1 1.123-.08M15 6.108 18.75 9.75M6 6.108a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 6 21h10.5a2.25 2.25 0 0 0 2.25-2.25v-1.586m-15-1.586a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v1.5A2.25 2.25 0 0 1 9.75 18h-1.5a2.25 2.25 0 0 1-2.25-2.25v-1.586Z" />
    </svg>
);


const priorityColor: Record<Priority, string> = {
    [Priority.High]: 'border-red-500',
    [Priority.Medium]: 'border-yellow-500',
    [Priority.Low]: 'border-blue-500',
};

const TasksWidget: React.FC = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskText, setNewTaskText] = useState('');
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState<string | null>(null);
    const [writeError, setWriteError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (supabase && user) {
            fetchTasks();
        } else {
            setLoading(false);
        }
    }, [user]);

    const fetchTasks = async () => {
        if (!supabase || !user) return;
        setLoading(true);
        setFetchError(null);
        try {
            const { data, error } = await supabase
                .from('tasks')
                .select('*')
                .eq('user_id', user.id) // Only fetch tasks for the current user
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (data) {
                setTasks(data);
            }
        } catch (err: any) {
            console.error("Error fetching tasks:", err);
            const errorMessage = err.message || 'An unknown error occurred.';
            setFetchError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const addTask = async () => {
        if (newTaskText.trim() === '' || !supabase || !user || isSubmitting) return;
        
        setIsSubmitting(true);
        setWriteError(null);

        const newTask = {
            text: newTaskText,
            priority: Priority.Medium,
            user_id: user.id // Associate task with the current user
        };

        try {
            const { data, error } = await supabase
                .from('tasks')
                .insert(newTask)
                .select()
                .single();

            if (error) throw error;

            if (data) {
                setTasks([data, ...tasks]);
                setNewTaskText('');
                logActivity('task_added', { text: data.text });
            }
        } catch (err: any) {
            console.error('Error adding task:', err);
            setWriteError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleTask = async (id: number) => {
        if (!supabase || !user) return;
        setWriteError(null);

        const taskToUpdate = tasks.find(task => task.id === id);
        if (!taskToUpdate) return;

        try {
            const { data, error } = await supabase
                .from('tasks')
                .update({ completed: !taskToUpdate.completed })
                .eq('id', id)
                .eq('user_id', user.id) // Ensure user can only update their own tasks
                .select()
                .single();

            if (error) throw error;
            
            if (data) {
                setTasks(tasks.map(task => (task.id === id ? data : task)));
            }
        } catch (err: any) {
            console.error('Error updating task:', err);
            setWriteError(err.message);
        }
    };

    return (
        <Widget title={t('taskManager')} icon={<ClipboardListIcon className="w-5 h-5" />}>
            <div className="flex flex-col h-full">
                {!supabase ? (
                    <div className="flex-grow flex items-center justify-center text-center text-sm text-gray-500 p-4">
                        <p>
                            Supabase is not configured.
                            <br />
                            Please update credentials in
                            <br />
                            <code className="text-xs bg-gray-200 dark:bg-slate-700 p-1 rounded mt-1 inline-block">utils/supabaseClient.ts</code>
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="flex space-x-2 mb-2">
                            <input
                                type="text"
                                value={newTaskText}
                                onChange={(e) => setNewTaskText(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                                placeholder="Add a new task..."
                                className="flex-grow bg-gray-100 dark:bg-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light"
                            />
                            <button onClick={addTask} disabled={isSubmitting} className="bg-primary-light dark:bg-primary-dark text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-wait w-28 text-center">
                                {isSubmitting ? 'Saving...' : t('addTask')}
                            </button>
                        </div>

                        {writeError && (
                            <div className="text-center text-red-500 p-2 mb-2 bg-red-500/10 rounded-lg text-xs">
                                <p className="font-semibold">Failed to save task</p>
                                <p className="font-mono my-1">{writeError}</p>
                                <p>Please check your INSERT/UPDATE policies in Supabase.</p>
                            </div>
                        )}

                        <div className="space-y-2 flex-grow overflow-y-auto">
                            {loading ? (
                                <p className="text-center">Loading tasks...</p>
                            ) : fetchError ? (
                                <div className="text-center text-red-500 p-4 bg-red-500/10 rounded-lg">
                                    <p className="font-semibold">Failed to load tasks</p>
                                    <p className="text-sm mt-1 font-mono bg-red-500/20 px-2 py-1 rounded inline-block">{fetchError}</p>
                                    <p className="text-xs mt-3 text-gray-500 dark:text-gray-400">
                                        This often happens if Row Level Security (RLS) is enabled on the `tasks` table but no policy allows read access. Please check your policies in the Supabase dashboard.
                                    </p>
                                </div>
                            ) : (
                                tasks.map(task => (
                                    <div key={task.id} className={`flex items-center p-2 rounded-md border-l-4 ${priorityColor[task.priority]} bg-gray-50 dark:bg-slate-800/60`}>
                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() => toggleTask(task.id)}
                                            className="h-5 w-5 rounded border-gray-300 text-primary-light focus:ring-primary-light"
                                        />
                                        <span className="ml-2 mr-1">{task.emoji}</span>
                                        <span className={`ml-2 flex-grow ${task.completed ? 'line-through text-gray-500' : ''}`}>{task.text}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </>
                )}
            </div>
        </Widget>
    );
};

export default TasksWidget;
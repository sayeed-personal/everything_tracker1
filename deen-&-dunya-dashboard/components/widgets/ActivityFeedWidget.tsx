import React, { useState, useEffect } from 'react';
import Widget from './Widget';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../utils/supabaseClient';
import { UserActivity } from '../../types';

const RssIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5m0-6.75h.75c7.87 0 14.25 6.38 14.25 14.25v.75M6 18.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
    </svg>
);

const ActivityFeedWidget: React.FC = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const [activities, setActivities] = useState<UserActivity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchActivities = async () => {
            if (!supabase || !user) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const { data, error } = await supabase
                    .from('user_activity')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(5);

                if (error) throw error;
                if (data) setActivities(data);

            } catch (err: any) {
                setError(err.message);
                console.error("Error fetching activities:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, [user]);

    const renderActivityText = (activity: UserActivity) => {
        switch (activity.activity_type) {
            case 'task_added':
                return <>You added a new task: <span className="font-semibold italic">"{activity.details?.text}"</span></>;
            default:
                return `Performed action: ${activity.activity_type}`;
        }
    };

    return (
        <Widget title={t('activityFeed')} icon={<RssIcon className="w-5 h-5" />}>
            <div className="space-y-3">
                {loading && <p>Loading activities...</p>}
                {error && <p className="text-red-500">Error: {error}</p>}
                {!loading && !error && activities.length === 0 && (
                     <p className="text-sm text-gray-500">No recent activity.</p>
                )}
                {!loading && !error && activities.map(activity => (
                    <div key={activity.id} className="text-sm flex items-start space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700/50">
                        <span className="text-lg mt-0.5">🔹</span>
                        <div>
                            <p>{renderActivityText(activity)}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                {new Date(activity.created_at).toLocaleString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </Widget>
    );
};

export default ActivityFeedWidget;
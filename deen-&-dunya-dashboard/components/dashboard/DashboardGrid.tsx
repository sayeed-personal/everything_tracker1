import React from 'react';
// FIX: Import `Responsive` for a responsive grid, not the base `RGL` component.
// The `Responsive` component accepts props like `breakpoints` and responsive `cols`, which were causing errors.
import { Responsive, WidthProvider } from 'react-grid-layout';
import { useLocalStorage } from '../../hooks/useLocalStorage';

// Import Widgets
import NamazTrackerWidget from '../widgets/NamazTrackerWidget';
import PrayerTimesWidget from '../widgets/PrayerTimesWidget';
import QuoteWidget from '../widgets/QuoteWidget';
import GratitudeJournalWidget from '../widgets/GratitudeJournalWidget';
import StudyTrackerWidget from '../widgets/StudyTrackerWidget';
import HealthTrackerWidget from '../widgets/HealthTrackerWidget';
import TasksWidget from '../widgets/TasksWidget';
import PomodoroWidget from '../widgets/PomodoroWidget';
import HabitTrackerWidget from '../widgets/HabitTrackerWidget';
import VirtualGardenWidget from '../widgets/VirtualGardenWidget';
import AnalyticsWidget from '../widgets/AnalyticsWidget';
import NotesWidget from '../widgets/NotesWidget';
import QuizTrackerWidget from '../widgets/QuizTrackerWidget';
import ActivityFeedWidget from '../widgets/ActivityFeedWidget';

// FIX: Wrap the `Responsive` component with `WidthProvider`.
const ReactGridLayout = WidthProvider(Responsive);

// Defining layouts for all breakpoints ensures the grid is fully responsive and prevents
// a common issue where only one item is displayed if a layout for the current screen size is missing.
// Using integer values for 'h' prevents layout calculation errors.
// Heights have been adjusted to be more "square" and rowHeight reduced for a more compact look.
const initialLayouts = {
    lg: [
        { i: 'namaz', x: 0, y: 0, w: 3, h: 3 },
        { i: 'prayerTimes', x: 3, y: 0, w: 3, h: 3 },
        { i: 'quote', x: 6, y: 0, w: 3, h: 3 },
        { i: 'garden', x: 9, y: 0, w: 3, h: 4 },
        { i: 'tasks', x: 0, y: 3, w: 6, h: 5 },
        { i: 'habits', x: 6, y: 3, w: 3, h: 5 },
        { i: 'pomodoro', x: 9, y: 4, w: 3, h: 4 },
        { i: 'analytics', x: 0, y: 8, w: 5, h: 4 },
        { i: 'health', x: 5, y: 8, w: 4, h: 4 },
        { i: 'quiz', x: 9, y: 8, w: 3, h: 4 },
        { i: 'notes', x: 0, y: 12, w: 4, h: 4 },
        { i: 'gratitude', x: 4, y: 12, w: 4, h: 4 },
        { i: 'study', x: 8, y: 12, w: 4, h: 4 },
        { i: 'activity', x: 0, y: 16, w: 12, h: 4 }, // Added Activity Feed
    ],
    md: [
        { i: 'namaz', x: 0, y: 0, w: 5, h: 3 },
        { i: 'prayerTimes', x: 5, y: 0, w: 5, h: 3 },
        { i: 'tasks', x: 0, y: 3, w: 10, h: 4 },
        { i: 'habits', x: 0, y: 7, w: 5, h: 4 },
        { i: 'garden', x: 5, y: 7, w: 5, h: 4 },
        { i: 'quote', x: 0, y: 11, w: 5, h: 3 },
        { i: 'pomodoro', x: 5, y: 11, w: 5, h: 4 },
        { i: 'analytics', x: 0, y: 15, w: 10, h: 4 },
        { i: 'health', x: 0, y: 19, w: 5, h: 4 },
        { i: 'study', x: 5, y: 19, w: 5, h: 4 },
        { i: 'notes', x: 0, y: 23, w: 5, h: 4 },
        { i: 'gratitude', x: 5, y: 23, w: 5, h: 4 },
        { i: 'quiz', x: 0, y: 27, w: 5, h: 4 },
        { i: 'activity', x: 0, y: 31, w: 10, h: 4 }, // Added Activity Feed
    ],
    sm: [
        { i: 'namaz', x: 0, y: 0, w: 6, h: 3 },
        { i: 'prayerTimes', x: 0, y: 3, w: 6, h: 3 },
        { i: 'tasks', x: 0, y: 6, w: 6, h: 5 },
        { i: 'habits', x: 0, y: 11, w: 6, h: 5 },
        { i: 'quote', x: 0, y: 16, w: 6, h: 3 },
        { i: 'pomodoro', x: 0, y: 19, w: 6, h: 4 },
        { i: 'health', x: 0, y: 23, w: 6, h: 4 },
        { i: 'study', x: 0, y: 27, w: 6, h: 4 },
        { i: 'analytics', x: 0, y: 31, w: 6, h: 4 },
        { i: 'garden', x: 0, y: 35, w: 6, h: 5 },
        { i: 'notes', x: 0, y: 40, w: 6, h: 4 },
        { i: 'gratitude', x: 0, y: 44, w: 6, h: 4 },
        { i: 'quiz', x: 0, y: 48, w: 6, h: 4 },
        { i: 'activity', x: 0, y: 52, w: 6, h: 4 }, // Added Activity Feed
    ],
    xs: [
        { i: 'namaz', x: 0, y: 0, w: 4, h: 4 },
        { i: 'prayerTimes', x: 0, y: 4, w: 4, h: 4 },
        { i: 'tasks', x: 0, y: 8, w: 4, h: 5 },
        { i: 'habits', x: 0, y: 13, w: 4, h: 5 },
        { i: 'quote', x: 0, y: 18, w: 4, h: 4 },
        { i: 'pomodoro', x: 0, y: 22, w: 4, h: 4 },
        { i: 'health', x: 0, y: 26, w: 4, h: 4 },
        { i: 'study', x: 0, y: 30, w: 4, h: 4 },
        { i: 'analytics', x: 0, y: 34, w: 4, h: 4 },
        { i: 'garden', x: 0, y: 38, w: 4, h: 5 },
        { i: 'notes', x: 0, y: 43, w: 4, h: 4 },
        { i: 'gratitude', x: 0, y: 47, w: 4, h: 4 },
        { i: 'quiz', x: 0, y: 51, w: 4, h: 4 },
        { i: 'activity', x: 0, y: 55, w: 4, h: 4 }, // Added Activity Feed
    ],
    xxs: [
        { i: 'namaz', x: 0, y: 0, w: 2, h: 3 },
        { i: 'prayerTimes', x: 0, y: 3, w: 2, h: 3 },
        { i: 'tasks', x: 0, y: 6, w: 2, h: 5 },
        { i: 'habits', x: 0, y: 11, w: 2, h: 5 },
        { i: 'quote', x: 0, y: 16, w: 2, h: 3 },
        { i: 'pomodoro', x: 0, y: 19, w: 2, h: 4 },
        { i: 'health', x: 0, y: 23, w: 2, h: 4 },
        { i: 'study', x: 0, y: 27, w: 2, h: 4 },
        { i: 'analytics', x: 0, y: 31, w: 2, h: 4 },
        { i: 'garden', x: 0, y: 35, w: 2, h: 5 },
        { i: 'notes', x: 0, y: 40, w: 2, h: 4 },
        { i: 'gratitude', x: 0, y: 44, w: 2, h: 4 },
        { i: 'quiz', x: 0, y: 48, w: 2, h: 4 },
        { i: 'activity', x: 0, y: 52, w: 2, h: 4 }, // Added Activity Feed
    ],
};

const widgetMap: { [key: string]: React.ComponentType } = {
    namaz: NamazTrackerWidget,
    prayerTimes: PrayerTimesWidget,
    quote: QuoteWidget,
    gratitude: GratitudeJournalWidget,
    study: StudyTrackerWidget,
    health: HealthTrackerWidget,
    tasks: TasksWidget,
    pomodoro: PomodoroWidget,
    habits: HabitTrackerWidget,
    garden: VirtualGardenWidget,
    analytics: AnalyticsWidget,
    notes: NotesWidget,
    quiz: QuizTrackerWidget,
    activity: ActivityFeedWidget,
};


const DashboardGrid: React.FC = () => {
    const [layouts, setLayouts] = useLocalStorage('dashboard-layouts', initialLayouts);

    const onLayoutChange = (_: any, newLayouts: any) => {
        setLayouts(newLayouts);
    };

    return (
        <ReactGridLayout
            className="layout"
            layouts={layouts}
            onLayoutChange={onLayoutChange}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={75}
            draggableHandle=".drag-handle"
            compactType="vertical"
        >
            {Object.keys(widgetMap).map(key => {
                const Component = widgetMap[key];
                return (
                    <div key={key} className="bg-card-light dark:bg-card-dark rounded-lg shadow-md overflow-hidden">
                        <Component />
                    </div>
                );
            })}
        </ReactGridLayout>
    );
};

export default DashboardGrid;
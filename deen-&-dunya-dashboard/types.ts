import { User, Session } from '@supabase/supabase-js';

export enum Priority {
    Low = 'Low',
    Medium = 'Medium',
    High = 'High'
}

export interface Subtask {
    id: string;
    text: string;
    completed: boolean;
}

export interface Task {
    id: number;
    text: string;
    emoji?: string;
    completed: boolean;
    priority: Priority;
    created_at: string;
    user_id: string; // Added to link task to a user
}

export interface Prayer {
    name: string;
    time: string;
    completed: boolean;
}

export interface Habit {
    id: string;
    name: string;
    streak: number;
    target: number;
    progress: number;
    icon: string;
}

export interface GratitudeEntry {
    id: string;
    text: string;
    date: Date;
}

export interface DailyGratitude {
    id: number;
    user_id: string;
    date: string;
    entry1: string | null;
    entry2: string | null;
    entry3: string | null;
}

export interface Note {
    id: string;
    content: string;
    createdAt: Date;
}

export interface UserActivity {
    id: number;
    user_id: string;
    created_at: string;
    activity_type: string;
    details: Record<string, any>;
}

export interface DailyPrayers {
    id: number;
    user_id: string;
    date: string;
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
    created_at: string;
}


export type { User, Session };

import { Prayer } from '../types';

// Example: http://api.aladhan.com/v1/timingsByCity?city=Dubai&country=United+Arab+Emirates&method=8
const API_BASE_URL = 'https://api.aladhan.com/v1/timingsByCity';

interface PrayerTimeResponse {
    code: number;
    status: string;
    data: {
        timings: {
            [key: string]: string;
        }
    };
}

export const getPrayerTimes = async (city: string, country: string): Promise<Partial<Record<string, string>> | null> => {
    try {
        const response = await fetch(`${API_BASE_URL}?city=${city}&country=${country}&method=2`);
        if (!response.ok) {
            throw new Error('Failed to fetch prayer times');
        }
        const data: PrayerTimeResponse = await response.json();
        if (data.code === 200) {
            return data.data.timings;
        }
        return null;
    } catch (error) {
        console.error("Error fetching prayer times:", error);
        // Return fallback mock data on error
        return {
            "Fajr": "04:30",
            "Dhuhr": "12:30",
            "Asr": "16:00",
            "Maghrib": "18:45",
            "Isha": "20:15"
        };
    }
};

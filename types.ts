
export interface DayPlan {
    day: string;
    platform: string;
    idea: string;
    format: string;
    script_outline: string[];
    cta: string;
}

export type WeeklyPlan = DayPlan[];

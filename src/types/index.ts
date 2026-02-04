export interface Boss {
    id: string;
    name: string;
    icon: string;
    night1: string[];
    night2: string[];
}

export type NightType = 'night1' | 'night2';

export interface BossLookup {
    night1: Record<string, Boss[]>;
    night2: Record<string, Boss[]>;
}

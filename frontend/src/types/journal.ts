export type JournalMood = 'great' | 'good' | 'okay' | 'bad' | 'terrible'

export interface JournalEntry {
    id: string
    date: string
    content: string
    mood: JournalMood
    createdAt: string
}

export const MOOD_LABELS: Record<JournalMood, string> = {
    great: 'Sangat baik',
    good: 'Baik',
    okay: 'Biasa saja',
    bad: 'Kurang baik',
    terrible: 'Berat',
}
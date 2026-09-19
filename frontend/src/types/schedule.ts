export type ScheduleEventType = 'task' | 'habit' | 'personal' | 'work'

export interface ScheduleEvent {
    id: string
    title: string
    date: string
    startTime: string
    endTime: string
    type: ScheduleEventType
}
export interface Milestone {
    id: string
    label: string
    done: boolean
}

export interface Goal {
    id: string
    title: string
    category: string
    deadline: string
    milestones: Milestone[]
}
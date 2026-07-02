export interface RetroInput {
  sprintName: string
  teamSize: string
  plannedVelocity: string
  actualVelocity: string
  wentWell: string
  improvements: string
  blockers: string
  additionalNotes: string
}

export interface ThemeCluster {
  name: string
  sentiment: 'positive' | 'negative' | 'mixed'
  items: string[]
  insight: string
}

export interface HealthDimension {
  name: string
  score: number
  rationale: string
}

export interface Blocker {
  description: string
  recurring: boolean
  impact: 'high' | 'medium' | 'low'
  suggestedFix: string
}

export interface RetroActionItem {
  action: string
  ownerRole: string
  sprintTarget: string
  category: 'process' | 'technical' | 'people' | 'tooling'
  priority: 'high' | 'medium' | 'low'
}

export interface RetroOutput {
  sprintSummary: string
  overallHealthScore: number
  healthDimensions: HealthDimension[]
  themeClusters: ThemeCluster[]
  blockers: Blocker[]
  actionItems: RetroActionItem[]
  velocityInsight: string
  recognitions: string[]
}

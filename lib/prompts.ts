import type { RetroInput } from './types'

export function buildPrompt(input: RetroInput): string {
  const velocityPct = input.plannedVelocity && input.actualVelocity
    ? Math.round((parseInt(input.actualVelocity) / parseInt(input.plannedVelocity)) * 100)
    : null

  return `You are an expert Scrum Master and Agile Coach with 15+ years experience facilitating retrospectives for high-performing engineering teams. You specialize in blameless, team-centred retrospectives that produce concrete, actionable improvements.

Analyze the following sprint retrospective data and return ONLY valid JSON — no markdown, no text outside JSON.

SPRINT DATA:
- Sprint: ${input.sprintName}
- Team size: ${input.teamSize} people
- Planned velocity: ${input.plannedVelocity || 'not provided'} points
- Actual velocity: ${input.actualVelocity || 'not provided'} points${velocityPct !== null ? ` (${velocityPct}% of planned)` : ''}

WHAT WENT WELL:
${input.wentWell || '(not provided)'}

WHAT CAN BE IMPROVED:
${input.improvements || '(not provided)'}

BLOCKERS:
${input.blockers || '(not provided)'}

ADDITIONAL NOTES:
${input.additionalNotes || '(none)'}

Return JSON matching this exact structure:
{
  "sprintSummary": "3-sentence paragraph for stakeholder share-out. Cover sprint outcome, key achievements, main challenge, and team trajectory. Professional tone.",
  "overallHealthScore": <integer 0-100>,
  "healthDimensions": [
    { "name": "Delivery", "score": <0-100>, "rationale": "1 sentence" },
    { "name": "Collaboration", "score": <0-100>, "rationale": "1 sentence" },
    { "name": "Process Quality", "score": <0-100>, "rationale": "1 sentence" },
    { "name": "Technical Health", "score": <0-100>, "rationale": "1 sentence" },
    { "name": "Team Morale", "score": <0-100>, "rationale": "1 sentence" }
  ],
  "themeClusters": [
    {
      "name": "Short cluster name (2-4 words)",
      "sentiment": "positive|negative|mixed",
      "items": ["specific item from the notes", "..."],
      "insight": "1-sentence coaching insight about this theme"
    }
  ],
  "blockers": [
    {
      "description": "Clear blocker description",
      "recurring": <true|false>,
      "impact": "high|medium|low",
      "suggestedFix": "Concrete 1-sentence recommendation"
    }
  ],
  "actionItems": [
    {
      "action": "Specific, measurable action",
      "ownerRole": "e.g. Scrum Master / Tech Lead / Product Owner / DevOps",
      "sprintTarget": "e.g. Next sprint / Within 2 sprints / This week",
      "category": "process|technical|people|tooling",
      "priority": "high|medium|low"
    }
  ],
  "velocityInsight": "2-sentence analysis of velocity gap (if data provided) or general delivery insight",
  "recognitions": ["specific positive callout 1", "specific positive callout 2"]
}

Generate 3-5 theme clusters, 2-4 blockers, 4-6 action items, 2-3 recognitions. Themes must directly reference content from the notes. Action items must be specific and NOT generic platitudes like 'improve communication'. Recognitions should call out specific wins mentioned.`
}

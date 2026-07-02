export const PORTFOLIO_URL = process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? 'https://atulsharma.vercel.app'

export const EXAMPLE_RETRO = {
  sprintName: 'Sprint 24 — Payments Refactor',
  teamSize: '7',
  plannedVelocity: '52',
  actualVelocity: '38',
  wentWell: `- Daily standups were short and focused this sprint
- The new PR template helped reviewers a lot — code reviews were faster
- Pair programming session on the payment gateway integration saved us from a major bug
- Team communication in Slack was much better, fewer lost messages
- We finally got the staging environment stable`,
  improvements: `- Sprint planning was too rushed, stories weren't sized properly and we had 3 that were way too big
- Too many context switches — engineers kept getting pulled into production support mid-sprint
- The QA handoff process is still messy. No clear criteria for "ready for QA"
- Deployment pipeline broke on day 3 and we lost half a day debugging it
- Retro action items from last sprint were never followed up on`,
  blockers: `- Payment processor API documentation is outdated and wrong in several places, cost us 2 days
- Two engineers were out sick simultaneously which we didn't plan for
- Waiting on design approvals took 3 days for one story — design team is overwhelmed
- We still don't have access to production logs directly, have to go through DevOps each time`,
  additionalNotes: 'Team morale feels slightly down this sprint, lots of frustration about repeated blockers that never get resolved. Several engineers mentioned in 1:1s that they feel like they are fighting the same fires every sprint.',
}

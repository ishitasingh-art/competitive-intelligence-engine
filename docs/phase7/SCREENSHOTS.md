# Production interface review

Before captures use accepted `0f3e7a8`; after captures use the readiness candidate. Same static Pages path, Chromium, reduced motion and 1440/768/390×1000 CSS viewports. These are browser-rendered production React components, not redesigned mockups. Existing module identities/layouts are retained; most visible changes are the compact navigation's clear dismissal and focus behavior.

## All seven routes

| Route                                   | Desktop                                                                                               | Tablet                                                                                              | Phone                                                                                               |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Market Overview / Intelligence Briefing | [Before](captures/before-overview-1440.png) · [After](captures/after-overview-1440.png)               | [Before](captures/before-overview-768.png) · [After](captures/after-overview-768.png)               | [Before](captures/before-overview-390.png) · [After](captures/after-overview-390.png)               |
| Competitor Benchmarking                 | [Before](captures/before-benchmarking-1440.png) · [After](captures/after-benchmarking-1440.png)       | [Before](captures/before-benchmarking-768.png) · [After](captures/after-benchmarking-768.png)       | [Before](captures/before-benchmarking-390.png) · [After](captures/after-benchmarking-390.png)       |
| Positioning & Messaging                 | [Before](captures/before-positioning-1440.png) · [After](captures/after-positioning-1440.png)         | [Before](captures/before-positioning-768.png) · [After](captures/after-positioning-768.png)         | [Before](captures/before-positioning-390.png) · [After](captures/after-positioning-390.png)         |
| Opportunity Intelligence                | [Before](captures/before-opportunities-1440.png) · [After](captures/after-opportunities-1440.png)     | [Before](captures/before-opportunities-768.png) · [After](captures/after-opportunities-768.png)     | [Before](captures/before-opportunities-390.png) · [After](captures/after-opportunities-390.png)     |
| Sales Battlecards                       | [Before](captures/before-battlecards-1440.png) · [After](captures/after-battlecards-1440.png)         | [Before](captures/before-battlecards-768.png) · [After](captures/after-battlecards-768.png)         | [Before](captures/before-battlecards-390.png) · [After](captures/after-battlecards-390.png)         |
| GTM Recommendations                     | [Before](captures/before-recommendations-1440.png) · [After](captures/after-recommendations-1440.png) | [Before](captures/before-recommendations-768.png) · [After](captures/after-recommendations-768.png) | [Before](captures/before-recommendations-390.png) · [After](captures/after-recommendations-390.png) |
| AI Research Workspace                   | [Before](captures/before-ai-workspace-1440.png) · [After](captures/after-ai-workspace-1440.png)       | [Before](captures/before-ai-workspace-768.png) · [After](captures/after-ai-workspace-768.png)       | [Before](captures/before-ai-workspace-390.png) · [After](captures/after-ai-workspace-390.png)       |

## Presentation, evidence and drawer

| State                | Desktop                                                                                                           | Tablet                                                                                                          | Phone                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Presentation         | [Before](captures/before-presentation-1440.png) · [After](captures/after-presentation-1440.png)                   | [Before](captures/before-presentation-768.png) · [After](captures/after-presentation-768.png)                   | [Before](captures/before-presentation-390.png) · [After](captures/after-presentation-390.png)                   |
| Presentation sources | [Before](captures/before-presentation-evidence-1440.png) · [After](captures/after-presentation-evidence-1440.png) | [Before](captures/before-presentation-evidence-768.png) · [After](captures/after-presentation-evidence-768.png) | [Before](captures/before-presentation-evidence-390.png) · [After](captures/after-presentation-evidence-390.png) |
| Compact navigation   | Not applicable                                                                                                    | [Before](captures/before-navigation-768.png) · [After](captures/after-navigation-768.png)                       | [Before](captures/before-navigation-390.png) · [After](captures/after-navigation-390.png)                       |

## Native browser zoom

Representative [200% AI Workspace](captures/after-zoom-2-ai-workspace.png), [400% GTM reading](captures/after-zoom-4-recommendations.png), [400% battlecard](captures/after-zoom-4-battlecards.png) and [400% presentation](captures/zoom-4-chapter-5.png). The full captures directory includes all six presentation chapters at each zoom level. These tests use native zoom in an isolated profile, not a physical phone or assistive technology.

![Candidate presentation](captures/after-presentation-1440.png)

![Candidate compact navigation](captures/after-navigation-390.png)

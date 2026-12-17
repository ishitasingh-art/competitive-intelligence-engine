# Known limits and proposed next steps

## Outstanding experience review

- This branch has scripted browser verification and developer visual inspection. It has not had target-user tasks, a screen-reader study, cross-browser certification or a field performance study. Do not claim improved comprehension, task completion or time savings.
- The large opening headline makes an existing finding easier to encounter in the initial viewport. It is an editorial selection in source order, not a computed ranking of the most consequential insight. Product-owner review should confirm this prominence and wording.
- The retained summaries, source caveats and competitor details still produce long mobile pages. The redesign prioritises the lead and readable type; it does not claim a shorter page or a complete navigation redesign.
- The desktop evidence dock leaves a narrower reading column. At smaller laptop widths it changes to a modal to preserve readable content. It is not resizable or pinnable, and there is no URL-deep-linked source state.
- A finding switch resets the source search to the newly cited group. This avoids carrying a stale empty filter across findings, but should be checked with research users. Responsive mode changes preserve the current search instead.
- The complete library can contain a long source list on mobile. Search and grouping remain available; pagination and virtualisation are not introduced for the small fixtures.
- The Fieldnote foundation is shared, but the detailed interactions/layouts of the five other modules remain the existing product. The additive CSS layer is a pragmatic first slice and carries some legacy cascade maintenance cost.
- The local three-run timing sample has slightly slower median paint/source-opening times and higher CLS; its ranges overlap. The [performance report](PERFORMANCE.md) discloses the results and the 4.4KB compressed artifact increase. Field performance and loading-layout improvements need a separate, measured follow-up.
- Automated accessibility checks cannot judge every color combination, diagram meaning or assistive-technology announcement. The existing positioning chart needs manual inspection where axe returns an incomplete contrast check. No automated violations were suppressed to obtain a pass.
- Research records remain dated snapshots and vendor assertions. No new research, independent fact verification, market scoring or AI evaluation is implied. Optional local OpenAI integration remains implemented but not live-validated; public simulation stays offline.

## Suggested review tasks

Ask a product marketer to identify the lead interpretation, explain its limitations, find the excerpt supporting it, switch to another finding and return to the brief. Repeat on a phone and with keyboard only. Observe incorrect assumptions about source verification and ranking, rather than supplying a numerical satisfaction score without a study.

Manually review screen-reader navigation/announcements, zoom at 200–400%, touch dismissal, high contrast and Safari/Firefox behavior. Confirm that source selection remains understandable when the desktop dock is open and that the phone modal preserves the reader’s place.

## Phase 6B.2 recommendation — requires a separate approval

1. Extend Fieldnote into Interactive Competitive Landscape and Messaging DNA using actual existing research fields and transparent selection states.
2. Introduce dynamic competitor selection and contextual inspection only when their data relationships are defined. Avoid treating illustrative chart positions as newly measured competitive scores.
3. Explore evidence gaps using existing unknown/conflicting states, with explicit source ownership, caveats and validation steps. Absence of evidence must remain distinct from absence of a capability.
4. Reuse the citation index, source dock, focus behavior, reduced-motion rules and regression tests from this slice. Test each interaction with product marketers before broadening it.

Opportunity narratives, GTM presentation and reading mode belong to the later proposed Phase 6B.3. Presentation mode remains outside this slice. Strategy Workspace and Report Builder remain unimplemented concepts. No work on these phases is authorised by completion of Phase 6B.1.

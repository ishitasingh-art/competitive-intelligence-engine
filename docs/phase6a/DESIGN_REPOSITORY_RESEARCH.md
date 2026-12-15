# Design repository research and minimal selection

> Phase 6A · Review date 10 December 2026 · Source inspection only; no repository installers, third-party runtime code or production dependencies were adopted.

## Method and reproducibility

Inspected README/documentation, root licence text, repository trees, package manifests and **40 selected source/example/skill-documentation files across 21 GitHub repositories**. Representative paths and immutable commit links are below. This is a focused review, not a full code/security audit or execution of each library’s demo. No npm packages were installed to benchmark candidates; bundle implications are architectural assessments, **not measured candidate bundle sizes**.

Live GitHub metadata returned some push timestamps later than the client’s review date. To avoid reporting future activity as current evidence, source/licence/example review is pinned to the last available commit on or before **10 December 2026, 18:29:59 UTC** (end of that client-local day). The commit dates below are activity observations, not stable-release promises. All repositories returned unarchived metadata; that flag is not a historical maintenance guarantee. No popularity/star count is used as quality evidence. Sampled monorepo manifest versions/peer ranges are not proof of a published stable package or an integration test.

Repository skills were inspected as design-research material, not installed or adopted as governing agent instructions. Their commands, delegates and upload suggestions were not executed. Only public repository/site material was requested; no private research was sent to any design service.

## Findings and decisions

| Repository                                                                                      | Inspected fit / actual implementation                                                                                                                                           | Accessibility, bundle and compatibility implications                                                                                                                                                 | Decision                              |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Search script is a Python BM25 catalogue, not user research. Style/chart/type taxonomies are useful prompts; React guidance is not an implementation guarantee.                 | No runtime bytes if used as reference. Accessibility checklist is advisory. Do not run its install/persist commands or accept numerical style dials as quality proof.                                | Reference only                        |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable)                                     | Codex-compatible design critique/anti-pattern vocabulary; source skill covers operate/read, hierarchy and hardening. This is tooling guidance, not a component system.          | No runtime bytes. Recommendations still need contextual a11y and user tests. Read as research, not an instruction to install tools or delegate agents.                                               | Primary critique reference            |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)                   | A catalogue of extracted site design documents; useful for comparing grammar, not copying brand tokens/assets.                                                                  | No runtime dependency. Repository MIT does not grant third-party fonts, marks, screenshots or visual identities. Accessibility of extracted systems is not certified.                                | Reference only                        |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)                                 | Provides composition/typography discipline and alternative layouts. Its product/marketing-page assumptions need adaptation for dense evidence work.                             | No runtime bytes. Do not execute photo/tool installation instructions or substitute visual taste for comprehension. Keep local/private-data boundaries.                                              | Secondary composition reference       |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)                                 | SpotlightCard is pointer decoration; AnimatedContent imports GSAP/ScrollTrigger. CSS/TS variants can fit Vite but effects do not expose analytical content.                     | Component-specific costs can include GSAP/WebGL elsewhere; source-pointer decoration is not an accessible interaction. Restricted licence means it is not an unrestricted MIT library.               | Do not adopt in MVP                   |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui)                               | Bento Grid and BlurFade are actual React source; BlurFade imports Motion and starts at opacity 0 with blur/translation. Registry assumes Tailwind-style utility infrastructure. | Copied code still brings imports/maintenance. Blur text can recreate the app’s former contrast issue; reduced-motion behavior must be added/tested for the chosen component.                         | Study disclosure, avoid decoration    |
| [motiondivision/motion](https://github.com/motiondivision/motion)                               | React source exposes reduced-motion handling and subpath entry points. Reviewed source manifest declares React 18/19 compatibility.                                             | Tree-shaking helps, but full React runtime is not zero-cost; measure the chosen import in the actual build. No CSS transition requires this by default; dynamically changing preferences need tests. | Conditional single motion library     |
| [imskyleen/animate-ui](https://github.com/imskyleen/animate-ui)                                 | Actual Radix dialog docs/accordion source use React, Lucide and utility classes. Motion-enhanced primitives introduce a second behavior/style layer.                            | Restricted Commons Clause; audit copied component terms and reduced motion/focus. Extra primitive/motion/Tailwind assumptions are unnecessary for the first slice.                                   | Do not adopt in MVP                   |
| [plouc/nivo](https://github.com/plouc/nivo)                                                     | SVG scatter source composes axes, legends, mesh and layers; example also shows Canvas. Manifest declares React 19 support.                                                      | Several scoped packages plus D3/react-spring: materially more than four points need. SVG role/labels help, but keyboard/data-table equivalents remain app work; Canvas is harder to inspect.         | Defer; native map first               |
| [xyflow/xyflow](https://github.com/xyflow/xyflow)                                               | GraphView composes node/edge renderers; @xyflow/react declares React >=18. Good for a genuine node-based editor, not a free-form drawing metaphor.                              | CSS, system and Zustand dependencies; viewport/focus/keyboard instructions need testing. MIT core differs from paid Pro examples. Current model lacks semantic strategy edges.                       | Conditional future graph only         |
| [apache/echarts](https://github.com/apache/echarts)                                             | Inspected ARIA extension installation and ARIA chart example. JavaScript/TypeScript library can integrate with React through lifecycle hooks.                                   | Broad engine with Canvas/SVG; use modular imports if adopted. ARIA description is not complete keyboard interaction or accessible data. Overkill for present qualitative data.                       | Do not add for MVP                    |
| [airbnb/visx](https://github.com/airbnb/visx)                                                   | XYChart uses React contexts, responsive sizing, events and tooltips; reviewed manifest supports React 18/19. Lower-level primitives allow custom expression.                    | Pick small packages if a real chart is needed; XYChart itself pulls many peers/helpers. Tooltip/focus/labels are author responsibility. Not a drop-in accessible product.                            | Future custom charts, not now         |
| [tremorlabs/tremor](https://github.com/tremorlabs/tremor)                                       | Actual Dialog wraps Radix; AreaChart wraps Recharts. This requested repo is a raw component source app, not necessarily a package to npm-install.                               | Source app uses React 18/Recharts 2/Tailwind conventions. React 19 must be verified separately. Significant copied style/utility surface and relatively old sampled commit.                          | Do not migrate to it                  |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui)                                                 | Dialog source wraps Radix with utility classes and code ownership. React/Vite is possible, but copying requires resolving tokens/import aliases and Tailwind assumptions.       | Not a zero-dependency magic kit. Primitive accessibility helps; application focus/contrast still require tests. Full adoption risks a generic dashboard restyle.                                     | Selective behavior reference          |
| [keenthemes/reui](https://github.com/keenthemes/reui)                                           | Actual Dialog and Data Grid show Radix/utility infrastructure; richer workbench patterns are useful references. Core repo licence is distinct from Pro catalogues.              | A kit migration adds style/utility/behavior maintenance. Do not copy dashboard layouts just because examples look polished; keep analytical controls/data semantics.                                 | Reference, no kit migration           |
| [jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn)                                           | Theme editor/preview source includes Next navigation/store/account hooks. Useful token exploration, not a runtime requirement for this Vite app.                                | Exporting reviewed local variables costs no runtime. Do not install its Next app or upload private research/screenshots to a theme/AI service.                                                       | Local token ideas only                |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide)                                   | Already installed in MarketLens. React Icon source uses SVG, named imports and icon node rendering; manifest is compatible with the existing framework.                         | Retain tree-shaken named imports, labels on buttons and aria-hidden decorative icons. ISC/Feather notices must remain; no upgrade needed for this phase.                                             | Retain existing dependency            |
| [radix-ui/primitives](https://github.com/radix-ui/primitives)                                   | Dialog source includes focus scope, dismissible layer, portal and scroll handling; manifest explicitly supports React 19. Good headless primitive alternative.                  | Modular, but includes focus/scroll helpers. Provides behavior rather than a visual brand. Do not install alongside another full primitive system without a demonstrated gap.                         | Preferred conditional behavior option |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum)                                 | React Aria Components Dialog source and manifest support React 19 and expose unstyled behavior. Broad internationalization/interaction coverage.                                | Broader React Aria/Stately dependencies; measured import cost needed. Good alternative to Radix for complex composites, not a reason to add both or adopt Spectrum visuals.                          | Alternative, not co-installation      |
| [observablehq/plot](https://github.com/observablehq/plot)                                       | Inspected accessibility docs, dot mark source and React integration docs. Concise SVG/HTML plotting of actual tabular data; root/per-mark ARIA options are explicit.            | DOM integration or SSR wrapper needed; D3 adds cost. Labels do not supply keyboard exploration automatically. Strong editorial chart reference, but current plots do not require it.                 | Future chart option if data merits it |
| [unovue/inspira-ui](https://github.com/unovue/inspira-ui)                                       | Actual Focus.vue imports motion-v; examples are Vue components. Useful comparison showing why visual similarity is not stack compatibility.                                     | Vue/Nuxt stack would add a second framework or require a manual rewrite; focus effects are not research functionality.                                                                               | Reject for React app                  |

### Aceternity UI — access/licensing limitation

The official [licence page](https://ui.aceternity.com/license) and [installation documentation](https://ui.aceternity.com/docs/install-nextjs) returned HTTP 403 in this environment. There was no user-specified canonical repository to substitute. Community mirrors are not authoritative licence evidence. Its exact current free/paid component terms, accessible source behavior and bundle cost are **not independently verified here**. Do not adopt code or assert blanket MIT compatibility. Revisit only if its official material becomes accessible and a concrete component solves a validated task.

## Licence and activity record

Actual root licence text takes precedence over GitHub’s SPDX guess. In particular GitHub returned `NOASSERTION` for React Bits, Animate UI and Lucide; the file inspection resolves why. Both Commons Clause projects include redistribution restrictions and should not be described as unrestricted MIT. This is a practical dependency-review note, not legal advice or a claim that every use is prohibited.

| Repository                           | Inspected licence                                   | Last sampled commit date (UTC) | Snapshot                                                                                                                |
| ------------------------------------ | --------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| nextlevelbuilder/ui-ux-pro-max-skill | MIT                                                 | 2026-12-10                     | [`95b29e8302`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/commit/95b29e8302d486bb41278b3e0d3602637d7e059a) |
| pbakaus/impeccable                   | Apache-2.0                                          | 2026-12-10                     | [`2196675e85`](https://github.com/pbakaus/impeccable/commit/2196675e8561f6005e001fd36a25336664954d78)                   |
| VoltAgent/awesome-design-md          | MIT (repository; third-party brand rights separate) | 2026-12-06                     | [`7bbe41f49b`](https://github.com/VoltAgent/awesome-design-md/commit/7bbe41f49bf73c902d5825b4374976c3be3f3f62)          |
| Leonxlnx/taste-skill                 | MIT                                                 | 2026-11-26                     | [`952435f63a`](https://github.com/Leonxlnx/taste-skill/commit/952435f63acece7d2fcb4b4d3c1786c1c43603e0)                 |
| DavidHDev/react-bits                 | MIT + Commons Clause (restricted; not plain MIT)    | 2026-12-06                     | [`c58b18c20c`](https://github.com/DavidHDev/react-bits/commit/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3)                 |
| magicuidesign/magicui                | MIT (OSS; paid offerings separate)                  | 2026-12-10                     | [`d1a2d1c35c`](https://github.com/magicuidesign/magicui/commit/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383)                |
| motiondivision/motion                | MIT (OSS)                                           | 2026-12-10                     | [`dc5dddbc21`](https://github.com/motiondivision/motion/commit/dc5dddbc211067287dd72e75d75e00d1041a1eb7)                |
| imskyleen/animate-ui                 | MIT + Commons Clause (restricted)                   | 2026-12-06                     | [`5b7cd267e4`](https://github.com/imskyleen/animate-ui/commit/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4)                 |
| plouc/nivo                           | MIT                                                 | 2026-07-21                     | [`0dae2c3205`](https://github.com/plouc/nivo/commit/0dae2c32052a573f9f1d66ec1b453b572119b265)                           |
| xyflow/xyflow                        | MIT core; Pro examples/support separate             | 2026-12-10                     | [`a50bf03563`](https://github.com/xyflow/xyflow/commit/a50bf035631cc993177a5d93745363433bba71ab)                        |
| apache/echarts                       | Apache-2.0                                          | 2026-12-10                     | [`0be78660a5`](https://github.com/apache/echarts/commit/0be78660a549db06a1539282430509ba92ab8dfe)                       |
| airbnb/visx                          | MIT                                                 | 2026-06-22                     | [`485c035966`](https://github.com/airbnb/visx/commit/485c0359664ee8e612992defb16e1f035ed40b23)                          |
| tremorlabs/tremor                    | Apache-2.0                                          | 2025-10-10                     | [`ca4d588f47`](https://github.com/tremorlabs/tremor/commit/ca4d588f47820ff3d514d37fa4ee08a4222dec11)                    |
| shadcn-ui/ui                         | MIT                                                 | 2026-12-07                     | [`c666d3cf93`](https://github.com/shadcn-ui/ui/commit/c666d3cf934de461faf5ebfb24717cf06ab3bbd5)                         |
| keenthemes/reui                      | MIT OSS; Pro separate                               | 2026-12-07                     | [`34c839ca20`](https://github.com/keenthemes/reui/commit/34c839ca20c576c99b1eb16739509431f1e5e1aa)                      |
| jnsahaj/tweakcn                      | Apache-2.0                                          | 2026-09-03                     | [`a3b47b37cb`](https://github.com/jnsahaj/tweakcn/commit/a3b47b37cba97dd637de517aab52c45ec0f83456)                      |
| lucide-icons/lucide                  | ISC + retained Feather-derived notices              | 2026-12-10                     | [`a0a9aa6f81`](https://github.com/lucide-icons/lucide/commit/a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0)                  |
| radix-ui/primitives                  | MIT                                                 | 2026-12-10                     | [`d2f83a0789`](https://github.com/radix-ui/primitives/commit/d2f83a07890a97d6d06630caca525313e2c3a47b)                  |
| adobe/react-spectrum                 | Apache-2.0                                          | 2026-12-07                     | [`9e1fb0a7fd`](https://github.com/adobe/react-spectrum/commit/9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4)                 |
| observablehq/plot                    | ISC                                                 | 2026-12-03                     | [`62218fd24d`](https://github.com/observablehq/plot/commit/62218fd24dfecf1378ce91862eff9c29c5f829aa)                    |
| unovue/inspira-ui                    | MIT                                                 | 2026-11-27                     | [`cc384ec9d2`](https://github.com/unovue/inspira-ui/commit/cc384ec9d240bbbadb6b8e7375d20d3657f071a7)                    |

Tremor's sampled activity is October 2025; visx June 2026; Nivo July 2026; tweakcn September 2026. Those gaps merit compatibility/release review before adoption, not an assertion of abandonment. Other sampled commits are later in 2026. Inspect actual latest supported releases again at implementation time; do not install a monorepo branch snapshot as a stable release.

MIT/ISC components require retaining their copyright/licence notices. Apache-2.0 components require their licence and applicable NOTICE/change obligations. Copied source is still a dependency to maintain. A repository's code licence does not grant rights to a vendor’s branding, paid catalogue, proprietary font or screenshot. The existing original toolkit MIT licence remains unchanged.

## Minimal coherent recommendation

1. **Use now, without runtime additions:** existing React/TypeScript/Vite/plain CSS/Zod/Lucide, native semantic HTML, and a small four-company visual with buttons/list fallback. Use Impeccable's critique vocabulary and the catalogues as reading references, not installed infrastructure.
2. **Conditional in 6B:** one focused Radix primitive only if existing native dialog controls cannot meet the approved dock/composite behavior; React Aria is an alternative, not another simultaneous layer. Preserve existing working behavior first.
3. **Conditional motion:** CSS for modest selection/disclosure/state transitions. Motion only when a named state/relationship requires more, with a measured actual import delta, reduced-motion tests and React 19 validation. Do not adopt BlurFade on analytical text.
4. **Defer charts/graph libraries:** no Nivo/ECharts/visx/React Flow/Plot needed for the first slice. If a future semantic graph is explicitly modeled and a list cannot answer the task, evaluate @xyflow/react with typed edges/list alternative. For real tabular chart needs, compare narrow visx/Plot imports against native SVG; choose one.

No Tailwind/Next migration, animation component bundle, chart-suite collection, remote font service, AI theme service or UI kit replacement. That is the smallest coherent stack, not an attempt to combine all the researched repositories.

## Product references: principles, not copied interfaces

| Reference  | Evidence/availability                                                                                                                                                  | Principle to test in MarketLens                                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Spotify    | [Requested design site](https://spotify.design/) redirected to the public player during review; public discovery/category content visible, no signed-in product tested | Content has an attractive entry point and a useful next thing to explore; do not import engagement ranking or artificial gamification |
| Bloomberg  | [Official Terminal page](https://www.bloomberg.com/professional/products/bloomberg-terminal/) returned 403; actual Terminal UI not inspected                           | Brief-supplied editorial-density ambition only, not an empirical finding about Bloomberg users                                        |
| Linear     | [Method](https://linear.app/method) accessible; discusses direction, goals, scope, quality and useful work                                                             | Precise hierarchy and state changes; remove low-purpose chrome, not essential analytical detail                                       |
| Flourish   | [Official site](https://flourish.studio/) accessible; stories, chart/caption sequencing and examples described                                                         | A chart answers a question inside a narrative; use user-controlled steps rather than decorative scroll effects                        |
| Perplexity | [Official explanation](https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work) accessible; answer/evidence model described                | Make supporting evidence easy to inspect; citation presence is not truth or reasoning validation                                      |
| Attio      | [Official site](https://attio.com/) returned 403; workspace UI not independently inspected                                                                             | Brief-supplied ambition for contextual workspaces, not a verified comparative usability claim                                         |

These are proposed transferable principles. No branded assets, extracted token systems or authenticated/private screens were copied. No target-user preference study was conducted. Access blocks and untested integrations remain limitations, not hidden endorsements.

## Immutable source appendix

Each entry gives the actual README, licence and selected source/example paths inspected. Public source copies stay in ignored research scratch; the deliverable records links/metadata rather than redistributing libraries.

### nextlevelbuilder/ui-ux-pro-max-skill

[README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/95b29e8302d486bb41278b3e0d3602637d7e059a/README.md) · [Licence](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/95b29e8302d486bb41278b3e0d3602637d7e059a/LICENSE) · commit `95b29e8302d486bb41278b3e0d3602637d7e059a` (2026-12-10T07:06:18Z).

- [.claude/skills/ui-ux-pro-max/SKILL.md](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/95b29e8302d486bb41278b3e0d3602637d7e059a/.claude/skills/ui-ux-pro-max/SKILL.md)
- [src/ui-ux-pro-max/scripts/search.py](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/95b29e8302d486bb41278b3e0d3602637d7e059a/src/ui-ux-pro-max/scripts/search.py)

### pbakaus/impeccable

[README](https://github.com/pbakaus/impeccable/blob/2196675e8561f6005e001fd36a25336664954d78/README.md) · [Licence](https://github.com/pbakaus/impeccable/blob/2196675e8561f6005e001fd36a25336664954d78/LICENSE) · commit `2196675e8561f6005e001fd36a25336664954d78` (2026-12-10T18:06:58Z).

- [.agents/skills/impeccable/SKILL.md](https://github.com/pbakaus/impeccable/blob/2196675e8561f6005e001fd36a25336664954d78/.agents/skills/impeccable/SKILL.md)

### VoltAgent/awesome-design-md

[README](https://github.com/VoltAgent/awesome-design-md/blob/7bbe41f49bf73c902d5825b4374976c3be3f3f62/README.md) · [Licence](https://github.com/VoltAgent/awesome-design-md/blob/7bbe41f49bf73c902d5825b4374976c3be3f3f62/LICENSE) · commit `7bbe41f49bf73c902d5825b4374976c3be3f3f62` (2026-12-06T17:23:54Z).

- [README.md](https://github.com/VoltAgent/awesome-design-md/blob/7bbe41f49bf73c902d5825b4374976c3be3f3f62/README.md)

### Leonxlnx/taste-skill

[README](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/README.md) · [Licence](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/LICENSE) · commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` (2026-11-26T23:58:09Z).

- [skills/taste-skill/SKILL.md](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md)

### DavidHDev/react-bits

[README](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/README.md) · [Licence](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/LICENSE.md) · commit `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3` (2026-12-06T21:38:40Z).

- [src/ts-default/Components/SpotlightCard/SpotlightCard.tsx](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/ts-default/Components/SpotlightCard/SpotlightCard.tsx)
- [src/ts-default/Animations/AnimatedContent/AnimatedContent.tsx](https://github.com/DavidHDev/react-bits/blob/c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3/src/ts-default/Animations/AnimatedContent/AnimatedContent.tsx)

### magicuidesign/magicui

[README](https://github.com/magicuidesign/magicui/blob/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383/README.md) · [Licence](https://github.com/magicuidesign/magicui/blob/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383/LICENSE.md) · commit `d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383` (2026-12-10T05:29:29Z).

- [apps/www/registry/magicui/bento-grid.tsx](https://github.com/magicuidesign/magicui/blob/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383/apps/www/registry/magicui/bento-grid.tsx)
- [apps/www/registry/magicui/blur-fade.tsx](https://github.com/magicuidesign/magicui/blob/d1a2d1c35cf3d0ff37737e3aa1fbfa2b9f68e383/apps/www/registry/magicui/blur-fade.tsx)

### motiondivision/motion

[README](https://github.com/motiondivision/motion/blob/dc5dddbc211067287dd72e75d75e00d1041a1eb7/README.md) · [Licence](https://github.com/motiondivision/motion/blob/dc5dddbc211067287dd72e75d75e00d1041a1eb7/LICENSE.md) · commit `dc5dddbc211067287dd72e75d75e00d1041a1eb7` (2026-12-10T11:12:28Z).

- [packages/motion/package.json](https://github.com/motiondivision/motion/blob/dc5dddbc211067287dd72e75d75e00d1041a1eb7/packages/motion/package.json)
- [packages/framer-motion/src/utils/reduced-motion/use-reduced-motion.ts](https://github.com/motiondivision/motion/blob/dc5dddbc211067287dd72e75d75e00d1041a1eb7/packages/framer-motion/src/utils/reduced-motion/use-reduced-motion.ts)

### imskyleen/animate-ui

[README](https://github.com/imskyleen/animate-ui/blob/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4/README.md) · [Licence](https://github.com/imskyleen/animate-ui/blob/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4/LICENSE.md) · commit `5b7cd267e4da2bc0a62d22acce11b00a4205e1c4` (2026-12-06T15:56:59Z).

- [apps/v1/apps/www/content/docs/primitives/radix/dialog.mdx](https://github.com/imskyleen/animate-ui/blob/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4/apps/v1/apps/www/content/docs/primitives/radix/dialog.mdx)
- [apps/v1/packages/ui/src/components/ui/accordion.tsx](https://github.com/imskyleen/animate-ui/blob/5b7cd267e4da2bc0a62d22acce11b00a4205e1c4/apps/v1/packages/ui/src/components/ui/accordion.tsx)

### plouc/nivo

[README](https://github.com/plouc/nivo/blob/0dae2c32052a573f9f1d66ec1b453b572119b265/README.md) · [Licence](https://github.com/plouc/nivo/blob/0dae2c32052a573f9f1d66ec1b453b572119b265/LICENSE.md) · commit `0dae2c32052a573f9f1d66ec1b453b572119b265` (2026-07-21T02:40:47Z).

- [packages/scatterplot/src/ScatterPlot.tsx](https://github.com/plouc/nivo/blob/0dae2c32052a573f9f1d66ec1b453b572119b265/packages/scatterplot/src/ScatterPlot.tsx)
- [packages/scatterplot/package.json](https://github.com/plouc/nivo/blob/0dae2c32052a573f9f1d66ec1b453b572119b265/packages/scatterplot/package.json)
- [examples/codesandbox/src/charts/ScatterPlot.tsx](https://github.com/plouc/nivo/blob/0dae2c32052a573f9f1d66ec1b453b572119b265/examples/codesandbox/src/charts/ScatterPlot.tsx)

### xyflow/xyflow

[README](https://github.com/xyflow/xyflow/blob/a50bf035631cc993177a5d93745363433bba71ab/README.md) · [Licence](https://github.com/xyflow/xyflow/blob/a50bf035631cc993177a5d93745363433bba71ab/LICENSE) · commit `a50bf035631cc993177a5d93745363433bba71ab` (2026-12-10T14:28:25Z).

- [packages/react/src/container/GraphView/index.tsx](https://github.com/xyflow/xyflow/blob/a50bf035631cc993177a5d93745363433bba71ab/packages/react/src/container/GraphView/index.tsx)
- [packages/react/package.json](https://github.com/xyflow/xyflow/blob/a50bf035631cc993177a5d93745363433bba71ab/packages/react/package.json)

### apache/echarts

[README](https://github.com/apache/echarts/blob/0be78660a549db06a1539282430509ba92ab8dfe/README.md) · [Licence](https://github.com/apache/echarts/blob/0be78660a549db06a1539282430509ba92ab8dfe/LICENSE) · commit `0be78660a549db06a1539282430509ba92ab8dfe` (2026-12-10T10:52:54Z).

- [src/component/aria/install.ts](https://github.com/apache/echarts/blob/0be78660a549db06a1539282430509ba92ab8dfe/src/component/aria/install.ts)
- [test/aria-line-bar.html](https://github.com/apache/echarts/blob/0be78660a549db06a1539282430509ba92ab8dfe/test/aria-line-bar.html)

### airbnb/visx

[README](https://github.com/airbnb/visx/blob/485c0359664ee8e612992defb16e1f035ed40b23/README.md) · [Licence](https://github.com/airbnb/visx/blob/485c0359664ee8e612992defb16e1f035ed40b23/LICENSE) · commit `485c0359664ee8e612992defb16e1f035ed40b23` (2026-06-22T14:20:47Z).

- [packages/visx-xychart/package.json](https://github.com/airbnb/visx/blob/485c0359664ee8e612992defb16e1f035ed40b23/packages/visx-xychart/package.json)
- [packages/visx-xychart/src/components/XYChart.tsx](https://github.com/airbnb/visx/blob/485c0359664ee8e612992defb16e1f035ed40b23/packages/visx-xychart/src/components/XYChart.tsx)

### tremorlabs/tremor

[README](https://github.com/tremorlabs/tremor/blob/ca4d588f47820ff3d514d37fa4ee08a4222dec11/README.md) · [Licence](https://github.com/tremorlabs/tremor/blob/ca4d588f47820ff3d514d37fa4ee08a4222dec11/LICENSE) · commit `ca4d588f47820ff3d514d37fa4ee08a4222dec11` (2025-10-10T13:08:21Z).

- [src/components/Dialog/Dialog.tsx](https://github.com/tremorlabs/tremor/blob/ca4d588f47820ff3d514d37fa4ee08a4222dec11/src/components/Dialog/Dialog.tsx)
- [src/components/AreaChart/AreaChart.tsx](https://github.com/tremorlabs/tremor/blob/ca4d588f47820ff3d514d37fa4ee08a4222dec11/src/components/AreaChart/AreaChart.tsx)

### shadcn-ui/ui

[README](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/README.md) · [Licence](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/LICENSE.md) · commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5` (2026-12-07T21:07:39Z).

- [apps/v4/registry/new-york-v4/ui/dialog.tsx](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/dialog.tsx)
- [apps/v4/registry/new-york-v4/examples/dialog-demo.tsx](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/dialog-demo.tsx)

### keenthemes/reui

[README](https://github.com/keenthemes/reui/blob/34c839ca20c576c99b1eb16739509431f1e5e1aa/README.md) · [Licence](https://github.com/keenthemes/reui/blob/34c839ca20c576c99b1eb16739509431f1e5e1aa/LICENSE.md) · commit `34c839ca20c576c99b1eb16739509431f1e5e1aa` (2026-12-07T10:13:54Z).

- [components/ui/dialog.tsx](https://github.com/keenthemes/reui/blob/34c839ca20c576c99b1eb16739509431f1e5e1aa/components/ui/dialog.tsx)
- [registry-reui/bases/radix/reui/data-grid/data-grid.tsx](https://github.com/keenthemes/reui/blob/34c839ca20c576c99b1eb16739509431f1e5e1aa/registry-reui/bases/radix/reui/data-grid/data-grid.tsx)

### jnsahaj/tweakcn

[README](https://github.com/jnsahaj/tweakcn/blob/a3b47b37cba97dd637de517aab52c45ec0f83456/README.md) · [Licence](https://github.com/jnsahaj/tweakcn/blob/a3b47b37cba97dd637de517aab52c45ec0f83456/LICENSE) · commit `a3b47b37cba97dd637de517aab52c45ec0f83456` (2026-09-03T17:06:07Z).

- [app/community/components/community-theme-preview-dialog.tsx](https://github.com/jnsahaj/tweakcn/blob/a3b47b37cba97dd637de517aab52c45ec0f83456/app/community/components/community-theme-preview-dialog.tsx)

### lucide-icons/lucide

[README](https://github.com/lucide-icons/lucide/blob/a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0/README.md) · [Licence](https://github.com/lucide-icons/lucide/blob/a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0/LICENSE) · commit `a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0` (2026-12-10T16:05:55Z).

- [packages/lucide-react/src/Icon.ts](https://github.com/lucide-icons/lucide/blob/a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0/packages/lucide-react/src/Icon.ts)
- [packages/lucide-react/package.json](https://github.com/lucide-icons/lucide/blob/a0a9aa6f81ba6d9edce3d93eef9ca1326d24b3a0/packages/lucide-react/package.json)

### radix-ui/primitives

[README](https://github.com/radix-ui/primitives/blob/d2f83a07890a97d6d06630caca525313e2c3a47b/README.md) · [Licence](https://github.com/radix-ui/primitives/blob/d2f83a07890a97d6d06630caca525313e2c3a47b/LICENSE) · commit `d2f83a07890a97d6d06630caca525313e2c3a47b` (2026-12-10T18:17:26Z).

- [packages/react/dialog/src/dialog.tsx](https://github.com/radix-ui/primitives/blob/d2f83a07890a97d6d06630caca525313e2c3a47b/packages/react/dialog/src/dialog.tsx)
- [packages/react/dialog/package.json](https://github.com/radix-ui/primitives/blob/d2f83a07890a97d6d06630caca525313e2c3a47b/packages/react/dialog/package.json)

### adobe/react-spectrum

[README](https://github.com/adobe/react-spectrum/blob/9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4/README.md) · [Licence](https://github.com/adobe/react-spectrum/blob/9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4/LICENSE) · commit `9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4` (2026-12-07T18:02:27Z).

- [packages/react-aria-components/src/Dialog.tsx](https://github.com/adobe/react-spectrum/blob/9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4/packages/react-aria-components/src/Dialog.tsx)
- [packages/react-aria-components/package.json](https://github.com/adobe/react-spectrum/blob/9e1fb0a7fdb7bd41fcd6750ade74c6072fc739e4/packages/react-aria-components/package.json)

### observablehq/plot

[README](https://github.com/observablehq/plot/blob/62218fd24dfecf1378ce91862eff9c29c5f829aa/README.md) · [Licence](https://github.com/observablehq/plot/blob/62218fd24dfecf1378ce91862eff9c29c5f829aa/LICENSE) · commit `62218fd24dfecf1378ce91862eff9c29c5f829aa` (2026-12-03T09:15:21Z).

- [docs/features/accessibility.md](https://github.com/observablehq/plot/blob/62218fd24dfecf1378ce91862eff9c29c5f829aa/docs/features/accessibility.md)
- [src/marks/dot.js](https://github.com/observablehq/plot/blob/62218fd24dfecf1378ce91862eff9c29c5f829aa/src/marks/dot.js)
- [docs/getting-started.md](https://github.com/observablehq/plot/blob/62218fd24dfecf1378ce91862eff9c29c5f829aa/docs/getting-started.md)

### unovue/inspira-ui

[README](https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/README.md) · [Licence](https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/LICENSE) · commit `cc384ec9d240bbbadb6b8e7375d20d3657f071a7` (2026-11-27T20:07:16Z).

- [app/components/inspira/ui/focus/Focus.vue](https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/app/components/inspira/ui/focus/Focus.vue)
- [app/components/inspira/examples/focus/FocusDemo.vue](https://github.com/unovue/inspira-ui/blob/cc384ec9d240bbbadb6b8e7375d20d3657f071a7/app/components/inspira/examples/focus/FocusDemo.vue)

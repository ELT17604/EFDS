# Platform implementation mapping

Read canonical §4, §10, §15–17. Mapping below is implementation guidance, not a new normative source or an SDK. Only Web reference output is implemented in this revision; native mappings require actual platform testing.

| Area | Apple native (iOS/iPadOS/macOS) | Android | Web/PWA | Windows/Linux desktop |
|---|---|---|---|---|
| Navigation | NavigationStack/TabView/NavigationSplitView; native show/hide sidebar and menu commands | Material 3 NavigationBar/Rail/Drawer adaptive to Window Size Class | semantic nav, default expanded desktop sidebar, keyboard toggle and responsive bottom nav where needed | native window/menu/keyboard conventions; M3 structure and adaptive sidebar |
| Colors | semantic dynamic Color / asset catalog, explicit light/dark variants; retain system controls | lightColorScheme/darkColorScheme mapping, neutral surfaces independently reviewed | generated CSS vars, explicit data-theme override | toolkit semantic brush/resources, light/dark |
| Typography | Dynamic Type/system text styles and locale-aware fallback; optional licensed editorial face | Material typography with sp/fontScale | rem scaling, lang-specific fallback, tabular-nums | toolkit system scaling |
| Icons | SF Symbols | Material Symbols | Material Symbols or justified consistent business SVG | same M3 icon strategy, respect native affordances |
| Forms/dialogs | Button/TextField/Alert/Sheet, native validation and focus | Material Button/TextField/Dialog and semantics | label/input/button/dialog, native or equivalent focus/return | toolkit native input, menus, keyboard focus |
| Motion | system transitions, Reduce Motion | Compose transitions, animator/accessibility settings, predictive back where supported | CSS/WAAPI, prefers-reduced-motion, no scroll hijack | platform preference and window behavior |
| Accessibility | VoiceOver, Dynamic Type, Reduce Transparency | TalkBack, font scaling, semantics | WCAG 2.2 AA; keyboard, screen reader, contrast, forced-colors | accessibility tree, keyboard and system scaling |

Example mapping: Canvas → SwiftUI custom dynamic background / Compose background or surface / CSS --efds-color-canvas. Primary + On Primary must travel together. Do not force Web px or CSS shadows on native components. Each implementation documents unsupported/untested behavior and fallback. Native APIs vary by SDK and OS; verify target official docs before coding.

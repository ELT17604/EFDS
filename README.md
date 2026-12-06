# ELT Forma Design System

Form · Order · Timeless · Universal

EFDS（ELT 形序设计系统）是 ELT Group 的跨平台 UI 设计规范，为不同产品提供共同的视觉语言和交互原则，同时保留各自的品牌特色。

适用于 Web、PWA、Apple 平台、Android、Windows 和 Linux，供设计师、开发者及 AI Agent 使用。

当前版本：`v1.0.2-fix1`（审阅候选）

## 文档

- [设计规范](specification/EFDS.md)：完整规范，以此为准。
- [项目接入](agents/ONBOARDING.md) · [Agent 指南](AGENTS.md) · [Master Prompt](agents/MASTER_PROMPT.md)
- [Design Tokens](tokens/README.md) · [Manifest](efds.manifest.json) · [项目配置](templates/PROJECT_DESIGN_PROFILE.json)
- [平台适配](platforms/README.md) · [设计范式](patterns/README.md)
- [质量验收](compliance/README.md) · [版本治理](GOVERNANCE.md) · [更新记录](CHANGELOG.md)

## 示例

| 项目 | 用途 |
| --- | --- |
| [Linen Text](example/linen-text/README.md) | 小型文本工具 |
| [Harbor Inventory](example/harbor-inventory/README.md) | 中型库存管理 |
| [Morrow Studio](example/morrow-studio/README.md) | 大型工作空间，默认视觉参考 |
| [Component Gallery](example/gallery/README.md) | 交互组件展示 |

Morrow Studio 为已认可的视觉参考，Graphite 为中性备选。其余示例仍待完整验收。复现参考界面请见[规范中的操作说明](specification/EFDS.md#efds-morrow-web)。

## 本地预览

在仓库根目录运行：

```sh
python3 -m http.server 4173
```

访问 [Morrow Studio](http://localhost:4173/example/morrow-studio/) 或 [Component Gallery](http://localhost:4173/example/gallery/)。

## 检查与版本

```sh
python3 scripts/generate.py --check
python3 scripts/validate.py
node --check example/morrow-studio/app.js
```

浏览器测试见[测试说明](tests/browser/README.md)。自动检查不能替代实际界面验收。项目接入时应固定 Git commit，而非直接依赖 main。

当前文档由 `scripts/export.py` 导出。历史 v1.0.2 文档可在提交 `5dbc292` 中找到。

© 2026 ELT Group

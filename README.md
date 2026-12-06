<p align="center"><img src="assets/brand/forma-icon-light.svg" width="100" alt="Forma Mark"></p>

# ELT Forma Design System (EFDS)

Form · Order · Timeless · Universal

[Forma 品牌标识](assets/brand/README.md) · [品牌应用示例](assets/brand/examples/README.md)

**当前工程修订：v1.0.2-fix1（review candidate）**

跨平台、面向人类和 AI Agent 的 UI 设计规范。统一设计基因而非统一模板；Morrow Studio 是新界面的默认样式，Graphite 中性石墨为备选，四组深浅主题均保留。原版 Morrow Studio 是所有者认可的优先审美参考：温润编辑式排版、自然有色表面、低调精致的构图。绿色、蓝色深色基底均可使用，不以色相判定合规。已认可的视觉身份不得被通用色板自动覆盖。

## 从这里开始

- [权威规范正文](specification/EFDS.md)（完整中文规范，唯一事实来源）
- [AI Agent 入口](AGENTS.md) / [Master Prompt](agents/MASTER_PROMPT.md) / [无上下文接入流程](agents/ONBOARDING.md)
- [机器可读 Manifest](efds.manifest.json) / [Tokens](tokens/README.md) / [Project Profile](templates/PROJECT_DESIGN_PROFILE.json)
- [平台映射](platforms/README.md) / [设计范式与反例](patterns/README.md) / [Morrow Studio](example/morrow-studio/README.md) / [Component Gallery](example/gallery/README.md)
- [验收体系](compliance/README.md) / [治理](GOVERNANCE.md) / [变更记录](CHANGELOG.md)

## 规模参考

- [Linen Text](example/linen-text/README.md)：小型工具。
- [Harbor Inventory](example/harbor-inventory/README.md)：中型数据管理。
- [Morrow Studio](example/morrow-studio/README.md)：已认可的大型工作空间视觉范式。

前两者为待审阅参考，不代表已通过完整验收。详见正文 §3.4.1。按固定版本复现布局、主题和组件时，使用 [Morrow Web 复现步骤](specification/EFDS.md#efds-morrow-web)。

## 验证与使用

```sh
python3 scripts/generate.py --check
python3 scripts/validate.py
node --check example/morrow-studio/app.js
python3 -m http.server 4173
```
打开 http://localhost:4173/example/morrow-studio/。组件参考：打开 http://localhost:4173/example/gallery/。浏览器测试见 [tests/browser/README.md](tests/browser/README.md)。自动验证并非实际 UI 完整合规证明。私有仓库需授权读取；目标项目记录真实 commit，不以 main 作为不可变依赖。

历史 v1.0.2 的 Markdown、HTML、PDF 可从 Git 提交 `5dbc292` 的归档目录恢复。当前导出使用 scripts/export.py；不手工维护第二份正文。

© 2026 ELT Group

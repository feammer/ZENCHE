# ZENCHE TODO / 待办

> 最近更新：2026-11-28（v2.0.1 发布后整理）
>
> 已移出本清单：v2.0.1 的启动公告、Mirror酱、快速反馈/爱发电入口移除，应用内
> 仓库链接迁移，以及 iOS IPA 补发。记录见 `docs/releases/v2.0.1.md`。

## P0 — macOS 账号与云端 AI 移除

macOS 是五端中唯一仍保留登录墙、账号设置与 AI 修图入口的平台。2.0.1 已移除
公告、Mirror酱与爱发电入口，本项只剩账号/AI 主链路。

- [ ] 删除 `native/macos/Sources/NikonLink/AuthService.swift`
  （Keychain 会话、邮箱验证码、登录/注册/登出与账号 API）。
- [ ] `main.swift`：删除登录墙
  - 删除 `LoginView`；
  - `RootView` 删除 `switch model.auth.state`、`.checking` 启动态与 Splash 条件、
    `.onChange(of: model.auth.state)`、`await model.auth.bootstrap()`；
  - 删除 `applyAuthState(_:)` 与 `updateWindowMinimumSize(for:)` 的账号分支，
    启动后直接进入 `mainWorkspace`；
  - 删除 `AppModel.auth`（`let auth = AuthService()`）及登出时的账号关联清理
    （`logger.info("auth", "正在清理账号关联的设备与传输状态")` 一段）。
- [ ] `main.swift`：移除 AI 修图
  - 删除 `EditorAdjustmentSection.aiTools`、`AiImageMode`、`AiImageService`；
  - 删除编辑器状态与方法：`aiAnalysis`、`aiMode`、`aiService`、`aiToolsPanel`、
    `generateAi()`、`aiResultImage`、`aiMetric`，以及所有
    `selectedSection == .aiTools` 分支和 AI 工具标签/入口；
  - 删除 `ActivationManager`、Keychain 设备码（`ai_device_id` /
    `com.tauber.nikonlink.ai-device-id`）、激活/恢复设备/兑换逻辑；
  - 确认移除后编辑器默认停在“专业显影”，不出现空标签或越界索引。
- [ ] `SettingsSheet.swift`：删除 `auth` 参数、账号卡（当前账号/退出登录）、
  “AI 功能激活”卡（状态、设备 ID、激活码、恢复设备）及 `activation*` 状态。
- [ ] 清理共享词条：`native/ios/NikonLink/{zh-Hans,en,ja}.lproj/Localizable.strings`
  中账号/AI/激活/兑换/设备码词条；检查 macOS 运行时本地化回退是否仍有引用。
- [ ] 删除不再使用的赞助资源并移除工程引用：
  - `native/macos/Resources/wechat-donation.png`
  - `native/windows/NikonLink.Windows.csproj` 中的 `wechat-donation.png` 资源项
  - `native/ios/NikonLink.xcodeproj/project.pbxproj` 中的
    `wechat-donation.png` 文件/资源引用
  - `native/harmony/entry/src/main/resources/base/media/afdian_donation.png`
- [ ] 更新文档：README 三语中“macOS 仍保留账号/AI”的限制说明，以及
  `docs/PROJECT_OUTLINE.md`、`docs/TECHNICAL_APPROACH.md`、`docs/TASK_PROGRESS.md`。
- [ ] 验证：`Build` 工作流的 macOS type-check 通过；有 Nikon/Sony SDK 时运行
  `scripts/build-macos.sh` 产出 DMG；手动回归登录墙消失、编辑器默认页、设置页
  无账号/AI、相机连接与文件库正常。

## P0 — 跨端清理

- [ ] **HarmonyOS 死代码清理**：`Index.ets` 中登录墙方法、`AuthManager` 引入、
  AI 工作台方法、激活/兑换/设备码字段与 `Localization.ets` 词条仍在，仅入口已移除。
- [ ] **五端未使用词条清理**：Windows `Localization.cs`、Android
  `Localization.java`、iOS/macOS 共享 `Localizable.strings`、Harmony
  `string.json` 仍保留已下线功能的文案。
- [ ] **补齐被移除的测试覆盖**：AI/账号/公告/Mirror酱契约测试已删除；相机、监看、
  文件库、编辑器等非 AI 覆盖需补充回归测试（当前 `npm test` 290 通过 / 16 跳过）。

## P1 — 发布与 CI

- [ ] `release.yml` 的资产白名单与 `v2.0.1` 实际资产不一致：白名单仍要求
  HarmonyOS HAP、macOS DMG，且未包含 Windows ZIP；当前 Release 为 Android、
  iOS、Windows Setup、Windows ZIP 4 包。要么补齐 HAP/DMG，要么把门禁改为
  可配置资产清单。
- [ ] HarmonyOS CI 构建（DevEco 命令行工具链）。
- [ ] macOS CI 打包：Nikon/Sony 专有 SDK 需在 runner 中以安全方式提供。
- [ ] iOS 正式签名：`v2.0.1` 发布的是 unsigned IPA；签名凭据可用时用
  `ios-signed.yml` 补发签名包，保持与既有签名身份连续。
- [ ] 官网/自托管更新清单仍停留在 1.5.x 基线，尚未发布 `2.0.1` 清单；若继续运营
  `zenche.top` 更新服务，需要迁移并验证四端响应。

## P2 — 产品与工程

- [ ] 外部 Pages 站点、兑换入口与 AI 代理/账号 API 的下线确认（仓库内
  `website/`、`website-vue/`、`ai-server/` 已删除，外部部署仍在）。
- [ ] 评估是否保留 `server.mjs` 的更新 API（当前保留，不依赖账号）。

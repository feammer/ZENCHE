# ZENCHE TODO / 待办

> 最近更新：2026-11-28（macOS 账号/AI 源码移除完成）
>
> 已移出本清单：v2.0.1 的启动公告、Mirror酱、快速反馈/爱发电入口移除，应用内
> 仓库链接迁移，以及 iOS IPA 补发。记录见 `docs/releases/v2.0.1.md`。

## 已完成 — macOS 账号与云端 AI 移除（源码，未发布）

2026-11-28 已完成，验证：`Build` run `46112759889` 的 iOS、Android、macOS
type-check 三个任务全部成功；`npm test` 291 通过 / 0 失败 / 16 跳过。

- [x] 删除 `native/macos/Sources/NikonLink/AuthService.swift`。
- [x] `main.swift`：删除 `LoginView`、登录墙路由、`AuthService` 会话/启动校验、
  账号清理与窗口最小尺寸账号分支；启动直接进入 `mainWorkspace`，窗口最小
  1040×700。
- [x] `main.swift`：删除 `EditorAdjustmentSection.aiTools`、`AiImageMode`、
  `AiImageService`、`ActivationManager`、`AiRebindService`、`EditorAIAnalysis`
  及编辑器 AI 状态、面板、工具条、批量应用、云端生成与保存方法；编辑器默认
  “专业显影”，二级类别不再出现 AI。
- [x] `SettingsSheet.swift`：删除账号卡、“AI 功能激活”卡、激活/恢复设备状态与
  方法。
- [x] 删除 `native/macos/Resources/wechat-donation.png`，并移除
  `scripts/build-macos.sh` 的拷贝步骤及 iOS `project.pbxproj` 的跨平台资源引用。
- [x] 更新 README 三语、`PROJECT_OUTLINE.md`、`TECHNICAL_APPROACH.md`、
  `TASK_PROGRESS.md`。
- [ ] **macOS DMG 打包仍未完成**：本机与 CI 均缺 Nikon/Sony 专有 SDK 运行库；
  `Build` 的 macOS 任务只做无专有运行库的 type-check。需在具备 SDK 的 macOS
  主机运行 `scripts/build-macos.sh`，并保持既有 ad-hoc/签名边界。
- [ ] 账号/AI 移除尚未进入新的版本号与 Release；当前 2.0.1 线上 macOS 包仍是
  旧行为。

## P0 — 跨端清理

- [ ] **HarmonyOS 死代码清理**：`Index.ets` 中登录墙方法、`AuthManager` 引入、
  AI 工作台方法、激活/兑换/设备码字段与 `Localization.ets` 词条仍在，仅入口已移除。
- [ ] **五端未使用词条清理**：Windows `Localization.cs`、Android
  `Localization.java`、iOS/macOS 共享 `Localizable.strings`、Harmony
  `string.json` 仍保留已下线功能的文案。
- [ ] **补齐被移除的测试覆盖**：AI/账号/公告/Mirror酱契约测试已删除；相机、监看、
  文件库、编辑器等非 AI 覆盖需补充回归测试（当前 `npm test` 291 通过 / 16 跳过）。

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

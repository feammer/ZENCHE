import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = async (path) => readFile(new URL(path, root), "utf8");

test("macOS source has no account login wall or cloud AI editor", async () => {
  await assert.rejects(
    access(new URL("native/macos/Sources/NikonLink/AuthService.swift", root)),
    "AuthService.swift must be removed from the macOS target",
  );
  const [main, settings, pbxproj] = await Promise.all([
    read("native/macos/Sources/NikonLink/main.swift"),
    read("native/macos/Sources/NikonLink/SettingsSheet.swift"),
    read("native/ios/NikonLink.xcodeproj/project.pbxproj"),
  ]);
  for (const token of [
    "AuthService",
    "LoginView",
    "aiTools",
    "AI 工具",
    "AiImageService",
    "ActivationManager",
    "AiRebindService",
  ]) {
    assert.ok(!main.includes(token), `main.swift still contains ${token}`);
  }
  assert.match(main, /private var currentWorkspace: some View/);
  assert.match(main, /private func configureMainWindow\(\)/);
  assert.ok(!settings.includes("auth: AuthService"));
  assert.ok(!settings.includes("AI 功能激活"));
  assert.ok(!pbxproj.includes("wechat-donation.png"));
});

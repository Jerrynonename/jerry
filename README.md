# jerry — iOS 应用开源合集

两个完全离线、无第三方依赖的 iPhone 小应用，附完整源码、已编译的未签名 IPA 和自动编译流水线。

| 应用 | 目录 | 玩法 | 安装包（ipa/） | Bundle ID |
|---|---|---|---|---|
| 换装小小游戏 DressUp | `DressUp/` | 分类换装、上传照片穿搭、拖动缩放、合影存系统相册、自动存档 | `换装小小游戏.ipa` | com.dressup.game |
| 震感实验室 HapticLab | `HapticLab/` | 12 种马达玩法、节奏工坊、触感画板、摩斯电码、AHAP 导入导出 | `震感实验室.ipa` | com.hapticlab.app |

- 系统要求：iOS 17.0+，iPhone（arm64）。震动玩法需 iPhone 8 及以上（Taptic Engine / Core Haptics）。
- 换装游戏是单文件网页 + WKWebView 壳，零联网；震感实验室是纯 SwiftUI。
- 详细功能与签名步骤见各目录内 README：[DressUp/README.md](DressUp/README.md)、[HapticLab/README.md](HapticLab/README.md)。

## 安装（Windows，无 Mac）

`ipa/` 里的包由 GitHub Actions 的 macOS runner 用 Xcode 编译（Release、arm64、未签名），主可执行文件为真正的 Mach-O 二进制：

1. 用 Sideloadly / AltStore / 爱思助手等工具导入 IPA，用你的 Apple ID 签名。
2. 安装到 iPhone。免费账号签名 7 天有效，到期重签；付费开发者账号 1 年。
3. 首次启动若提示"未受信任的开发者"：设置 → 通用 → VPN 与设备管理 → 信任对应证书。

## 自动编译

推送到 main（或手动触发）后，`.github/workflows/` 里的两条流水线会各自在 macos-15 runner 上用 XcodeGen + xcodebuild 编译，并把未签名 IPA 发布到 Releases（tag：`dressup-build-编号` / `hapticlab-build-编号`）。改完代码推送，到 Releases 下载新包签名即可。

## 本地构建（有 Mac）

```bash
brew install xcodegen
cd DressUp && xcodegen generate    # 或 cd HapticLab
```

用 Xcode 打开生成的工程，Signing 选你的 Team，连 iPhone 直接 Run。

## 开源许可

MIT License，见 [LICENSE](LICENSE)。欢迎自由使用、修改和分发。

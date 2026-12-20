# 震感实验室（HapticLab）— 签名与安装说明

一个 iOS 马达（Taptic Engine）自定义玩法应用，SwiftUI 编写，无任何第三方依赖。

## 功能一览

- **玩法**：12 种内置振动玩法（心跳、紧张心跳、敲门、雨滴、引擎轰鸣、猫咪呼噜、马蹄奔腾、打字机、地震、气泡上浮、蜂鸣警报、摩斯 SOS），可循环播放，可一键存为自己的玩法。
- **节奏工坊**：调 BPM（40–240）、每拍细分数（1–4）、重拍/细分强度、摇摆感、衰减、锐度、循环小节数，实时生成节拍振动。
- **触感画板**：在画布上画一条强度曲线（横轴时间、纵轴强度），马达按曲线连续振动；画的时候还有实时指尖反馈。
- **摩斯电码**：输入字母/数字，转成摩斯长短振动发送，点长可调、可循环。
- **我的玩法**：保存/播放/删除自定义玩法；导出标准 AHAP 文件（可分享到其他设备或 App）；导入外部 .ahap / JSON 振动文件。

## 设备与系统要求

- iPhone 8 及以上（Taptic Engine 支持 Core Haptics 的机型）；iPad 与模拟器不支持自定义振动，App 内会显示提示。
- iOS 17.0 及以上。
- 无需任何特殊权限，普通个人开发者账号（含免费 Apple ID）即可签名。

## 关于本 IPA

本包由 GitHub Actions 的 macOS 云端 runner 用 Xcode 编译（arm64、Release、未签名），
`Payload/HapticLab.app/HapticLab` 是真正的 Mach-O 可执行二进制，可直接导入签名工具签名安装。

Bundle ID：`com.hapticlab.app`（签名工具一般会自动替换为你账号下的标识）。

## 签名与安装（Windows，无 Mac）

1. 把本 IPA 导入你的签名工具（Sideloadly / AltStore / 爱思助手等），用 Apple ID 签名。
2. 安装到 iPhone。免费账号签名有效期 7 天，到期重签；付费开发者账号 1 年。
3. 安装后若提示"未受信任的开发者"：设置 → 通用 → VPN 与设备管理 → 信任对应证书。

## 路线 A：有 Mac（可选，二次开发用）

1. 克隆仓库 Jerrynonename/jerry，进入 `HapticLab/` 用 XcodeGen 生成工程（`brew install xcodegen && xcodegen generate`），或新建 SwiftUI 项目后把全部 .swift 拖入。
2. Target → General：Minimum Deployments 设 iOS 17.0；Signing 选你的 Team。
3. 连 iPhone 直接 Run；要 IPA 就 Product → Archive → Distribute App → Development/Ad Hoc 导出。

## 源码与重新编译

完整源码在本仓库 `Jerrynonename/jerry` 的 `HapticLab/` 目录。改动该目录后 push 到 main 会自动触发云端编译，并在 Releases 发布新的未签名 IPA（tag 为 hapticlab-build-编号）。改完代码推送后，到 Releases 下载新包签名即可。

旧版"未编译源码占位包"已废弃——那是此前签名工具报"主可执行文件不可用"的原因；现在交付的 IPA 为编译成品。
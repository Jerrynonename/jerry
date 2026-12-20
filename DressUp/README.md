# 换装小小游戏（iOS 版）— 签名与安装说明

与安卓版同一份游戏代码（单文件网页、零依赖、完全离线），iOS 版用 WKWebView 壳包装，
并把「保存照片」桥接到系统相册。

## 玩法（与安卓版一致）

- 底部衣柜按分类切换：角色 / 发型 / 上装 / 下装 / 连衣裙 / 鞋子 / 配饰，点一下穿上，再点一下脱下。
- 每个分类「＋ 上传照片」：从相册选图，自动穿上；照片压缩后只存本机，不上传任何服务器。
- 画布上单指拖动、双指捏合缩放、点按选中；选中后可「复位 / 脱下」。
- 「保存照片」导出当前搭配 PNG 到系统相册（首次会请求相册写入权限）。
- 搭配与上传照片自动存档，下次打开还在。

## 设备与系统要求

- iOS 17.0 及以上，iPhone（arm64）。
- 无需联网；仅保存合影时请求「添加照片到相册」权限。

## 关于本 IPA

由 GitHub Actions 的 macOS 云端 runner 用 Xcode 编译（arm64、Release、未签名），
`Payload/DressUp.app/DressUp` 是真正的 Mach-O 可执行二进制，可直接导入签名工具。

Bundle ID：`com.dressup.game`（签名工具一般会自动替换为你账号下的标识）。

## 签名与安装（Windows，无 Mac）

1. 把 IPA 导入签名工具（Sideloadly / AltStore / 爱思助手等），用 Apple ID 签名。
2. 安装到 iPhone。免费账号签名有效期 7 天，到期重签；付费开发者账号 1 年。
3. 安装后若提示"未受信任的开发者"：设置 → 通用 → VPN 与设备管理 → 信任对应证书。

## 源码与重新编译

源码在本仓库 `Jerrynonename/jerry` 的 `DressUp/` 目录：`game.html` 是游戏本体（与安卓/网页版同源），
`DressUpApp.swift` 是 iOS 壳。改动该目录后 push 到 main 自动云端编译，并在 Releases 发布未签名 IPA（tag 为 dressup-build-编号）。
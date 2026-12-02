# 炒币工作台 · iOS 独立版（自签方案）

一个套壳 App：界面是内置的单文件网页（`App/web/index.html`），行情直连 OKX 公开接口，
持仓参数保存在手机本机。工程不需要你有 Mac——用 GitHub 的云端 macOS 机器编译出未签名 IPA，你再自签安装。

> ⚠️ 先说清：这个独立版是手机**直连 OKX** 拉行情，在中国境内网络下需要挂 VPN 才能刷新数据。
> Muse 里的那个工作台走的是服务器中转，不用 VPN，两者数据互不相通，各改各的。

## 一、云端打包（出 IPA）

1. 打开 github.com，注册/登录后点右上角 **+ → New repository**，建一个仓库（比如叫 `chaobi`），选 Private 即可。
2. 把本压缩包解压后的**全部文件**上传到仓库：
   - 网页端：仓库页点 **uploading an existing file**，把所有文件拖进去（注意 `.github` 文件夹别漏，它是自动打包的配置）；
   - 或者用 git 命令行 push 上去。
3. 进仓库的 **Actions** 页：push 到 main 分支会自动开始打包（也可以手动点 **Build unsigned IPA → Run workflow**）。
   等约 3–6 分钟，任务变绿勾即成功。
4. 点开那次任务，拉到最下面 **Artifacts**，下载 `ChaoBi-unsigned-ipa`，解压得到 **ChaoBi-unsigned.ipa**。

## 二、自签安装（任选其一）

- **Sideloadly**（Windows/Mac 都能用）：电脑装 Sideloadly → 数据线连 iPhone → 把 IPA 拖进去 → 填你的 Apple ID → Start。装完在 iPhone「设置 → 通用 → VPN与设备管理」里信任你的开发者证书。
- **AltStore**：按 AltStore 官网流程装好后，在 AltStore 里打开这个 IPA 安装。

注意：免费 Apple ID 签名的 App **7 天到期**，到期前用同样方法重签一次即可（数据在本机，不会丢）。付费开发者账号签的是 1 年。

## 三、使用说明

- 打开就是工作台：页头行情、盈利卡（带浮盈走势和小K线）、我的资产（USDT⇄CNY 按实时汇率）、持仓卡、专家建议（可展开操作方案）、大K线、USDT 资产卡，全部实时刷新（价格 3 秒、K线 10 秒）。
- **改持仓数字**：右上角「编辑」，填你在 OKX 的开仓均价 / 持仓数量(ETH) / 保证金 / 强平价 / 已实现收益 / 钱包余额，保存后所有盈亏、权益、安全度自动重算，存在手机本机。
- 预置的持仓是 2026-12-03 的仓位：开仓 1,625.07、1.582 ETH、保证金 131.65、强平 1,467.3、已实现 −2.24、余额 260.02。你平仓或加仓后记得在「编辑」里同步。
- 专家建议是本地规则引擎：用 15 分钟 K 线算阻力/支撑、趋势、RSI 和量能，给止盈/防守参考位，与 Muse 版口径接近但不完全相同，仅供参考。

## 四、文件结构

```
project.yml                     XcodeGen 工程定义（云端生成 .xcodeproj）
App/ChaoBiApp.swift             App 入口
App/WebView.swift               WKWebView 套壳，加载内置网页
App/Info.plist                  （由 project.yml 自动生成，无需管）
App/Assets.xcassets/            App 图标（1024×1024）
App/web/index.html              工作台本体（单文件，改界面只改它）
.github/workflows/build-ipa.yml 云端打包流水线
```

想自己改界面：只动 `App/web/index.html`，push 后 Actions 会重新打包出新 IPA。

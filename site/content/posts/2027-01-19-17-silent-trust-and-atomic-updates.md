---
slug: 17
hidden: true
date: 2027-01-19
kind: article
category: engineering
reading_min: 5
title_zh: "升级完 CLI 不用反复点“允许”：签名静默续信、零 TOCTOU 写入禁闭与原子换包"
title_en: "No More Repeated “Allow” Popups After CLI Upgrades: Silent Trust Renewal, Zero-TOCTOU Writes, and Atomic App Swaps"
summary_zh: "拆解《如 AI 所书》底座里 4 个既死硬又不打扰用户的安全工程细节：Apple 代码签名校验与同源 CLI 升级静默自动续信、钉死内核 AT_FDCWD 的零 TOCTOU 子进程写入禁闭器、社区插件双层沙箱与 Ed25519 单调吊销链，以及 macOS renamex_np(RENAME_SWAP) 原子换包自动回滚。"
summary_en: "A look inside four invisible-until-needed security mechanisms in As AI Has Written: Apple codesign verification with silent trust renewal across same-origin CLI upgrades, a zero-TOCTOU child-process file writer pinned to AT_FDCWD, dual-layer community plugin sandboxing with monotonic Ed25519 revocations, and atomic macOS app swaps via renamex_np(RENAME_SWAP)."
---

安全机制最让人头疼的，往往不是它拦不住坏人，而是它天天拦着好人干活。

常在终端写代码的开发者多半有过这种憋屈体验：刚顺手跑完一轮 `brew upgrade`，把本地 AI CLI 升了个小版本，目录从 `1.2.3` 变成 `1.2.4`，桌面工作台立马蹦出红框要你重新点「允许运行」；更让人提心吊胆的是桌面端自动更新，下完包往应用目录覆盖到一半突然崩掉，原地留下一具半新不旧、彻底打不开的 `.app`。

我们 6 个人天天用[《如 AI 所书》](/as-ai-has-written/)干活，自己最受不了这两种折腾。于是我们在底座引擎的四个关键环节里，藏了一套**平时几乎隐身、出事一脚刹死**的安全细节。

## 一、升级完 CLI 不用再点「允许」：代码签名 + 5 条件静默续信 {#silent-trust-renewal}

在《如 AI 所书》里接管本地 AI 引擎（也可在独立小窗[「命途」](/path-of-ai/)里单管），首次签核一个可执行文件时，`harness-trust.ts` 与 `harness-signature.ts` 查得非常严：必须算完二进制 **SHA-256**，并在 macOS 上通过系统 `codesign -dv` 与 `codesign --verify --strict -R="anchor apple generic"` 验证完整的苹果信任链；明确拒收 `adhoc` 自签名、缺 `TeamIdentifier`、以及位于 `HIKOO_HOME`、`/tmp`、`/var/tmp`、`~/Downloads`、`~/Desktop`、`~/.Trash` 等不可信目录的程序，甚至在哈希和验签前后双核 `stat` 元数据（`dev:ino:size:mtimeNs:ctimeNs`）防检查中途偷梁换柱。

首次签核通过后，以后用 Homebrew、nvm 升级换了版本目录，或原地升了补丁版本，只要后台同时核对通过 **5 条硬条件**，就会直接**静默续信**并自动迁移路径，零弹窗打扰：

1. 走的是经过验证的**官方适配器**；
2. 来自**同源安装路径**（同一版本化根目录，或同一包管理器来源标签）；
3. SemVer 版本**同级或更高**（严格杜绝静默降级到旧漏洞版本）；
4. Apple 签名身份（`platform`、`scheme`、`teamIdentifier`、`identifier`）与上次签核记录**一字不差**；
5. 在注册互斥锁内重新复核目录安全与实时 **SHA-256** 无误。

当然，该硬的地方绝不妥协：没有 Apple 代码签名的二进制（含 Linux / Windows）、换了签发团队或版本倒退，静默续信会立刻失效，老老实实停下来请你人工审查确认。

## 二、零 TOCTOU 子进程写入禁闭器：连回滚都不按路径名删文件 {#zero-toctou-write-confinement}

从「AI市集」往本地缓存落盘远端数据时，最隐蔽的坑叫 **TOCTOU（检查时与使用时时间差）**——前脚刚查完路径在安全目录内，后脚父目录被并发换成符号链接，数据就被写去了别处。

我们在 `fs-confinement.ts` 里写了短命子进程写入禁闭器：先从家目录逐段用 `O_RDONLY | O_DIRECTORY | O_NOFOLLOW` 锚定目标目录的 `(dev, ino)`；真正落盘时拉起隔离写入子进程，把内核 `AT_FDCWD` 钉固在这个已验证目录上，确认属主 UID 与非组/全局可写位后，以 `O_WRONLY | O_CREAT | O_EXCL | O_NOFOLLOW`（`0600`）创建临时文件并**全程保持文件描述符 `fh` 打开**。

POSIX 平台非覆盖提交不走盲目覆盖重命名，而是调用 `link(tmpName, fileName)` 零覆盖提交，并核对内核 `fh.stat().nlink === 2n` 与 exact `(dev, ino)` 证明最终路径指向的就是这个打开的 inode，最后再拆临时名；哪怕中途失败或会话失效回滚，**整条回滚路径绝不按路径名调 `unlink`**，只对着手里的可写描述符执行 `fh.truncate(0)` 并二次确认归零字节，彻底杜绝删错别处文件。

## 三、社区插件双层沙箱 + 防 SSRF 代理 + Ed25519 单调吊销链 {#community-plugin-hardening}

开放市场里的社区适配器与渠道插件怎么防投毒？底座在 `community-sandbox.ts`、`community-egress.ts` 和 `community-revocations.ts` 备齐三道硬锁：

- **双层沙箱（macOS arm64）**：外层 macOS **Seatbelt**（`deny default`、`deny network*`、`deny process-fork`，封死 `~/.ssh`、`~/.aws` 与 CLI 写入）叠加内层 Node **`--permission`** 文件读写白名单，启动前先跑实测探针。诚实交代边界：该双层可执行隔离目前仅在 **macOS arm64** 上通过自检，其他平台检测到不满足条件时会直接拒绝运行未隔离的社区可执行插件。
- **防 SSRF 出站代理**：社区 Worker 无直连网，所有请求经宿主代理转发，限定 **HTTPS 443 端口** + 清单白名单域名，拒收 IP 字面量与 `.local`/`.internal`，先解析 DNS 并按网段表拦死全部私网和保留网段（贴心兼容本机 TUN 代理常见的 `198.18/15` 虚拟段），再连已验证公网 IP 同时校验原域名 TLS 证书。
- **Ed25519 单调吊销链**：吊销快照附带独立 Ed25519 签名与严格单调递增的 `catalog_revision`（防旧快照重放回滚与同版本篡改），一旦命中 `critical` 吊销项，客户端秒级锁死禁用。

## 四、三重校验自动更新 & macOS `renamex_np(RENAME_SWAP)` 原子换包 {#verified-atomic-updates}

最后说说桌面端自己升级时，怎么做到绝对不会把自己更坏（`update-service.ts`）：纯 HTTPS 下载（限 5 跳重定向、跨域剥敏感头）→ 核对 **SHA-256** → 独立公钥验 **Ed25519** 发布签名 → 调系统原生验签（macOS `spctl`/`codesign`，Windows Authenticode）；macOS 还会读取当前运行进程自己的 designated codesign requirement，反手验新版 `.app` 的身份与 `Info.plist` 版本号完全一致。

换包这一下尤其干脆：只读挂载 `.dmg`，`ditto` 到安装目录旁的隐藏暂存目录（`.hikoo-update-<pid>-xxxxxx`）后，直接调用 macOS 原子原语 **`renamex_np(current, staged, RENAME_SWAP)`**（标志位 `2`），在一次文件系统操作里原地对调新旧 `.app`。若紧接着拉起新版失败，立刻再调一次 `renamex_np` 原地换回旧版；即便连回滚也异常，旧版备份仍完整留在安装目录旁绝不误删。如实交代边界：原地原子换包仅在 macOS `.dmg` 且目录可写时生效，无写权限或 Windows / Linux 平台在跑完哈希与签名校验后，会稳妥交由系统安装器完成安装。

这些底层脏活在前台连个按钮都看不到，却正是让《如 AI 所书》既死硬靠谱、又平时绝不打扰你的底气。

<!-- lang:en -->

The most maddening thing about security mechanisms usually isn't that they fail to stop attackers—it's that they constantly stop honest developers from getting work done.

If you live in a terminal, you know both kinds of pain by heart. You run `brew upgrade`, a local AI CLI bumps from `1.2.3` to `1.2.4` in a new versioned directory, and your desktop workbench immediately flashes a red box demanding you click "Allow" all over again. Even worse is the dread of a desktop auto-updater crashing halfway through overwriting your Applications folder, leaving behind a half-upgraded, unbootable `.app` corpse.

The six of us work inside [As AI Has Written](/as-ai-has-written/) all day long, and neither annoyance stood a chance. So we buried four security mechanisms inside the core engine that stay **practically invisible during normal work, yet slam the brakes the instant anything smells wrong**.

## 1. Stop Clicking “Allow” After Every CLI Upgrade: Code Signing + 5-Condition Silent Renewal {#silent-trust-renewal}

When As AI Has Written (or standalone [Path of AI](/path-of-ai/)) adopts a local AI CLI binary for the first time, `harness-trust.ts` and `harness-signature.ts` are deliberately strict. They hash the binary with **SHA-256** and, on macOS, verify the full Apple trust chain via `codesign -dv` and `codesign --verify --strict -R="anchor apple generic"`. Ad-hoc signatures, missing `TeamIdentifier`s, and binaries living in untrusted locations like `HIKOO_HOME`, `/tmp`, `/var/tmp`, `~/Downloads`, `~/Desktop`, or `~/.Trash` are rejected outright. We even snapshot `stat` metadata (`dev:ino:size:mtimeNs:ctimeNs`) before and after hashing and signature verification so nothing can swap the binary mid-check.

Once you've approved that binary, however, future upgrades via Homebrew or nvm—whether in-place or into a new versioned folder—**renew trust silently and migrate the path with zero popups**, provided all **5 hard conditions** hold simultaneously:

1. It runs through a verified **official adapter**;
2. It comes from the **same installation origin** (same versioned root directory or same package-manager source tag);
3. Its SemVer is **equal or higher** (strictly blocking silent downgrades to older vulnerable builds);
4. Its Apple signing identity (`platform`, `scheme`, `teamIdentifier`, `identifier`) matches the previously approved record **character for character**;
5. Directory safety and live **SHA-256** are re-verified inside the registration mutex lock.

Where strictness matters, there are zero shortcuts: unsigned binaries (including on Linux and Windows), a changed signing team, or a version rollback immediately invalidate silent renewal and pause for your explicit manual review.

## 2. Zero-TOCTOU Child-Process Write Confinement: Even Rollbacks Never Unlink by Path {#zero-toctou-write-confinement}

When writing remote data from the AI Marketplace into local caches, one of the sneakiest classes of bugs is **TOCTOU (time-of-check to time-of-use)**—you verify that a target path sits inside a safe directory, and microseconds later a concurrent process swaps a parent directory for a symlink, redirecting your write somewhere dangerous.

In `fs-confinement.ts`, we built a short-lived child-process write confiner. First, the host walks segment by segment from the home directory using `O_RDONLY | O_DIRECTORY | O_NOFOLLOW` to anchor the target directory's `(dev, ino)`. To write, it spawns an isolated helper process whose kernel `AT_FDCWD` is pinned directly to that verified directory, confirms owner UID and non-group/world-writable bits, creates the staging file with `O_WRONLY | O_CREAT | O_EXCL | O_NOFOLLOW` (`0600`), and **keeps the file descriptor `fh` open throughout**.

For non-overwrite commits on POSIX, instead of blindly calling `rename`, we commit via `link(tmpName, fileName)` and check `fh.stat().nlink === 2n` alongside the exact `(dev, ino)` to prove the final path points to our exact open inode before removing the temp name. Even if the write fails or a session invalidates and rolls back, **the rollback path never calls `unlink` by pathname**—it operates strictly on the open writable descriptor via `fh.truncate(0)` and re-checks zero bytes, making it impossible to accidentally delete the wrong file.

## 3. Dual-Layer Community Plugin Sandboxes, Anti-SSRF Egress Proxy, and Monotonic Ed25519 Revocations {#community-plugin-hardening}

How do you prevent a poisoned community adapter or channel plugin from wrecking a user's machine? The core wires three hard locks across `community-sandbox.ts`, `community-egress.ts`, and `community-revocations.ts`:

- **Dual-layer sandbox (macOS arm64)**: An outer macOS **Seatbelt** profile (`deny default`, `deny network*`, `deny process-fork`, locking out `~/.ssh`, `~/.aws`, and CLI writes) stacked with Node's inner **`--permission`** filesystem allowlist, verified by an active self-probe before startup. Being upfront about current boundaries: this dual-layer executable sandbox currently passes self-check only on **macOS arm64**; on other platforms, Hikoo refuses to execute unsandboxed community executable plugins rather than running them bare.
- **Anti-SSRF egress proxy**: Community workers get no direct network access. Every outbound call flows through a host proxy locked to **HTTPS port 443** and manifest-allowlisted domains, rejecting IP literals plus `.local`/`.internal`. The host resolves DNS first, blocks every private and reserved CIDR range (while thoughtfully keeping compatibility with the `198.18/15` virtual range common in local TUN proxies), and then connects directly to the verified public IP while validating TLS against the original hostname.
- **Monotonic Ed25519 revocation chain**: Revocation snapshots carry an independent Ed25519 signature and a strictly monotonic `catalog_revision` (stopping rollback replay attacks and same-revision tampering). The moment an item hits a `critical` revocation entry, the client locks it down within seconds.

## 4. Triple-Verified Auto-Updates & Atomic macOS `renamex_np(RENAME_SWAP)` App Swaps {#verified-atomic-updates}

Finally, how does the desktop app update itself without ever bricking itself (`update-service.ts`)? Pure HTTPS download (capped at 5 redirects, stripping sensitive headers across origins) → **SHA-256** verification → independent public-key **Ed25519** release signature check → OS-native code-signature verification (`spctl`/`codesign` on macOS, Authenticode on Windows). On macOS, the updater also reads the running app's own designated codesign requirement and verifies that the incoming `.app` satisfies that exact identity and `Info.plist` version.

The swap itself is refreshingly clean: mount the `.dmg` read-only, `ditto` the new bundle into a hidden sibling staging folder (`.hikoo-update-<pid>-xxxxxx`) right next to the installed app, and invoke the macOS atomic primitive **`renamex_np(current, staged, RENAME_SWAP)`** (flag `2`) to swap the old and new `.app` bundles in a single filesystem operation. If launching the new version immediately fails, one more `renamex_np` call swaps the old bundle straight back into place—and even if rollback itself hits an error, the old backup stays intact beside the install directory and is never deleted. Keeping boundaries transparent: in-place atomic swaps apply to writable macOS `.dmg` installs; non-writable macOS directories, Windows, and Linux complete the same hash and signature checks and then hand installation safely off to the native OS installer.

None of this plumbing even has a button in the UI—and that's the point. It's what lets As AI Has Written stay rock-solid underneath without getting in your face while you work.

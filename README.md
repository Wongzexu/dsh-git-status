<div align="center">

# @wongzexu/dsh-git-status

[![Awesome DSH Plugin](https://awesome-dsh-plugin.com/badge.svg)](https://awesome-dsh-plugin.com) [![npm](https://img.shields.io/npm/v/@wongzexu/dsh-git-status?color=cb3837&label=npm)](https://www.npmjs.com/package/@wongzexu/dsh-git-status) [![dshfind](https://dshfind.com/api/badge/Wongzexu/dsh-git-status?lang=zh)](https://dshfind.com/zh/plugins/Wongzexu/dsh-git-status)

[**English**](README_EN.md) · **简体中文**

独立 Git 状态（Git Graph）插件：DSH Web 右缘 **Git 状态浮窗**，或停靠到 **DSH 右侧栏 tab** —— commit DAG 泳道图 + 未提交改动/stash + 行内详情 diff + 分支操作。呈现位置可在 **设置 → 风格设置 → 默认位置（浮窗/侧边栏）** 切换，桌面端默认侧边栏。

🔖 **v2.1.1** · 🧩 纯前端自渲染 DOM（零 React UI、零构建链；侧边栏 tab 仅借宿主 React 作挂载壳）· 🛠 Node half 只读/写路由 · 📜 MIT · 📦 npm `@wongzexu/dsh-git-status`

</div>

## 功能

- **双呈现位置**：**浮窗**（贴右缘、可拖拽、位置自动记忆）或 **右侧栏 tab**（与 Files / Terminal 同级；桌面端默认）；设置 → 风格设置 → **默认位置** 切换，立即生效、持久化；侧边栏模式下从右侧栏 guide 的「Git 状态」卡片打开，tab 关闭由 tab strip 管理，切语言即时跟随，后台会话自动暂停轮询/SSE；
- **浮窗交互**：面板可**拖拽**、位置**自动记忆**；右上角悬浮开关按钮（与面板角重合、拖拽跟随、关闭后原位悬浮重开）；
  首次使用引导提示气泡（仅一次，localStorage 记录）
- **commit DAG 泳道图**：第一父链成线、列分配贪心最左、泳道复用、合并提交连线；
  网格制 SVG 渲染（shadow + 彩色双 path、折角过渡、HEAD 加粗圆点）
- **行内 refs 徽标**：H（红，游离 HEAD）/ 分支（金）/ 远程（蓝）/ 标签（绿）；当前 checkout 分支 pill 亮金高亮
  （背景加浓 + 金色内描边 + 加粗，悬停提示「当前分支」）；
  同名本地/远程分支合并为一个 pill：`⎇ main [gitee]`；同一分支有 ≥2 个远程时
  折叠为计数子标签 `⎇ main [2]`（悬停 pill 任意处即显示完整远程引用列表，右键先选远程再操作）；
  远程 HEAD 符号引用（`gitee/HEAD`）默认过滤
- **未提交改动虚拟行**：工作区有改动时图顶部插入虚拟行（空心圆 + 灰色虚线连 HEAD），
  分类显示未暂存/已暂存处数；点击展开按「更改 / 暂存的更改」分组的详情
  （VS Code 语义：部分暂存文件两组各出现一次，未跟踪文件带徽标）
- **暂存与提交**：右键未提交改动虚拟行可「暂存全部改动」（`git add -A`）、
  「贮藏未提交改动」、「放弃全部未提交」（`git reset --hard HEAD` + `git clean -fd`，
  含未跟踪文件，保留被忽略文件；红色确认框二次确认，不可恢复）、
  提交已暂存内容或修订上一条提交；普通提交只包含已暂存内容，
  多行提交信息使用 `Ctrl+Enter`（macOS `Cmd+Enter`）提交
- **stash 显示**：`git reflog refs/stash` 插入图中（双层圆 + `stash@{n}` 徽标），
  展开详情（base 显式两树 diff + untracked 第三父快照追加）
- **行内展开详情**：点击 commit 行 → 展开提交信息 + 变更文件（+/- 行数）+ 逐文件 diff
  （256KB 截断）；详情盒高度自适应内容（≤340px 上限），点开 patch 不引起图跳动
- **分支操作**：
  - 右键本地分支徽标：切换到 x / 合并 x 到当前分支… / 重命名 x… / 删除 x… / 强制删除 x…（未合并二次确认）
  - 「合并 x 到当前分支…」弹二级确认框，合并方式三选一：
    **合并提交（默认）**（可快进则快进，分叉时生成合并提交）/ **NoFF（禁用快进）**
    （`--no-ff` 始终生成合并提交）/ **Squash 合并**（压平为一个提交，无合并提交）；
    Squash 提供提交信息输入 +「使用固定文案」勾选（默认勾选，取消后必填），
    合并产生冲突后由合并条接管（squash 无 `MERGE_HEAD`，中止走 `reset --hard`、继续走 `commit` 收尾）
  - 右键远程分支徽标：「创建本地分支 x 并检出」/「删除远程分支 x…」（远程已删时自动降级清理本地跟踪引用）；
    本地已有同名分支时弹三选：检出已有分支并快进到远程最新 / 其他名称从远程创建（自动建上游跟踪）/ 取消
    （对齐上游 checkoutBranchAction；快进为 `git merge --ff-only`，分叉/领先时拒绝且分支不动）；
折叠计数徽标右键先选远程、再出该远程的操作菜单；
     右键 tag 徽标：「在 x 创建分支…」/「推送 tag…」（每远程一项，跳确认框）/
     「删除 tag…」（仅本地 / 全部远程一次删净 / 逐远程定向；
     远程无该 tag 视为已删，部分失败不阻断本地删除并给明细）；
     右键 commit 行「创建 tag…」（轻量/附注 + 多远程推送）/
     「在 x 新建分支并检出…」（以该提交为起点）
  - **历史操作**（`/git/history` 路由，镜像上游 dataSource 的 rebase/reset/cherry-pick/revert/pull）：
    - 右键 commit 行（目标以短 hash 显示）：**Cherry-pick…**（合并提交需选主父提交，可勾
      `-x` 记录来源 / `-n` 仅应用到暂存区）、**Revert…**（合并提交默认主父 1）、
      **Rebase current branch on this Commit…**、**Reset current branch to this Commit…**
      （Soft / Mixed / Hard 三选，Hard 为红色确认钮）
    - 右键本地分支「**Rebase current branch on {branch}…**」（非当前分支时）；
      rebase 仅**非交互** + 红色危险确认（重写历史）
    - 右键远程分支「**Pull & merge {branch} into current branch…**」（并入远程分支菜单、紧邻
      「创建本地分支并检出」；`--no-rebase` 强制合并语义，模式三选默认/NoFF/Squash，
      冲突走现有合并分类由合并条接管）
    - **Reset 祖先守卫**：目标不在当前分支历史（非祖先）→ 服务端拒绝 `reset-not-ancestor`，
      客户端弹红色确认框后带 `force` 重发（同切换守卫旁路模式）；分支独有提交仅可从 reflog 找回
    - 冲突分类：`rebase-conflicts` / `cherry-pick-conflicts` / `revert-conflicts`（本期只做失败
      分类提示，头部徽标显示进行中；abort/continue 放下期与合并条统一）
  - 头部「＋ 新分支」对话框：客户端即时校验 + 服务端 `check-ref-format` 权威校验双保险
  - 切换守卫：未解决冲突 / 进行中操作（MERGE_HEAD 等标记）/ 目标分支在其他 worktree 检出 → 稳定错误码；
    存在**已跟踪**未提交改动时弹「仍然切换」确认框（确认后带 `force` 旁路；仅未跟踪文件不拦）
  - 合并冲突后：头部徽标 + 合并条提供「中止合并 / 继续合并」（解决冲突后 `git add` 再继续）；
    squash 合并冲突同样由合并条接管（徽标显示「Squash 合并进行中」）
- **从远程拉取**：头部「⇣」按钮（仓库有 remote 才显示），一键 `git fetch --all`
  （镜像上游工具栏 Fetch from Remote(s) 形态：无对话框、prune 默认关），
  无论成败图都即时刷新（多远程可能部分成功）；失败分类提示
  （网络/认证错误、远程不存在、远程仓库不存在或不可达）
- **推送分支**：右键本地分支「推送到远程…」（镜像上游 Push Branch 对话框）——
  remote 单选（默认 origin/首个）+ Set Upstream + Push Mode 三选一
  （normal / force-with-lease / force）；失败保留对话框可改模式重试
- **stash 操作**：右键 stash 徽标「应用 / 弹出 / 从 stash 创建分支并检出 / 删除（确认框）」；
  右键未提交改动虚拟行「贮藏未提交改动」（说明 + 包含未跟踪文件）；
  应用冲突（合并冲突 / 本地改动被覆盖）分类提示且 stash 保留
- **冲突/进行中状态徽标**：头部实时显示「N 个未解决冲突」「合并/rebase 进行中」（`MERGE_HEAD` /
  `SQUASH_MSG`（squash 合并）等标记）
- **SSE 即时刷新**：`/git/events` 订阅（2s 服务端状态键对比 + 变化推送 + 15s 心跳），
  其他终端 checkout/提交时图即时刷新；10s 轮询保留作断连兜底
- 范围切换：所有分支 / 当前分支；自动刷新 + 手动刷新；非 git 仓库提示
- **设置页**：默认行为（创建分支后自动检出 / 贮藏时包含未跟踪文件 / 默认合并方式 / 删除本地分支时同步删除远程，统一下拉选择）
  与显示选项（未提交改动、HEAD 徽标、提交作者、提交时间，可独立显隐）；**风格设置 → 默认位置**（浮窗 / 侧边栏）

## 安装指南

### 环境要求

- DSH（DeepSeek Harness）web 端已安装并运行（`dsh web`），且版本满足 `@deepseek-ai/dsh >=0.2.0-rc.2 <0.4.0-0`（peerDependencies 硬约束；v2 起同时适配 DSH 0.2 与 0.3，不再支持 0.1 / cordis）
- 已安装 `git` 命令行工具（插件通过系统 `git` 执行所有操作）
- 插件零第三方依赖：UI 零 React（侧边栏 tab 仅通过宿主 `__ModuleLoader__` 的 `require('react')` 借一个挂载壳，不打包 React、不引第二个实例）、无构建产物依赖、Node half 零 npm 包
- 侧边栏 tab 依赖 DSH 0.2 的右侧栏 slot（`sidebarRightTabs`），无需额外安装；宿主不提供 React 时自动回退浮窗并记住该选择

> 🖥️ **git 在哪一侧执行？** 插件在 **DSH 宿主进程所在的那一侧** 调用系统 `git`，而不是在仓库所在的容器/发行版里执行。
> 典型例子：Windows 版 DSH 打开位于 WSL 的仓库（`\\wsl.localhost\Ubuntu\home\…`），`fetch` / `push` 用的是 **Windows 的 git + SSH 配置**（`%USERPROFILE%\.ssh\known_hosts`、`%USERPROFILE%\.ssh\config`），与 WSL 内的 `~/.ssh` 互不相通。
> 所以拉取/推送前请确认**宿主侧**已有远程仓库凭据：密钥已在托管平台登记、`known_hosts` 含对应主机；否则会报 `Host key verification failed` 或 `Permission denied (publickey)`，面板显示「主机密钥校验失败」。想彻底绕开两侧配置差异，也可以把远程改用 HTTPS。

### 安装插件

**方式一：npm 安装（推荐，发布版）**

```sh
dsh plugin --profile web add @wongzexu/dsh-git-status
```

**方式二：从 GitHub 安装（源码版）**

```sh
dsh plugin --profile web add github:Wongzexu/dsh-git-status
```

**方式三：本地目录安装（开发/自用）**

```sh
dsh plugin --profile web add /path/to/dsh-git-status
```

把 `/path/to/dsh-git-status` 换成插件目录的实际路径（例如本仓库根目录）。

> ⚠️ 注意：npm 上另有同名（无作用域）包 `dsh-git-status`（其他作者的 React 实现，与本插件无关）；安装请认准 **`@wongzexu/dsh-git-status`**。

### 启用

1. 重启 DSH web 服务，使插件加载生效；
2. 打开 DSH web 页面 → 设置页「插件」面板，确认 `@wongzexu/dsh-git-status` 已启用（可随时停用/启用）。

### 使用

> 📖 完整操作指南（中英双语）：[docs/USAGE.md](docs/USAGE.md) —— 界面速览、Git 图阅读、分支操作、冲突处理、远程拉取全流程详解。

1. 进入任意聊天视图（对话界面）；
2. 按 **设置 → 风格设置 → 默认位置** 选定呈现位置（桌面端默认侧边栏、Web 默认浮窗）：
   - **浮窗**：点击面板右上角外侧的 **分支图标** 按钮展开；可拖拽、位置自动记忆，按钮始终贴在浮窗右上角，关闭后留在原位悬浮，点击重新展开；首次使用有引导提示；
   - **侧边栏**：展开右侧栏 → 在 guide 里点「Git 状态」卡片，面板作为 tab 与 Files / Terminal 同级打开；关闭点 tab strip 的 ×（面板头部关闭按钮在侧边栏模式隐藏），再次打开仍从 guide 进入；桌面端首次进入会提示一次如何改回浮窗；
3. 面板头部可切换「所有分支 / 当前分支」、手动刷新（↻）；打开期间 SSE 即时刷新（断连时 10s 轮询兜底；后台会话的 tab 自动暂停）；
4. 点击 commit 行展开详情（提交信息 / 变更文件 / 逐文件 diff）；点击文件行查看该文件 patch；
5. 右键分支徽标：本地「切换到 x / 推送到远程… / 合并 x / 重命名 x / 删除 x（可强删）/
   变基当前分支到 x（红色确认，重写历史）」；远程「创建本地分支 x 并检出 / 拉取并合并 x 到当前分支（默认/NoFF/Squash）」
   （本地已有同名分支时弹框三选：检出已有分支并快进 / 其他名称从远程创建 / 取消）；
6. 右键 tag 徽标「在 x 创建分支…」/「推送 tag…」（每远程一项）/「删除 tag…」（仅本地 / 全部远程一次删净 / 逐远程定向）；头部「＋ 新分支」：输入名称创建并检出新分支（非法名称即时拦截）；
7. 右键 commit 行：创建 tag / 以该提交建分支 / **Cherry-pick…**（合并提交选主父，可勾 -x/-n）/
   **Revert…** / **变基当前分支到该提交** / **重置当前分支到该提交（Soft/Mixed/Hard）**；
   重置目标不在当前分支历史时会先被拒绝，弹红色确认框后强制重置；
8. 右键 stash 徽标「应用 / 弹出 / 从 stash 创建分支并检出 / 删除」；右键未提交改动虚拟行「暂存全部改动 / 贮藏未提交改动 / 提交已暂存 / 提交已暂存（修订）/ 放弃全部未提交（红色确认框）」；
9. 头部徽标提示未解决冲突 / 进行中操作；合并冲突时合并条提供「中止合并 / 继续合并」；
   「合并 x 到当前分支…」先弹确认框：合并提交（默认）/ NoFF（禁用快进）/ Squash 合并（可填提交信息或勾选固定文案）；
10. 仓库配置了远程时，头部「⇣」按钮一键拉取全部远程（`git fetch --all`，prune 默认关），完成后图即时刷新。

> 提示：当前会话工作区不是 git 仓库时，面板内会显示提示，切换到 git 仓库所在会话即可。

### 卸载

```sh
dsh plugin --profile web remove @wongzexu/dsh-git-status
```

### 常见问题

- **浮窗不出现**：确认处于聊天视图；插件已在「插件」面板启用；刚安装的话先重启 web；若默认位置被设为「侧边栏」，请到 设置 → 风格设置 → 默认位置 改回浮窗。
- **侧边栏里找不到「Git 状态」**：侧边栏 tab 依赖 DSH ≥ 0.2 的右侧栏 slot；先展开右侧栏（guide 卡片在列表里），再点「Git 状态」；桌面端默认侧边栏，Web 端默认浮窗。
- **想从侧边栏改回浮窗**：设置 → 风格设置 → 默认位置 → 浮窗（侧边栏模式的 ⚙ 设置入口在面板头部）。
- **提示「当前工作区不是 git 仓库」**：当前会话的工作目录不是 git 仓库，切换到仓库目录所在会话。
- **拉取/推送报「主机密钥校验失败」，或旧版本报「远程仓库不存在或不可达」**：先用**宿主侧**终端验证身份（`ssh -T git@github.com` / `ssh -T git@gitee.com`）。WSL 仓库 + Windows 版 DSH 时，WSL 与 Windows 各有一套密钥和 `known_hosts`，需要在 Windows 侧补齐（或在 `%USERPROFILE%\.ssh\config` 里为对应 Host 指定 `IdentityFile`）；只想连通也可把远程改为 HTTPS。

## 架构

```
dsh-git-status/
├── package.json          # dsh.bundle.patch + platform: web
├── cordis.patch.yml      # 挂载 Node half
├── lib/
│   ├── index.mjs         # Node half：git log/show/branch/fetch/push/remote/stash/stage/discard/commit/history/events 路由（末尾导出测试用纯函数）
│   └── client.js         # client bundle（构建产物，__ModuleLoader__ 契约）
├── src/client/index.js   # client 源码（手写 CJS，单模块）
├── scripts/build-client.js  # 零依赖构建脚本（纯 Node）
└── tests/
    ├── fixtures/repo.mjs     # 造仓库辅助（mkdtemp 真实 git 仓库，t.after 自动清理）
    ├── git-log.test.mjs      # 装饰解析/未提交分类/虚拟行组装/stash/show/冲突状态
    ├── git-branch.test.mjs   # 分支名校验/守卫/失败分类/增删改合/写路由（含 CSRF）
    ├── git-fetch.test.mjs    # 远程列表/名称校验/fetch 失败分类/真实拉取（file:// 裸仓库，含 prune）/写路由（含 CSRF）
    ├── git-push.test.mjs     # push 参数校验/失败分类/真实推送（set-upstream、non-fast-forward→force）/写路由（含 CSRF）
    ├── git-stash.test.mjs    # stash selector 校验/apply/pop/drop/branch/两种冲突形态/写路由（含 CSRF）
    ├── git-stage.test.mjs    # git add -A 的新增/修改/删除/路由与 session 隔离
    ├── git-discard.test.mjs  # 放弃全部未提交：已暂存/未暂存/未跟踪/保留忽略文件/unborn/路由与 session 隔离
    ├── git-commit.test.mjs   # staged commit/amend/错误分类/路由与 session 隔离
    ├── git-remote.test.mjs   # tag 名校验/删除远程分支（含降级）/推送与删除 tag（含同步远程）/写路由（含 CSRF）
    ├── git-history.test.mjs  # rebase/reset/cherry-pick/revert/pull：祖先守卫/merge 主父白名单/冲突分类/写路由（含 CSRF）
    └── git-events.test.mjs   # SSE 订阅：初始推送/变化检测/心跳/断连清理
```

- **数据通道**：Node half 注册 `/plugins/dsh-gitstatus/*` 路由（webServer），
  客户端 SSE 订阅 `/git/events` 即时刷新 + 10s 轮询兜底
- **git 执行**：spawn 系统 `git`（`-C 工作区 --no-pager -c color.ui=false`、`GIT_OPTIONAL_LOCKS=0`、
  `LC_ALL=C` 强制英文输出、`GIT_EDITOR=true` 禁编辑器、15s 超时强杀；fetch/push 放宽到 120s）
- **布局锚点**：浮窗沿用官方 DOM 属性（`data-chat-flow`），不依赖 React 内部结构
- **双呈现位置（同一份 DOM）**：`mountUi` 的 `docked` 分支把同一套面板挂到右侧栏 pane；侧边栏 tab 通过官方 `sidebarRightTabs` + `sidebar.right.pane.tab` slot 注册，只借宿主 React 作挂载壳
- **侧边栏会话绑定与生命周期**：tab 使用 slot 注入的 `sessionId`（后台会话不误用全局选中会话）；`tab.visible=false` 暂停 10s 轮询与 SSE，`tab.signal` abort 触发幂等清理；侧边栏模式的浮层与面板统一走 DSH 主题 token
- **安全**：路由根限定**会话权威工作区**（请求必须带 `session=`，只使用
  `ctx.sessions.get(id).header.cwd`；session 缺失/失效直接拒绝，不回退到其它项目），
  拒绝 `..` 分量与越界路径；只读命令白名单；
  写路由（分支操作 + 拉取远程 + 推送 + 远程/标签操作 + stash + stage + 放弃全部未提交 + commit + **历史操作**）POST + 强制 `application/json` content-type（CSRF 防护），
  分支名/remote 名/tag 名/stash selector/commit 目标/merge 主父 权威校验 + argv 数组（无 shell）+ 切换前守卫；fetch/push 超时放宽（120s）

## 开发

```sh
node scripts/build-client.js   # 改 src/client/index.js 后重新打包 client（lib/client.js；等价 npm run build）
npm test                       # node:test 套件（269 用例，真实 git fixture，零依赖）
```

> 提交前把重新生成的 `lib/client.js` 一并加入暂存区——安装、发布（Actions 里的 `npm run build`）与本地预览都读取该产物。

改 Node half 直接改 `lib/index.mjs`（无构建步骤），改完跑 `npm test` 回归。
测试链覆盖：装饰串分类、未提交改动 XY 位分类、UNCOMMITTED/stash 虚拟行组装、
stash 第三父、show 详情、冲突/进行中状态、分支名校验、切换守卫
（冲突/进行中/其他 worktree/**未提交改动确认**：staged/未暂存/未跟踪三组计数、
仅未跟踪放行、force 旁路带改动切换）、增删改合全路径（含合并冲突 abort/continue、noff、
   squash 成功/自定义信息/冲突 abort 与 continue（含新增文件清理与标记检测））、
失败 stderr 分类、写路由 CSRF（content-type 强校验）与全链路、放弃全部未提交（已暂存/未暂存/未跟踪/保留忽略文件/unborn）、SSE 订阅
（初始推送/变化检测/心跳/断连清理/删分支与 stash 变化推送）、fetch 全链路
（--all/单远程/prune 语义/失败分类/CSRF，file:// 裸仓库真实拉取）、push 全链路
（set-upstream tracking / non-fast-forward → force 覆盖 / 失败分类 / CSRF）、
stash 全链路（push/apply/pop/drop/branch/两种冲突形态 / CSRF）、远程/标签操作全链路
（删除远程分支含降级、推送/删除 tag 含同步远程、tag 名校验 / CSRF）、历史操作全链路
（rebase 变基/祖先/冲突/uncommitted、reset 三模式 + 祖先守卫 + force 旁路、
cherry-pick/revert 的 -x/-n/merge 主父 + 冲突标记、pull 的 --no-rebase/--no-ff/--squash/冲突，含 CSRF）。

重新打包 client 后**刷新浏览器页面**即可看到效果（无需重启 web 服务）；
改 Node half 后需**重启 web 服务**生效。

### 发布新版本

1. 更新 README / README_EN 的版本号与变更说明；
2. `npm version patch`（或 minor / major）—— 同步 package.json 版本号并创建 `vX.Y.Z` tag；
3. `git push --follow-tags` 推送代码与 tag；
4. GitHub 网页 **Releases** → Draft a new release（选刚推的 tag）→ Publish release；
5. `.github/workflows/publish.yml` 自动触发：`npm ci` → `npm run build` → `npm publish`
   （GitHub Actions **Trusted Publishing**（OIDC）免 token 发布；首次需在 npmjs.org
   为该仓库授权 Trusted Publisher）。

## 更新记录

- **v2.2.0**：支持 DSH 0.3（`engines.dsh` / peerDependencies 放宽为 `>=0.2.0-rc.2 <0.4.0-0`，同时保留 0.2 支持）；修复设置弹层在切换呈现位置 / 切换语言后残留在 body 上、以及侧边栏（docked）模式下设置弹层高度上限选择器失效的问题；新增 `tests/client-dispose.test.mjs` 回归测试
- **v2.1.1**：修复提交详情 / 未提交改动详情里，中文等非 ASCII 文件名被 git `core.quotepath` 输出成 `"docs/\344\270\255..."` 八进制转义、页面只剩数字的问题（服务端关闭 quotepath，并按 UTF-8 字节还原特殊字符路径；切换/合并被挡文件提示同步修复）
- **v2.1.0**：新增桌面端**右侧栏 tab**（与 Files / Terminal 同级）与「设置 → 风格设置 → 默认位置」（桌面端默认侧边栏、Web 默认浮窗，localStorage 持久化）；侧边栏模式支持主题跟随、语言切换重挂载、后台会话暂停轮询/SSE、首次进入迁移提示；宿主无 React 时自动回退浮窗并落盘；「零 React」表述修正为「零 React UI + 宿主 React 挂载壳」
- **v2.0.0**：适配 DSH 0.2（`@deepseek-ai/dsh` peerDependencies 硬约束、`currentSessionId()` 契约修正）

## 路线

- 侧边栏 tab（v2.1.0 已发布）：双呈现位置 + 「默认位置」设置；待 Windows/macOS 真机验收
- 呈现偏好进 DSH 设置文档（跨会话/跨设备同步，Gitee `IKUVI6`）
- git 状态变化推送降级优化：fs.watch 检测（当前为 2s 轮询对比状态键）
- 发布形态：npm 已上线（`@wongzexu/dsh-git-status`），GitHub Release 发布后经 Actions 自动发布到 npm

## 许可

MIT（DSH 生态示例插件形态，BSD-3-Clause 生态内自写自用）。

实现参考：[mhutchie/vscode-git-graph](https://github.com/mhutchie/vscode-git-graph)（泳道布局/渲染 + Fetch from Remote(s) 按钮形态，MIT）、
[zhu1090093659/dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) 的 dsh-git-graph（分支操作守卫模型）。

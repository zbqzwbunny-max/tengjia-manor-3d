# 滕家庄园 · 3D 数字沙盘

## 当前网页沙盘 · V71

[左侧大厅和一至四号包厢的照片依据、尺寸与复测](HANDOFF-71.md)。选择相应机位，点左上角尺寸按钮查看估算值。本地按 P 对照照片。桌椅为试排，帘后开口、柱轴和结构层高待测。

### V70

[千人宴会厅照片依据、建模步骤和复测](HANDOFF-70.md)。进入千人宴会厅后点「宴会厅尺寸」，或选择「隐去顶幔看钢架」。帘内尺寸为估算，36 桌为可收起的试排，实际桌位和容量待核。

### V69

[中廊净空、门距与两侧立面](HANDOFF-69.md)。中廊及卷帘视角可点「中廊尺寸」对照。净宽约 1.9 米，地面到顶板约 2.95 米。门位和尺寸为照片估算，D4 两侧暂均分，结构层高待测。

### V68

[五扇卷帘门的照片比例、净宽和通行验证](HANDOFF-68.md)。总布局图仅作定位参考。净高暂取 2.2 米，全部尺寸均为估算。选择 D1 至 D5 后点「正视门洞」可按相同尺度比较。

### V67

[五扇卷帘门及中廊实景核对](HANDOFF-67.md) 记录了逐门证据、操作、验证与待测尺寸。D1 至 D5 均为白色卷帘，D2 与对面格栅门分别操作。私人离线页含本机图片预览，不用于发布。

### V66

本地 V66 在 c3abd0a 基础上按照片调整包厢、临窗大厅、走廊、卫生间、舞台、后厨与外檐。详见 [V66 复核与接力](HANDOFF-66.md)。本地开发、远端提交与正式站发布分别核对。

### 上一版 · V65.1

本机和 GitHub 新增 [临窗墙柱及二至四号包厢整改](HANDOFF-65.md)。GitHub 与正式站分开更新，发布前应核对站点版本与既有照片映射。

V65.1 以公开 GitHub 仓库 `zbqzwbunny-max/tengjia-manor-3d` 的 `main` 为源码基准。[正式沙盘](https://tengjia-manor-tour.nowork-5553.chatgpt.site/) 是唯一对外入口。V65 在 V64 建筑平面上细化侧廊、四号包厢、后厨的材质、照明和器具。室内源码提交为 `1b25f182`，上一版为 `405e3cfc`。Sites 的发布序号和源码版本独立，正式站第 56 版对应 V65。

### 在原有 Windows 电脑更新

1. 先导出重要布置方案 JSON，备份同级的「滕家庄园沙盘.html」。关闭旧沙盘服务。在 E 盘「3D数字沙盘」下的「项目源代码」打开终端，执行 `git remote get-url origin` 和 `git status -sb`。核对上述仓库、当前分支为 main、没有本地改动或未跟踪文件。若地址不同、有未推送提交或改动，先备份并核对差异，勿强制覆盖。
2. 执行 `git fetch origin main`，成功后执行 `git merge --ff-only --no-overwrite-ignore FETCH_HEAD`。如果 Git 提示分叉、冲突或失败，请停止。成功后执行 `git log -1 --oneline` 和 `git status -sb` 检查版本与工作区。无需再应用 V65 补丁或导入 bundle。
3. 双击 `Start.cmd`，刷新页面，检查地点导航里的侧廊、四号包厢和厨房。拉取已包含生成页，无需先构建。若还使用上一级的离线页，在确认同级「实景照片」相册完整且旧页已有备份后，执行 `python export_desktop.py` 更新它。仅拉取代码不会更新该页。

### 正式站同步

发布配置以 `.openai/hosting.json` 为准。GitHub 维护源码和可直接运行的本机版，Sites 独立维护公开资源及入口。推送 GitHub 不会触发发布。正式站构建时仅复用站内已公开的 120 条照片映射，保留旧链接、季节图及其他静态资源。不要用本机 dist 整目录覆盖站点，不要把本机相册或离线页上传。

在干净的开发副本运行 `python build.py` 和 `node tests/plan.cjs`。有正式站工作树时，执行 `python tests/check_site.py "正式站工作树路径"`，对比配置、首页和照片文件。此检查只读。存在 `.desktop-preview` 时，构建还会覆盖本机上一级离线页。

照片依据、验收和待复尺项见 [V64 建筑整改与接力说明](HANDOFF-64.md)。较早的交接记录和 README.txt 仅供追溯。下列 Blender 和 GLB 为早期静态快照，未包含网页新增的平面和室内细节。

## Blender 可编辑工程与 GLB

- [改造前工程](Blender工程/可编辑工程/滕家庄园_改造前.blend) · [改造后工程](Blender工程/可编辑工程/滕家庄园_改造后.blend) · [编辑指南](Blender工程/可编辑工程/编辑指南.txt)
- [两套 GLB](Blender工程/输出) · [导出和验证说明](Blender工程/使用与验证说明.md) · [SHA-256 校验清单](Blender工程/SHA256SUMS.txt)
- [改造前预览](Blender工程/验证/改造前-工程预览.png) · [改造后预览](Blender工程/验证/改造后-工程预览.png)

四个模型由 Git LFS 管理。安装 Git LFS 后运行以下命令，已有仓库可直接在仓库根目录执行 git lfs pull。

```sh
git lfs install
git clone https://github.com/zbqzwbunny-max/tengjia-manor-3d.git
cd tengjia-manor-3d
git lfs pull
git lfs fsck
```

用 Blender 5.3.1 打开 .blend 即可编辑，无需重新导入 GLB。模型、打包贴图和渲染预览都在 Blender工程 目录中。此目录是本次交付的版本快照，后续请确认正在修改的文件属于此 Git 工作区。独立导出目录的修改不会自动进入 Git。导出工具另需 Python 3.12、Chrome、Blender 和 python -m pip install -r Blender工程/requirements.txt。临时输出和原始照片不参与版本管理。

## 本地使用

Windows 安装 Python 3.11 或更新版，双击 Start.cmd，或在仓库目录执行 python serve.py。使用支持 WebGL 2 的 Chrome 或 Edge 打开 http://127.0.0.1:8765/ 。关闭命令窗口或按 Ctrl+C 停止。端口被占用时可运行 python serve.py 8766。运行及构建仅使用 Python 标准库，Three.js 已内嵌，无需 npm 或线上托管。

从“更多 → 布置工具 → 方案管理”导入 dist/garden.json 或 dist/empty.json。浏览器草稿随浏览器和端口隔离，重要方案请导出 JSON 单独备份。预算为分项估算，尺寸与报价须现场复核。

## 开发与回滚

- 由 Codex 维护。只在 E 盘主仓库开发，F 盘副本用于备份和恢复。source/template.html 是场景源码，搜索 manorStart42、install50、arrange44、horse(i)、skyModes、csv41 定位启动、室内、布置、马场、天气和询价。建筑和植物由代码建模。15 张 JPEG 在 source 下，根目录外的材质副本仅供查阅。
- 修改模板或材质后运行 python build.py，再启动检查控制台及浏览器网络请求。dist/index.html 为构建产物，和源文件一并提交。original 下两个预演文件仅供溯源，不参与构建。
- 在独立工作树检查旧版，例如 `git worktree add --detach ../manor-v64 405e3cfc`。正式站回滚需在 Sites 单独选取已验证的历史版本。

## 私有实景资料

沙盘“更多 → 实景相册”读取与仓库同级的实景照片目录。没有本地资料仍可运行沙盘。原片、视频、相册索引和预览不随 Git 分发。首次归档可在项目专用环境安装 requirements-photos.txt 中的依赖，再运行 python archive_local.py。该脚本读取仓库上两级下的滕家庄园照片、滕家庄园照片2，复制校验原片并生成 JPEG 预览。目录不同请先调整路径，预留充足磁盘空间。

serve.py 仅在本机响应中关联源码明确标注且文件名唯一的照片。未关联点位显示提示。若手工配置了 photo-map.csv，构建时的映射优先。旧 ImportPhotos.cmd 会写入发布目录并修改索引，本机归档请使用 archive_local.py。提交和发布前检查 git diff --cached、dist/ 和 photo-map.csv，勿包含原片、个人信息或凭证。

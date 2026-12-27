# 滕家庄园 · 3D 数字沙盘

## 当前网页沙盘
本轮的照片依据、启动方式、验收和待复尺项见 [建筑整改与接力说明](HANDOFF-64.md)。较早的交接记录仅供追溯。下列 Blender 和 GLB 为早期静态快照，未包含网页新增的平面和室内细节。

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

- Codex 和 Hermes 请打开本仓库根目录。source/template.html 是场景源码，搜索 manorStart42、install50、arrange44、horse(i)、skyModes、csv41 定位启动、室内、布置、马场、天气和询价。建筑和植物由代码建模。15 张 JPEG 在 source 下，根目录外的材质副本仅供查阅。
- 修改模板或材质后运行 python build.py，再启动检查控制台及浏览器网络请求。dist/index.html 为构建产物，和源文件一并提交。original 下两个预演文件仅供溯源，不参与构建。
- sites-v2 标签对应 Sites 成功部署的第 2 版 d4e93aa602d9173263e0a288700bc3a940fb4878。用 git worktree add ../sites-v2-check sites-v2 在新目录检查原版。用 git revert 提交号 撤回后续变更。推送 GitHub 不会主动部署 Sites，后续同步须单独核对线上提交和发布范围。
- 保留原版 README.txt 作为来源记录。该 Sites 仓库为预演导出恢复的本地编辑版，不含更早的原开发仓库、独立模型工程、后台数据及完整点位表。

## 私有实景资料

沙盘“更多 → 实景相册”读取与仓库同级的实景照片目录。没有本地资料仍可运行沙盘。原片、视频、相册索引和预览不随 Git 分发。首次归档可在项目专用环境安装 requirements-photos.txt 中的依赖，再运行 python archive_local.py。该脚本读取仓库上两级下的滕家庄园照片、滕家庄园照片2，复制校验原片并生成 JPEG 预览。目录不同请先调整路径，预留充足磁盘空间。

serve.py 仅在本机响应中关联源码明确标注且文件名唯一的照片。未关联点位显示提示。若手工配置了 photo-map.csv，构建时的映射优先。旧 ImportPhotos.cmd 会写入发布目录并修改索引，本机归档请使用 archive_local.py。提交和发布前检查 git diff --cached、dist/ 和 photo-map.csv，勿包含原片、个人信息或凭证。

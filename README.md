# 滕家庄园 · 3D 数字沙盘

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

滕家庄园 · 本地编辑包
完整解压后用桌面 Chrome 或 Edge 打开 dist/index.html，或双击 Open.cmd。需要 WebGL。若文件模式受限，在项目根目录执行 py -3 -m http.server 8080 --bind 127.0.0.1，访问 http://127.0.0.1:8080/dist/index.html 。按 Ctrl+C 停止。
更多 → 布置工具 → 方案管理 → 导入方案。dist/garden.json 为森系花园 60 席示例，dist/empty.json 为空场。编辑后下载方案 JSON 另存，勿仅依赖浏览器草稿。独立预演导出会省略实拍。
original 内保存站点原生导出的空场及森系预演网页。全园版使用导出页内的场景程序重新启用全园启动流程。未取得原开发仓库、全量照片、历史草稿或后台数据。房屋与模型主要由程序生成，不含独立建模工程。尺寸和室内布局以原站示意为准。
相册：直接打开 dist/album.html，选择照片目录即可临时查看。长期保留请先确认磁盘剩余空间，再双击 ImportPhotos.cmd（需 Windows Python 3 启动器，建议 Python 3.10+），默认读取 E:\2_Workspace\1_设计项目\滕家庄园\滕家庄园照片，也可执行 python import_photos.py "其他目录"。递归复制常见网页图片到 dist/photos，原图不改动。不会转换 HEIC、RAW 或视频。相册在本机，分享项目包前请检查照片隐私。
相册索引和沙盘点位是分开的。原站数字编号未随导出提供完整映射。实景对照功能需手工对照原站，将确认的编号与 dist/photo-index.csv 中的 filename 填入 photo-map.csv（保留 id,filename 标题），然后运行 python build.py。不要按排列顺序猜编号。未匹配的照片入口可能出现空图。
长期修改：source/template.html 含内联 Three.js、控件、界面与建模代码，搜索 manorStart42、install50、arrange44 可定位场景入口、室内和婚礼布置。source 下 15 张 JPEG 可同名替换。python build.py 重新生成 dist/index.html，会覆盖直接对该文件所做的改动，请先备份。均不需要上传。若分发，保留第三方许可。
已实测本地 HTTP 全园、房屋透视、千人宴会厅、森系花园、增加长椅和撤销。未逐项验证全部机位、天气、照片和设备。未发布。

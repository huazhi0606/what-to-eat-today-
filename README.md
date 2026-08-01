# EAT 心情选餐互动页

这是一个可直接部署到 GitHub Pages 的纯静态项目，无需构建工具或后端服务。

## 目录结构

```text
eat-picker-github/
├── index.html
├── app.js
├── styles.css
├── README.md
└── svg/           # 全部界面、选中态和结果页素材
```

## 本地查看

直接双击 `index.html`，或在目录中启动任意静态服务器：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库并上传本目录中的全部文件。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择 `main` 分支和 `/(root)` 目录并保存。
5. 等待 GitHub 生成公开访问地址。

所有视觉素材均为 SVG，结果页原始位图数据已自包含嵌入对应 SVG。全部资源使用相对路径，可部署在项目子路径下。

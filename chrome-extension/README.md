# Save to GitHub — Chrome Extension

这是一个最小的 Chrome 扩展，允许你在弹出窗口中粘贴代码并将其保存到指定的 GitHub 仓库文件路径。

快速开始

1. 创建一个具有 `repo` 权限的 GitHub Personal Access Token（PAT）。
   - 到 https://github.com/settings/tokens 创建 token，并勾选 `repo`（或需要的最小权限）。

2. 在 Chrome 中加载扩展（开发者模式）：

```bash
# 打开 chrome://extensions/ -> 开启“开发者模式” -> 点击“加载已解压的扩展程序”
# 选择本目录 chrome-extension 文件夹
```

3. 打开扩展图标，填写 `owner`（用户名/组织）、`repo`、`path`（例如 `folder/file.js`）、`token`，粘贴代码，点击 `Save to GitHub`。

注意
- 请妥善保管你的 token；如选择“Save token locally”会把 token 保存在浏览器本地存储（仅供本地开发使用）。
- 如果目标仓库或文件路径不存在，GitHub API 会创建该文件；若已存在则会返回错误（需要先获取现有文件的 SHA 并在请求中包含以更新，当前实现为简单创建）。

后续改进建议
- 支持更新已存在文件（先 GET 内容、传入 `sha` 字段）。
- 添加分支选择、错误更友好的 UI、以及直接打开保存后的文件链接。

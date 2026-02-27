# ymfd-system-design-assistant

## 项目简介
`ymfd-system-design-assistant` 是一个浏览器扩展和后端服务的组合，旨在帮助用户分析和解决系统设计相关的问题。该项目通过抓取一亩三分地网站上的相关帖子，结合截图和分析工具，提供交互式的解决方案。

## 主要功能
- **截图功能**: 通过浏览器扩展捕获当前网页的截图。
- **帖子抓取**: 从一亩三分地网站抓取与系统设计相关的帖子。
- **分析工具**: 将抓取的内容发送给分析工具（如 Gemini），整理出问题和解题方法。
- **用户交互**: 在整理问题的过程中与用户进行交互，以确保准确性和相关性。

## 技术栈
- **前端**: 使用 TypeScript 和 React 构建浏览器扩展。
- **后端**: 使用 Node.js 和 Express 构建 RESTful API。
- **数据库**: 使用 Neon 作为数据库解决方案。
- **基础设施**: 使用 GCP 进行云部署，Terraform 进行基础设施管理。

## 项目结构
```
ymfd-system-design-assistant
├── extension              # 浏览器扩展相关代码
├── server                 # 后端服务相关代码
├── scraper                # 网页抓取相关代码
├── web                    # Web 应用相关代码
├── infra                  # 基础设施配置
├── db                     # 数据库相关文件
├── .github                # CI/CD 配置
├── scripts                # 部署脚本
├── shared                 # 共享类型定义
├── .eslintrc.js          # ESLint 配置
├── .prettierrc           # Prettier 配置
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
└── README.md              # 项目文档
```

## 安装与使用
1. 克隆项目到本地:
   ```
   git clone <repository-url>
   cd ymfd-system-design-assistant
   ```

2. 安装依赖:
   ```
   npm install
   ```

3. 启动后端服务:
   ```
   cd server
   npm start
   ```

4. 构建并加载浏览器扩展:
   - 在浏览器中打开扩展管理页面，加载 `extension` 目录。

5. 运行抓取脚本:
   ```
   cd scraper
   npm start
   ```

## 贡献
欢迎任何形式的贡献！请提交问题或拉取请求。

## 许可证
本项目采用 MIT 许可证。
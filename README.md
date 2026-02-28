# System Design Assistant

This project is a complete tool for automatically capturing system architecture diagrams and requesting AI-assisted analysis to generate system design questions, assumptions, constraints, and solutions. 

The application consists of three parts:
1. **Chrome Extension (Frontend 1)**: Captures screenshots of architecture diagrams and sends them for analysis.
2. **Node.js Express Server (Backend)**: Uses the Gemini Vision model to analyze the screenshots for System Design patterns, extracting text and formulating questions + answers. It saves these into a Neon Serverless PostgreSQL database.
3. **React Web App (Frontend 2)**: Displays the historical analysis results from the database, equipped with searching and filtering capabilities.

## 🚀 Loading the Chrome Extension (详细加载步骤)

To use the screenshot analysis tool directly in your browser, follow these steps to load the Chrome Extension locally:

1. Open your Google Chrome browser.
2. In the URL bar, type `chrome://extensions/` and press Enter.
3. In the top right corner of the Extensions page, **turn on "Developer mode" (开发者模式)**.
4. Click the **"Load unpacked" (加载已解压的扩展程序)** button that appears in the top left.
5. Navigate to your local project folder and select the following specific directory:
   `chrome-extension/ymfd-system-design-assistant/extension`
6. Click **Select Folder**. The "System Design Assistant" extension should now appear in your list.
7. For convenience, click the "Puzzle piece" icon next to your Chrome address bar and **pin/固定** the newly added extension. You can now click it while viewing any system diagram!

## 🌐 Deployed Cloud Run URLs
Both the Backend Server and the Web Frontend have been fully deployed to Google Cloud Run and are publicly accessible:
- **Web App:** [https://web-1027452645328.us-central1.run.app](https://web-1027452645328.us-central1.run.app)
- **API Server:** [https://server-1027452645328.us-central1.run.app](https://server-1027452645328.us-central1.run.app)

## 🛠️ Local Development

If you want to run the server or web app locally, you will need to specify the environment variables that were kept out of Git for security reasons.

### 1. Backend Server Setup
Navigate into the server folder:
```bash
cd chrome-extension/ymfd-system-design-assistant/server
```
Create a `.env` file containing:
```env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=your_neon_postgresql_connection_string
PORT=3000
```
Run `npm install` and `npm run dev` to start the backend.

### 2. Frontend Web Setup
Navigate into the web app folder:
```bash
cd chrome-extension/ymfd-system-design-assistant/web
```
Modify `src/components/Conversation.tsx` to point the API wrapper to `http://localhost:3000/api/posts` instead of the Cloud Run URL.
Run `npm install` and `npm start` to run the React UI locally.

## ⚠️ Security Notice
Do not commit your `.env` files or API keys into version control. Standard `.gitignore` rules have been applied globally to prevent credential leaks.

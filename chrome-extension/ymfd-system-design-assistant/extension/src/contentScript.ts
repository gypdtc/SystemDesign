import { captureScreenshot } from '../utils/screenshot';
import { fetchPosts } from '../../scraper/src/crawler';
import { sendToGemini } from '../services/gemini';
import { processPosts } from '../../scraper/src/parsers/yimufen_di_parser';

const targetUrl = 'https://www.1point3acres.com/bbs/forum-68-1.html'; // 1亩3分地的system design帖子链接

// 监听网页加载完成事件
window.addEventListener('load', async () => {
    try {
        // 截图当前网页
        const screenshot = await captureScreenshot();

        // 抓取相关帖子
        const posts = await fetchPosts(targetUrl);

        // 处理抓取到的帖子
        const processedPosts = processPosts(posts);

        // 发送截图和处理后的帖子到Gemini进行分析
        const analysisResults = await sendToGemini(screenshot, processedPosts);

        // 与用户交互，展示分析结果
        interactWithUser(analysisResults);
    } catch (error) {
        console.error('Error in content script:', error);
    }
});

// 与用户交互的函数
function interactWithUser(results) {
    // TODO: 实现与用户的交互逻辑，例如展示问题和解题方法
    console.log('Analysis Results:', results);
}
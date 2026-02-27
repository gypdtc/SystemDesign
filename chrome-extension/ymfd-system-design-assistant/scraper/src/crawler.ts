import axios from 'axios';
import { parseYimufenDiPosts } from './parsers/yimufen_di_parser';
import { takeScreenshot } from '../server/utils/screenshot';

const TARGET_URL = 'https://www.1point3acres.com/bbs/forum-68-1.html'; // 1亩3分地的system design版块

async function crawlPosts() {
    try {
        const response = await axios.get(TARGET_URL);
        const posts = parseYimufenDiPosts(response.data);
        return posts;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
}

async function captureScreenshot() {
    try {
        await takeScreenshot(TARGET_URL);
    } catch (error) {
        console.error('Error taking screenshot:', error);
        throw error;
    }
}

async function main() {
    await captureScreenshot();
    const posts = await crawlPosts();
    console.log('Fetched posts:', posts);
}

main();
import { Runtime } from 'webextension-polyfill-ts';
import { sendScreenshotToGemini, fetchPostsFromYimufenDi } from './utils';

const handleMessage = async (request: any, sender: Runtime.MessageSender, sendResponse: (response?: any) => void) => {
    if (request.action === 'captureScreenshot') {
        try {
            const screenshot = await chrome.tabs.captureVisibleTab();
            const posts = await fetchPostsFromYimufenDi('system design');
            const analysisResults = await sendScreenshotToGemini(screenshot, posts);
            sendResponse({ success: true, data: analysisResults });
        } catch (error) {
            sendResponse({ success: false, error: error.message });
        }
    }
};

chrome.runtime.onMessage.addListener(handleMessage);
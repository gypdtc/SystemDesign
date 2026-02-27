import puppeteer from 'puppeteer';

export const takeScreenshot = async (url: string, path: string): Promise<void> => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(url);
    await page.screenshot({ path });
    await browser.close();
};

export const captureScreenshotAndAnalyze = async (url: string, analysisService: any): Promise<void> => {
    const screenshotPath = 'screenshot.png';
    await takeScreenshot(url, screenshotPath);
    
    const analysisResult = await analysisService.analyzeScreenshot(screenshotPath);
    return analysisResult;
};
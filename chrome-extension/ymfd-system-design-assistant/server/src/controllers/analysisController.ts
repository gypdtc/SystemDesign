import { Request, Response } from 'express';
import { takeScreenshot } from '../utils/screenshot';
import { fetchPosts } from '../../scraper/src/crawler';
import { analyzeWithGemini } from '../services/gemini';
import { saveAnalysisToNeon } from '../services/neon';

class AnalysisController {
    async analyze(req: Request, res: Response) {
        try {
            const { url } = req.body;

            // Step 1: Take a screenshot of the current website
            const screenshot = await takeScreenshot(url);

            // Step 2: Fetch relevant posts from 1亩3分地
            const posts = await fetchPosts('system design');

            // Step 3: Analyze the posts using Gemini
            const analysisResults = await analyzeWithGemini(posts, screenshot);

            // Step 4: Save the analysis results to the Neon database
            await saveAnalysisToNeon(analysisResults);

            // Step 5: Respond to the client with the analysis results
            res.status(200).json({
                success: true,
                data: analysisResults,
            });
        } catch (error) {
            console.error('Error during analysis:', error);
            res.status(500).json({
                success: false,
                message: 'Analysis failed',
                error: error.message,
            });
        }
    }
}

export default new AnalysisController();
import { Request, Response } from 'express';
import { analyzePost } from '../services/gemini';
import { saveAnalysisToNeon, fetchAnalysisResults } from '../services/neon';

class AnalysisController {
    async analyze(req: Request, res: Response) {
        try {
            const { screenshotBase64, url, timestamp } = req.body;

            if (!screenshotBase64) {
                return res.status(400).json({ success: false, message: 'Screenshot is required' });
            }

            // Step 1: Analyze the screenshot using Gemini
            const analysisResults = await analyzePost(screenshotBase64, url);

            // Step 2: Save the analysis results to the Neon database
            await saveAnalysisToNeon(url, analysisResults, timestamp);

            // Step 3: Respond to the client with the analysis results
            res.status(200).json({
                success: true,
                data: analysisResults,
            });
        } catch (error: any) {
            console.error('Error during analysis:', error);
            res.status(500).json({
                success: false,
                message: 'Analysis failed',
                error: error.message,
            });
        }
    }

    async fetchPosts(req: Request, res: Response) {
        try {
            const results = await fetchAnalysisResults();
            res.status(200).json({ success: true, data: results });
        } catch (error: any) {
            console.error('Error fetching results:', error);
            res.status(500).json({ success: false, message: 'Fetch failed', error: error.message });
        }
    }
}

export default new AnalysisController();
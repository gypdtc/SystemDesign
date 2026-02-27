import express from 'express';
import { AnalysisController } from '../controllers/analysisController';

const router = express.Router();
const analysisController = new AnalysisController();

// Route to capture a screenshot and analyze system design posts
router.post('/analyze', analysisController.analyzePosts);

// Route to fetch system design posts from the specified source
router.get('/posts', analysisController.fetchPosts);

export default router;
import express from 'express';
import analysisController from '../controllers/analysisController';

const router = express.Router();

// Route to capture a screenshot and analyze system design posts
router.post('/analyze', analysisController.analyze);

// Route to fetch system design posts from the specified source
router.get('/posts', analysisController.fetchPosts);

export default router;
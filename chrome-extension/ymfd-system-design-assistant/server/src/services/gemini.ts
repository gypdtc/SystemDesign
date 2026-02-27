import axios from 'axios';

const GEMINI_API_URL = 'https://api.gemini.com/v1/analysis';

export const analyzePost = async (screenshot: string, postContent: string) => {
    try {
        const response = await axios.post(GEMINI_API_URL, {
            screenshot,
            content: postContent,
        });
        return response.data;
    } catch (error) {
        console.error('Error analyzing post:', error);
        throw new Error('Failed to analyze post');
    }
};

export const extractQuestionsAndSolutions = (analysisResult: any) => {
    const questions = analysisResult.questions || [];
    const solutions = analysisResult.solutions || [];
    return { questions, solutions };
};
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const analyzePost = async (screenshotBase64: string, url: string) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro", generationConfig: { responseMimeType: "application/json" } });

        const prompt = `
        You are an expert System Design interviewer and engineer.
        I am providing you with a screenshot of a system design discussion/post from a website (URL: ${url}).
        Analyze the image and extract the core system design questions being asked or discussed.
        Then, provide a structured, detailed solution/addressal for each question.
        
        Note: The context might be in Chinese and contain common Chinese system design jargon, such as QPS, 熔断 (circuit breaking), 降级 (graceful degradation), 削峰 (traffic shaping), 读写分离 (read-write splitting), etc. Please understand the jargon in this engineering context.
        
        Return a JSON object with the following structure:
        {
          "questions": ["Question 1", "Question 2"],
          "solutions": ["Detailed solution for Question 1", "Detailed solution for Question 2"]
        }
        `;

        const imagePart = {
            inlineData: {
                data: screenshotBase64.replace(/^data:image\/\w+;base64,/, ""),
                mimeType: "image/jpeg"
            }
        };

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();
        return JSON.parse(text);
    } catch (error) {
        console.error('Error analyzing post with Gemini:', error);
        throw new Error('Failed to analyze post');
    }
};

export const extractQuestionsAndSolutions = (analysisResult: any) => {
    const questions = analysisResult.questions || [];
    const solutions = analysisResult.solutions || [];
    return { questions, solutions };
};
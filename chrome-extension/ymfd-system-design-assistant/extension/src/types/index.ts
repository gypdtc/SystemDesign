export interface Screenshot {
    url: string;
    image: string; // Base64 encoded image
}

export interface Post {
    title: string;
    content: string;
    author: string;
    date: string;
}

export interface AnalysisResult {
    questions: string[];
    solutions: string[];
}

export interface UserInteraction {
    prompt: string;
    response: string;
}
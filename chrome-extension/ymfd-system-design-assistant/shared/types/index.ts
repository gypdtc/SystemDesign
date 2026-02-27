export interface Screenshot {
    url: string;
    image: string; // Base64 encoded image
}

export interface Post {
    id: string;
    title: string;
    content: string;
    author: string;
    date: Date;
}

export interface AnalysisRequest {
    postId: string;
    screenshot: Screenshot;
}

export interface AnalysisResponse {
    post: Post;
    questions: string[];
    solutions: string[];
}

export interface UserInteraction {
    question: string;
    response: string;
}
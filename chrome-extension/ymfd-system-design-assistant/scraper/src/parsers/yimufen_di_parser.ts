import axios from 'axios';
import { parse } from 'node-html-parser';

const BASE_URL = 'https://www.1point3acres.com/bbs/forum-123-1.html'; // Replace with the actual URL for system design posts

export const fetchPosts = async () => {
    try {
        const response = await axios.get(BASE_URL);
        return parsePosts(response.data);
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
};

const parsePosts = (html: string) => {
    const root = parse(html);
    const posts = root.querySelectorAll('.post'); // Adjust the selector based on the actual HTML structure
    return posts.map(post => {
        const title = post.querySelector('.title')?.textContent || '';
        const content = post.querySelector('.content')?.textContent || '';
        return { title, content };
    });
};
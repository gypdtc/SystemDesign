import React, { useState } from 'react';

const Popup = () => {
    const [screenshot, setScreenshot] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScreenshot = async () => {
        setLoading(true);
        setError(null);
        try {
            // Capture the screenshot
            const img = await chrome.tabs.captureVisibleTab();
            setScreenshot(img);

            // Fetch posts related to system design
            const response = await fetch('http://localhost:5000/api/posts'); // Adjust the URL as needed
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            setError('Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const handleInteraction = (post) => {
        // Logic for interacting with the user regarding the selected post
        // This could involve showing a modal or another UI element
        console.log('Interacting with post:', post);
    };

    return (
        <div>
            <h1>System Design Assistant</h1>
            <button onClick={handleScreenshot} disabled={loading}>
                {loading ? 'Loading...' : 'Capture Screenshot and Fetch Posts'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {screenshot && <img src={screenshot} alt="Screenshot" />}
            <ul>
                {posts.map((post, index) => (
                    <li key={index} onClick={() => handleInteraction(post)}>
                        {post.title}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Popup;
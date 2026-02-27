import React, { useState, useEffect } from 'react';

const Conversation: React.FC = () => {
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInput(event.target.value);
    };

    const handleSendMessage = async () => {
        if (!input.trim()) return;

        setMessages((prev) => [...prev, `User: ${input}`]);
        setLoading(true);

        // Simulate sending the message to the server and getting a response
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: input }),
        });

        const data = await response.json();
        setMessages((prev) => [...prev, `Assistant: ${data.response}`]);
        setInput('');
        setLoading(false);
    };

    useEffect(() => {
        // Scroll to the bottom of the conversation
        const conversationElement = document.getElementById('conversation');
        if (conversationElement) {
            conversationElement.scrollTop = conversationElement.scrollHeight;
        }
    }, [messages]);

    return (
        <div>
            <div id="conversation" style={{ height: '400px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px' }}>
                {messages.map((msg, index) => (
                    <div key={index}>{msg}</div>
                ))}
                {loading && <div>Loading...</div>}
            </div>
            <input type="text" value={input} onChange={handleInputChange} />
            <button onClick={handleSendMessage}>Send</button>
        </div>
    );
};

export default Conversation;
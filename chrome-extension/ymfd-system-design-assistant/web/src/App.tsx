import React from 'react';
import Conversation from './components/Conversation';

const App: React.FC = () => {
    return (
        <div>
            <h1>System Design Assistant</h1>
            <Conversation />
        </div>
    );
};

export default App;
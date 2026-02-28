import React, { useState } from 'react';

const Popup = () => {
    const [screenshot, setScreenshot] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    const handleScreenshot = async () => {
        setLoading(true);
        setError(null);
        setSuccessMsg(null);
        setScreenshot(null);
        try {
            // Get active tab URL
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            const url = tab.url || 'Unknown URL';

            // Capture the screenshot
            const img = await chrome.tabs.captureVisibleTab();
            setScreenshot(img);

            // Send screenshot to backend
            const response = await fetch('https://server-1027452645328.us-central1.run.app/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    screenshotBase64: img,
                    url: url,
                    timestamp: new Date().toISOString()
                })
            });
            const data = await response.json();

            if (data.success) {
                setSuccessMsg('Analysis successful and saved!');
            } else {
                setError('Backend returned error: ' + (data.message || 'Unknown'));
            }
        } catch (err: any) {
            setError('Failed to process: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '15px', width: '300px' }}>
            <h2>System Design Assistant</h2>
            <button
                onClick={handleScreenshot}
                disabled={loading}
                style={{ padding: '10px', width: '100%', cursor: 'pointer' }}
            >
                {loading ? 'Analyzing...' : 'Capture & Analyze'}
            </button>
            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            {successMsg && <p style={{ color: 'green', marginTop: '10px' }}>{successMsg}</p>}
            {screenshot && <img src={screenshot} alt="Screenshot" style={{ width: '100%', marginTop: '10px', border: '1px solid #ccc' }} />}
        </div>
    );
};

export default Popup;
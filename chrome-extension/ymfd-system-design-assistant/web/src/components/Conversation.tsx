import React, { useState, useEffect } from 'react';

interface AnalysisResult {
    id: number;
    url: string;
    questions: string[];
    solutions: string[];
    screenshot_date: string;
    created_at: string;
}

const Conversation: React.FC = () => {
    const [results, setResults] = useState<AnalysisResult[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                // Adjust port if necessary
                const response = await fetch('https://server-1027452645328.us-central1.run.app/api/posts');
                if (!response.ok) throw new Error('Network response was not ok');
                const data = await response.json();
                if (data.success) {
                    setResults(data.data);
                } else {
                    setError('Failed to fetch data');
                }
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message);
                } else {
                    setError('Unknown error');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    const filteredResults = results.filter(res => {
        const textToSearch = (res.questions.join(' ') + ' ' + res.solutions.join(' ')).toLowerCase();
        return textToSearch.includes(searchTerm.toLowerCase());
    });

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search questions or solutions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>

            {loading && <div>Loading analysis results...</div>}
            {error && <div style={{ color: 'red' }}>Error: {error}</div>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {filteredResults.map((res) => (
                    <div key={res.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9' }}>
                        <h3 style={{ marginTop: 0 }}>Source: <a href={res.url} target="_blank" rel="noreferrer" style={{ fontSize: '14px', wordBreak: 'break-all' }}>{res.url}</a></h3>
                        <div style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
                            Screenshot Date: {new Date(res.screenshot_date).toLocaleString()}
                        </div>

                        <div style={{ display: 'flex', gap: '20px' }}>
                            <div style={{ flex: 1 }}>
                                <h4>Questions</h4>
                                <ul style={{ paddingLeft: '20px' }}>
                                    {res.questions.map((q, idx) => (
                                        <li key={idx} style={{ marginBottom: '10px' }}>{q}</li>
                                    ))}
                                </ul>
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4>Solutions / Thoughts</h4>
                                <ul style={{ paddingLeft: '20px' }}>
                                    {res.solutions.map((s, idx) => (
                                        <li key={idx} style={{ marginBottom: '10px' }}>{s}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}

                {!loading && filteredResults.length === 0 && (
                    <div style={{ textAlign: 'center', color: '#888' }}>No results found.</div>
                )}
            </div>
        </div>
    );
};

export default Conversation;
import { Client } from 'pg';

const neonClient = new Client({
  connectionString: process.env.DATABASE_URL || process.env.NEON_DATABASE_URL,
});

export const connectToNeon = async () => {
  try {
    await neonClient.connect();
    console.log('Connected to Neon database');
  } catch (error) {
    console.error('Error connecting to Neon database:', error);
    throw error;
  }
};

export const disconnectFromNeon = async () => {
  try {
    await neonClient.end();
    console.log('Disconnected from Neon database');
  } catch (error) {
    console.error('Error disconnecting from Neon database:', error);
    throw error;
  }
};

export const queryNeon = async (query: string, params: any[] = []) => {
  try {
    const res = await neonClient.query(query, params);
    return res.rows;
  } catch (error) {
    console.error('Error executing query on Neon database:', error);
    throw error;
  }
};

export const saveAnalysisToNeon = async (url: string, analysisResults: any, timestamp: string) => {
  try {
    // Insert a dummy post representation to link analysis (since we don't scrape generic posts anymore)
    const postRes = await neonClient.query(
      'INSERT INTO posts (title, content) VALUES ($1, $2) RETURNING id',
      [url || 'Extension Capture', 'Captured from extension']
    );
    const postId = postRes.rows[0].id;

    await neonClient.query(
      'INSERT INTO analysis_results (post_id, questions, solutions, screenshot_date) VALUES ($1, $2, $3, $4)',
      [postId, JSON.stringify(analysisResults.questions || []), JSON.stringify(analysisResults.solutions || []), new Date(timestamp)]
    );
  } catch (error) {
    console.error('Save to Neon failed:', error);
    throw error;
  }
};

export const fetchAnalysisResults = async () => {
  try {
    const res = await neonClient.query(`
            SELECT a.id, p.title as url, a.questions, a.solutions, a.screenshot_date, a.created_at
            FROM analysis_results a
            JOIN posts p ON a.post_id = p.id
            ORDER BY a.created_at DESC
        `);
    return res.rows;
  } catch (error) {
    console.error('Fetch from Neon failed:', error);
    throw error;
  }
};
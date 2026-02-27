import { Client } from 'pg';

const neonClient = new Client({
  connectionString: process.env.NEON_DATABASE_URL,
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
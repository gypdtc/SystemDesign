import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import apiRouter from './routes/api';

import { connectToNeon } from './services/neon';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

app.use('/api', apiRouter);

// Initialize DB connection, then start server
connectToNeon().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error('Failed to connect to Neon DB on startup', error);
    process.exit(1);
});
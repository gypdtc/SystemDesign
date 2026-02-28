const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

const client = new Client({
    connectionString: 'postgresql://neondb_owner:npg_woZGE2u5qVMy@ep-plain-king-ade1xbj0-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require',
});

async function run() {
    await client.connect();
    const sql = fs.readFileSync(path.join(__dirname, '..', 'db', 'neon', 'schema.sql'), 'utf8');
    try {
        await client.query("DROP TABLE IF EXISTS analysis_results CASCADE;");
        await client.query("DROP TABLE IF EXISTS posts CASCADE;");
        await client.query(sql);
        console.log('Schema applied successfully');
    } catch (err) {
        console.error('Error applying schema: ', err);
    } finally {
        await client.end();
    }
}

run();

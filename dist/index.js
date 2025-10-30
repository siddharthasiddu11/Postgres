import { Client } from 'pg';
// Async function to insert data into a table
async function insertData(username, email, password) {
    const client = new Client({
        user: "neondb_owner",
        password: "5eVjYdRuID3B",
        port: 5432,
        host: "ep-shiny-math-ahuhraot-pooler.c-3.us-east-1.aws.neon.tech",
        database: "neondb"
    });
    try {
        await client.connect(); // Ensure client connection is established
        // Use parameterized query to prevent SQL injection
        const insertQuery = "INSERT INTO users (username, email, password) VALUES ($1, $2, $3)";
        const values = [username, email, password];
        const res = await client.query(insertQuery, values);
        console.log('Insertion success:', res); // Output insertion result
    }
    catch (err) {
        console.error('Error during the insertion:', err);
    }
}
// // Example usage
// insertData('username5', 'user5@example.com', 'user_password').catch(console.error);
//# sourceMappingURL=index.js.map
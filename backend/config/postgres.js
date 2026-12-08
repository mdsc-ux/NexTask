import "dotenv/config";
import pg from "pg";

// Obtém a classe Pool da biblioteca pg
const { Pool } = pg;

// Configura a conexão com o PostgreSQL
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// Exporta a conexão para outros arquivos
export default pool;

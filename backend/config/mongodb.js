
import "dotenv/config";
import { MongoClient } from "mongodb";

// Obtém a connection string do arquivo .env
const uri = process.env.MONGODB_URI;

// Cria o cliente de conexão
const client = new MongoClient(uri);

// Variável que armazenará o banco conectado
let db;

// Função para conectar ao MongoDB
async function connectMongoDB() {
    try {
        await client.connect();

        // Seleciona o banco de dados NexTask
        db = client.db("nextask");

        console.log("MongoDB conectado com sucesso!");

        return db;

    } catch (error) {
        console.error("Erro ao conectar ao MongoDB:", error.message);
        throw error;
    }
}

// Função para acessar o banco de dados
function getDB() {
    if (!db) {
        throw new Error("MongoDB ainda não foi conectado.");
    }

    return db;
}

// Exporta as funções e o cliente
export { client, connectMongoDB, getDB };

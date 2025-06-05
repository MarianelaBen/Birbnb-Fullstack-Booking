import mongoose from 'mongoose';


export class MongoDBClient {
    static #writeDbUri
    static #readDbUris = []
    static #connections = {
        write: undefined,
        reads: []
    }

    static async connect() {
        try {
            MongoDBClient.#writeDbUri = `${process.env.MONGODB_URI}/${process.env.MONGODB_NAME}?authSource=admin`
            MongoDBClient.#readDbUris = [
                `${process.env.MONGODB_REPLICA1_URI}/${process.env.MONGODB_REPLICA1_NAME}?authSource=admin`
            ];
            MongoDBClient.#connections.write = await mongoose.createConnection(MongoDBClient.#writeDbUri).asPromise()
            MongoDBClient.#connections.reads = await Promise.all(
                MongoDBClient.#readDbUris.map(uri =>
                    mongoose.createConnection(uri).asPromise()
                )
            )

            console.log('MongoDB is connected');
        } catch (error) {
            console.error(`Error: ${error.message} `);
            process.exit(1);
        }
    }

    static getWriteDbUri() {
        return MongoDBClient.#writeDbUri
    }

    static getReadDbUris() {
        return JSON.parse(JSON.stringify(MongoDBClient.#readDbUris))
    }

    static async addReadDbUri(connectionString) {
        try {
            MongoDBClient.#readDbUris.push(connectionString)
            MongoDBClient.#connections.reads.push(await mongoose.createConnection(connectionString, { useNewUrlParser: true, useUnifiedTopology: true }).asPromise())
        } catch (err) {
            return err.message
        }
    }

    static getReadConnection() { // Retorna conexión de lectura aleatoria (para balancear carga). Dice que retorna undefined porque es javasrcipt y no está tipado
        const index = Math.floor(Math.random() * MongoDBClient.#connections.reads.length)
        return MongoDBClient.#connections.reads[index]
    }

    static getWriteConnection() { // Retorna conexión de escritura. Dice que retorna undefined porque es javasrcipt y no está tipado
        return MongoDBClient.#connections.write
    }
}

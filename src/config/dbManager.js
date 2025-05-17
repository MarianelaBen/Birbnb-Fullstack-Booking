import mongoose from 'mongoose';


export class MongoDBClient {
    static #writeDbUri
    static #readDbUris = []
    static #connections = {}

    static async connect() {
        try {
            MongoDBClient.#writeDbUri = `${process.env.MONGODB_URI}/${process.env.MONGODB_NAME}/?authSource=admin`
            MongoDBClient.#readDbUris = [
                `${process.env.MONGODB_REPLICA1_URI}/${process.env.MONGODB_REPLICA1_NAME}/?authSource=admin`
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
}
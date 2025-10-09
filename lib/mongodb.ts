import { MongoClient, MongoClientOptions } from 'mongodb';

const uri =
  process.env.MONGODB_URI ??
  'mongodb+srv://database_client:f60tLidBeoYncLMz@ebaux.qpw9ckm.mongodb.net/?retryWrites=true&w=majority&appName=EbauX';

if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

const options: MongoClientOptions = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

if (process.env.NODE_ENV === 'development') {
  if (!globalForMongo._mongoClientPromise) {
    client = new MongoClient(uri, options);
    globalForMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalForMongo._mongoClientPromise as Promise<MongoClient>;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;
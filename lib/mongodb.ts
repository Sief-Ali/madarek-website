import {MongoClient} from "mongodb";
declare global { var _mongoClientPromise: Promise<MongoClient> | undefined; }
export async function getMongoClient() {
  const uri=process.env.MONGODB_URI;
  if(!uri) throw new Error("Please define MONGODB_URI before accepting app requests.");
  if(!global._mongoClientPromise) {
    const client=new MongoClient(uri);
    global._mongoClientPromise=client.connect();
  }
  return global._mongoClientPromise;
}
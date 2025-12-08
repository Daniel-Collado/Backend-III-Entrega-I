import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

process.env.MONGOMS_DISABLE_SYSTEM_BINARY = "1";


let mongoServer;

before(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri, { dbName: "adoptme_test" });
});

after(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

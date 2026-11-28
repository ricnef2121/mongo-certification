const connectToMongoDB = require('./config/database.js');
const { ObjectId } = require('mongodb');

const dbname = "bank"
const collection_name = "accounts"

const sampleAccount = {
    account_holder: "Linus Torvalds",
    account_id: "MDB829001337",
    account_type: "checking",
    balance: 50352434,
}

const main = async () => {
    let client;
    try {

        client = await connectToMongoDB();

        const accountsCollection = client.db(dbname).collection(collection_name);
        // let result = await accountsCollection.insertOne(sampleAccount)

        // const docs = accountsCollection.find({balance: {$gt: 1000000}}) 
        // console.log(`documents: ${JSON.stringify(await docs.toArray(), null, 2)}`)

        const docToFind = { _id: new ObjectId("6b08b02c88ebc1ee303c5f41") }; // Replace with the actual ObjectId you want to find
        const docs = await accountsCollection.findOne(docToFind); // Use findOne to retrieve a single document
        console.log(`Found document: ${JSON.stringify(docs, null, 2)}`)

    } catch (err) {
        console.error(`Error inserting document: ${err}`)
    } finally {
        await client.close()
    }
}

main()
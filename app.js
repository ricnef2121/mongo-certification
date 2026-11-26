const connectToMongoDB = require('./config/database.js');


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

        const docs = accountsCollection.find({},{_id:0});
        //console.log(`Inserted document: ${result.insertedId}`)
        console.log(`documents: ${JSON.stringify(await docs.toArray(), null, 2)}`)
    } catch (err) {
        console.error(`Error inserting document: ${err}`)
    } finally {
        await client.close()
    }
}

main()
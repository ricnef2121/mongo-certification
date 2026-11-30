const connectToMongoDB = require('./config/database.js');
const {
    findAccountById, updateAccountById, updateAccounts, deleteAccountById
} = require('./services/search.js');
const { ObjectId } = require('mongodb');


const sampleAccount = {
    account_holder: "Linus Torvalds",
    account_id: "MDB829001337",
    account_type: "checking",
    balance: 50352434,
    created_at: new Date(),
}

const main = async () => {
    let client;
    try {



        client = await connectToMongoDB();
        const deleted = await deleteAccountById(client, { _id: new ObjectId("6b0d30ada923209a3b416a29") });
        console.log(`deleted : ${JSON.stringify(deleted, null, 2)}`)

        const insertedAccount = await client
            .db("bank")
            .collection("accounts")
            .insertOne(sampleAccount);
        console.log(`Inserted document: ${JSON.stringify(insertedAccount, null, 2)}`)

        const up = await updateAccountById(client, "6b08b02c88ebc1ee303c5f41");
        console.log(`Updated document: ${JSON.stringify(up, null, 2)}`)
        const doc = await findAccountById(client, "6b08b02c88ebc1ee303c5f41");
        const updatedAccounts = await updateAccounts(client);
        console.log(`Updated accounts: ${JSON.stringify(updatedAccounts, null, 2)}`)
        console.log(`Found document: ${JSON.stringify(doc, null, 2)}`)

        const findDocs = await client
            .db("bank")
            .collection("accounts")
            .find()
            .toArray();
        console.log(`Found documents: ${JSON.stringify(findDocs, null, 2)}`)


    } catch (err) {
        console.error(`Error inserting document: ${err}`)
    } finally {
        await client.close()
    }
}

main()
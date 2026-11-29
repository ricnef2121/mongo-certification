const connectToMongoDB = require('./config/database.js');
const {
    findAccountById, updateAccountById, updateAccounts
} = require('./services/search.js');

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

        const up = await updateAccountById(client, "6b08b02c88ebc1ee303c5f41");
        console.log(`Updated document: ${JSON.stringify(up, null, 2)}`)
        const doc = await findAccountById(client, "6b08b02c88ebc1ee303c5f41");
        const updatedAccounts = await updateAccounts(client);
        console.log(`Updated accounts: ${JSON.stringify(updatedAccounts, null, 2)}`)
        console.log(`Found document: ${JSON.stringify(doc, null, 2)}`)


    } catch (err) {
        console.error(`Error inserting document: ${err}`)
    } finally {
        await client.close()
    }
}

main()
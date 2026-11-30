const connectToMongoDB = require('./config/database.js');
const {
    findAccountById, updateAccountById, updateAccounts, deleteAccountById
} = require('./services/search.js');
const { ObjectId } = require('mongodb');



// const sampleAccount = {
//     account_holder: "Linus Torvalds",
//     account_id: "MDB829001337",
//     account_type: "checking",
//     balance: 50352434,
//     created_at: new Date(),
// }

// Collections


// Account information
let account_id_sender = "MDB574189300"
let account_id_receiver = "MDB343652528"
let transaction_amount = 100



const main = async () => {
    let client;
    let session;
    try {
        client = await connectToMongoDB();
        session = client.startSession();
        const accounts = client.db("bank").collection("accounts")
        const transfers = client.db("bank").collection("transfers")
        // client = await connectToMongoDB();
        // const deleted = await deleteAccountById(client, { _id: new ObjectId("6b0d30ada923209a3b416a29") });
        // console.log(`deleted : ${JSON.stringify(deleted, null, 2)}`)

        // const insertedAccount = await client
        //     .db("bank")
        //     .collection("accounts")
        //     .insertOne(sampleAccount);
        // console.log(`Inserted document: ${JSON.stringify(insertedAccount, null, 2)}`)

        // const up = await updateAccountById(client, "6b08b02c88ebc1ee303c5f41");
        // console.log(`Updated document: ${JSON.stringify(up, null, 2)}`)
        // const doc = await findAccountById(client, "6b08b02c88ebc1ee303c5f41");
        // const updatedAccounts = await updateAccounts(client);
        // console.log(`Updated accounts: ${JSON.stringify(updatedAccounts, null, 2)}`)
        // console.log(`Found document: ${JSON.stringify(doc, null, 2)}`)

        // const findDocs = await client
        //     .db("bank")
        //     .collection("accounts")
        //     .find()
        //     .toArray();
        // console.log(`Found documents: ${JSON.stringify(findDocs, null, 2)}`)



        const transactionResults = await session.withTransaction(async () => {
            // Operations will go here

            const senderUpdate = await accounts.updateOne(
                { account_id: account_id_sender },
                { $inc: { balance: -transaction_amount } },
                { session }
            )

            console.log(`Sender update result: ${JSON.stringify(senderUpdate, null, 2)}`)

            const receiverUpdate = await accounts.updateOne(
                { account_id: account_id_receiver },
                { $inc: { balance: transaction_amount } },
                { session }
            )

            console.log(`Receiver update result: ${JSON.stringify(receiverUpdate, null, 2)}`)

            const transfer = {
                transfer_id: "TR21872187",
                amount: 100,
                from_account: account_id_sender,
                to_account: account_id_receiver,
            }

            const insertTransferResults = await transfers.insertOne(transfer, { session })
            console.log(`Inserted transfer document: ${JSON.stringify(insertTransferResults, null, 2)}`)

            const updateSenderTransferResults = await accounts.updateOne(
                { account_id: account_id_sender },
                { $push: { transfers_complete: transfer.transfer_id } },
                { session }
            )
            console.log(`Updated sender transfer results: ${JSON.stringify(updateSenderTransferResults, null, 2)}`)

            const updateReceiverTransferResults = await accounts.updateOne(
                { account_id: account_id_receiver },
                { $push: { transfers_complete: transfer.transfer_id } },
                { session }
            )
            console.log(`Updated receiver transfer results: ${JSON.stringify(updateReceiverTransferResults, null, 2)}`)

            console.log("Transaction completed successfully.")

        })

        if (transactionResults) {
            console.log("Transaction completed successfully.")
        } else {
            console.log("Transaction failed.")
        }

    } catch (err) {
        console.error(`Transaction aborted: ${err}`)
        process.exit(1)
    } finally {
        await session.endSession()
        await client.close()
    }
}

main()
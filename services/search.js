const { ObjectId } = require('mongodb');

const dbname = "bank";
const collectionName = "accounts";

async function findAccountById(client, id) {
    const collection = client
        .db(dbname)
        .collection(collectionName);

    return await collection.findOne({
        _id: new ObjectId(id)
    });
}

async function updateAccountById(client, id) {
    const collection = client
        .db(dbname)
        .collection(collectionName);

    const docToUpdate = { _id : new ObjectId(id) };
    const update = { $inc: { balance: 100000 } }; // Example update operation to increment the balance by 1000
    return await collection.updateOne(
        docToUpdate, update
    );
}

async function updateAccounts(client) {
    const collection = client
        .db(dbname)
        .collection(collectionName);

    const docsToUpdate = { account_type: "checking" };
    const update = { $push: { transfers_complete: "TR100000" } }; // Example update operation to increment the balance by 1000
    return await collection.updateMany(
        docsToUpdate, update
    );
}

async function deleteAccountById(client, query) {
    const collection = client
        .db(dbname)
        .collection(collectionName);    
     return await collection.deleteOne(
        query
    );
}
 

module.exports = {
    findAccountById, 
    updateAccountById,
    updateAccounts,
    deleteAccountById
};
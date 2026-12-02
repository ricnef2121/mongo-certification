const connectToMongoDB = require('./config/database.js');

const { ObjectId } = require('mongodb');

const pipeline = [
    { $match: { balance: { $gt: 1000 } } },
    {
        $group:
        {
            _id: "$account_type",
            total_balance: { $sum: "$balance" },

            avg_balance: { $avg: "$balance" },
        }
    }
]

const main = async () => {
    let client;
    try {
        client = await connectToMongoDB();
        const accounts = client.db("bank").collection("accounts")
        let result = await accounts.aggregate(pipeline) 
        // console.log(`Found document: ${JSON.stringify(result, null, 2)}`)
        for await (const doc of result) {
            console.log(`Found document: ${JSON.stringify(doc, null, 2)}`)
        }   

    } catch (err) {
        console.error(`Transaction aborted: ${err}`)
    } finally {
        await client.close()
    }
}


main()
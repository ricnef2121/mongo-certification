const connectToMongoDB = require('./config/database.js');

const pipeline = [
    { $match: { account_type: "checking", balance: { $gte: 1500 } } },
    { $sort: { balance: -1 } },
    {
        $project: {
            _id: 0,
            account_id: 1,
            account_type: 1,
            balance: 1,
            gbp_balance: {
                $divide: ["$balance", 1.3]
            }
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
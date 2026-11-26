const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = require('./atlas_uri'); 

const client = new MongoClient(uri); 

const connectToMongoDB = async () => {
    try {
        return await client.connect(); 
    } catch (error) {
        console.error('Error connecting to MongoDB Atlas:', error);
    }
};

module.exports = connectToMongoDB;

const dns = require("dns")
dns.setServers(["8.8.8.8", "8.8.4.4"])

const mongoose = require("mongoose");

async function connectDB() {
    try {

        await mongoose.connect(
            "mongodb+srv://abduvohidi683_db_user:2S6BXGdi3sqoDjfb@cluster0.h32tk86.mongodb.net/?appName=Cluster0"
        );

        console.log("Mongodb Atlas connected");
        
    } catch (error) {
        console.log("DataBase connected:"+ error.message);
        
        process.exit(1);
    }
}

module.exports = connectDB

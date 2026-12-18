const { createClient } = require("redis");
require("dotenv").config();

const redisClient = createClient({
  username: "default",
  password: process.env.Redis_Password,
 socket: {
        host: 'redis-10343.c212.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 10343
    }
});

redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

module.exports = redisClient;

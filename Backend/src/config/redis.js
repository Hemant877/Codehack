const { createClient } = require("redis");
require("dotenv").config();

const redisClient = createClient({
  username: "default",
  password: process.env.Redis_Password,
 socket: {
        host: 'redis-12798.crce300.ap-south-1-2.ec2.cloud.redislabs.com',
        port: 12798
    }
});

redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

module.exports = redisClient;

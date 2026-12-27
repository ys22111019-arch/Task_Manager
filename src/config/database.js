const mongoose = require("mongoose");
const User = require("../models/User");
const Task = require("../models/Task");

async function connectDatabase() {
  const configuredUri = process.env.MONGODB_URI?.trim();
  const uri =
    configuredUri ||
    (process.env.NODE_ENV === "production"
      ? ""
      : "mongodb://127.0.0.1:27017/taskmanager_mern");

  if (!uri) {
    throw new Error("MONGODB_URI must be configured for production");
  }

  if (
    uri.includes("<username>") ||
    uri.includes("<password>") ||
    uri.includes("<cluster-host>") ||
    uri.includes("<database>")
  ) {
    throw new Error(
      "MONGODB_URI contains placeholder values. Set a real MongoDB URI or remove MONGODB_URI to use local MongoDB",
    );
  }

  await mongoose.connect(uri);
  await Promise.all([User.init(), Task.init()]);
  return mongoose.connection;
}

module.exports = { connectDatabase };

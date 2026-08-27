const mongoose = require("mongoose");

function DbConnection() {
  const DB_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bookRecordManagement";

  mongoose.connect(DB_URI)
    .then(() => {
      console.log("✅ [MongoDB] Database Connected Successfully!");
    })
    .catch((err) => {
      console.error("❌ [MongoDB] Connection Failed!");
      console.error("👉 Reason:", err.message);
      console.log("\n💡 Tip: Please check your MONGO_URI in .env or refer to README.md for the free MongoDB Atlas setup guide.\n");
    });
}

module.exports = DbConnection;

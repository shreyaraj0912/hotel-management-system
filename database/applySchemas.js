const { MongoClient } = require("mongodb");
require("dotenv").config();

const schemas = require("./schemas");

async function applySchemas() {
  const client = new MongoClient(process.env.MONGODB_URI);

  try {
    await client.connect();
    const db = client.db("hotelDB");

    for (const [collectionName, validator] of Object.entries(schemas)) {
      await db.command({
        collMod: collectionName,
        validator,
        validationLevel: "strict",
        validationAction: "error"
      });

      console.log(`Schema applied to ${collectionName}`);
    }

    console.log("All schemas applied successfully!");
  } catch (error) {
    console.error("Schema application failed:", error.message);
  } finally {
    await client.close();
  }
}

applySchemas();
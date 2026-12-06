const { MongoClient } = require("mongodb");
require("dotenv").config();

const schemas = require("./schemas");

async function verifySchemas() {
  const client = new MongoClient(process.env.MONGODB_URI);

  try {
    await client.connect();
    const db = client.db("hotelDB");

    for (const [name, validator] of Object.entries(schemas)) {
      const invalidDocs = await db.collection(name)
        .find({ $nor: [validator] })
        .limit(5)
        .toArray();

      console.log(
        `${name}: ${invalidDocs.length === 0
          ? "All existing documents match"
          : "Some documents need checking"}`
      );

      if (invalidDocs.length > 0) {
        console.log(invalidDocs);
      }
    }
  } catch (error) {
    console.error("Verification failed:", error.message);
  } finally {
    await client.close();
  }
}

verifySchemas();
const { connectDB, client } = require("./db");

async function addRoom(room) {
  const db = await connectDB();
  return await db.collection("rooms").insertOne(room);
}

async function getRooms() {
  const db = await connectDB();
  return await db.collection("rooms").find({}).toArray();
}

async function updateRoomStatus(roomNumber, status) {
  const db = await connectDB();
  return await db.collection("rooms").updateOne(
    { roomNumber },
    { $set: { status } }
  );
}

async function deleteRoom(roomNumber) {
  const db = await connectDB();
  return await db.collection("rooms").deleteOne({ roomNumber });
}

module.exports = {
  addRoom,
  getRooms,
  updateRoomStatus,
  deleteRoom,
  client
};
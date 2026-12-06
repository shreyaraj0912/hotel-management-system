const {
  addRoom,
  getRooms,
  updateRoomStatus,
  deleteRoom,
  client
} = require("./roomOperations");

async function testCRUD() {
  try {
    // Create
    await addRoom({
      roomNumber: "TEST999",
      roomType: "Standard",
      price: 1500,
      capacity: 2,
      status: "available"
    });
    console.log("Room Added!");

    // Read
    const rooms = await getRooms();
    console.log("Rooms:", rooms);

    // Update
    await updateRoomStatus("TEST999", "maintenance");
    console.log("Room Updated!");

    // Delete only the test room
    await deleteRoom("TEST999");
    console.log("Test Room Deleted!");
  } catch (error) {
    console.error("Test Failed:", error.message);
  } finally {
    await client.close();
  }
}

testCRUD();
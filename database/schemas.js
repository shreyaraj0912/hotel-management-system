const schemas = {
  users: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "password"],
      properties: {
        name: { bsonType: "string" },
        email: { bsonType: "string" },
        password: { bsonType: "string" },
        role: { bsonType: "string" }
      }
    }
  },

  rooms: {
    $jsonSchema: {
      bsonType: "object",
      required: ["roomNumber", "roomType", "price", "capacity", "status"],
      properties: {
        roomNumber: { bsonType: "string" },
        roomType: { bsonType: "string" },
        price: { bsonType: ["int", "double", "decimal", "long"] },
        capacity: { bsonType: "int" },
        status: {
          enum: ["available", "booked", "maintenance"]
        }
      }
    }
  },

  roomTypes: {
    $jsonSchema: {
      bsonType: "object",
      required: ["typeName", "capacity", "basePrice"],
      properties: {
        typeName: { bsonType: "string" },
        capacity: { bsonType: "int" },
        basePrice: { bsonType: ["int", "double", "decimal", "long"] }
      }
    }
  },

  bookings: {
    $jsonSchema: {
      bsonType: "object",
      required: ["bookingId", "customerName", "roomNumber", "checkIn", "checkOut", "status"],
      properties: {
        bookingId: { bsonType: "string" },
        customerName: { bsonType: "string" },
        roomNumber: { bsonType: "string" },
        checkIn: { bsonType: "string" },
        checkOut: { bsonType: "string" },
        status: { bsonType: "string" }
      }
    }
  },

  bills: {
    $jsonSchema: {
      bsonType: "object",
      required: ["billId", "customerName", "roomNumber", "amount", "paymentStatus"],
      properties: {
        billId: { bsonType: "string" },
        customerName: { bsonType: "string" },
        roomNumber: { bsonType: "string" },
        amount: { bsonType: ["int", "double", "decimal", "long"] },
        paymentStatus: { bsonType: "string" }
      }
    }
  }
};

module.exports = schemas;
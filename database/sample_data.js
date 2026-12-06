const rooms = [
  {
    roomNumber: "101",
    roomType: "Standard",
    price: 1500,
    capacity: 2,
    status: "available"
  },
  {
    roomNumber: "102",
    roomType: "Deluxe",
    price: 2500,
    capacity: 2,
    status: "available"
  },
  {
    roomNumber: "103",
    roomType: "Suite",
    price: 4000,
    capacity: 4,
    status: "maintenance"
  },
  {
    roomNumber: "104",
    roomType: "Premium",
    price: 3500,
    capacity: 3,
    status: "available"
  }
];

const roomTypes = [
  { typeName: "Standard", capacity: 2, basePrice: 1500 },
  { typeName: "Deluxe", capacity: 2, basePrice: 2500 },
  { typeName: "Suite", capacity: 4, basePrice: 4000 },
  { typeName: "Premium", capacity: 3, basePrice: 3500 }
];

const bookings = [
  {
    bookingId: "BK001",
    customerName: "Rahul Sharma",
    roomNumber: "101",
    checkIn: "2026-12-10",
    checkOut: "2026-12-12",
    status: "confirmed"
  }
];

const bills = [
  {
    billId: "BILL001",
    customerName: "Rahul Sharma",
    roomNumber: "101",
    amount: 3000,
    paymentStatus: "paid"
  }
];

module.exports = {
  rooms,
  roomTypes,
  bookings,
  bills
};
Database Documentation – StayWise

Hotel Room Management System

1. Project Overview

StayWise is a Hotel Room Management System developed as part of the Backend (Node.js) project. The database is used to store and manage hotel rooms, room types, customer details, bookings, and billing information.

2. Database Information

- Database Name: "hotelDB"
- Database Platform: MongoDB Atlas
- Cluster Name: "HotelCluster"
- Database Type: NoSQL Database

3. Collections

The database contains the following five collections:

Collection Name| Purpose
"users"| Stores user registration and login details.
"rooms"| Stores hotel room details, prices, capacity, and availability status.
"roomTypes"| Stores different room categories, descriptions, and amenities.
"bookings"| Stores customer room booking information.
"bills"| Stores billing and payment information.

4. Collection Details

A. Users Collection

The "users" collection is used to store registered user information.

Purpose:

- Store user registration details.
- Maintain email addresses for user accounts.
- Support login and authentication.

Index:

- "email_1" – Unique index.
- "_id_" – Default MongoDB unique index.

Current Documents: 0

User records will be added when users register through the application.

B. Rooms Collection

The "rooms" collection stores information about hotel rooms.

Fields:

- "roomNumber" – Room number.
- "roomType" – Type of room.
- "price" – Price per night.
- "capacity" – Maximum number of guests.
- "status" – Room availability status.

Sample Room Data:

Room No.| Room Type| Price| Capacity| Status
101| Standard| ₹1500| 2| Available
102| Deluxe| ₹2500| 2| Available
103| Suite| ₹4000| 4| Maintenance
104| Premium| ₹3500| 3| Available

Index: "roomNumber_1"

Current Documents: 4

C. RoomTypes Collection

The "roomTypes" collection stores different categories of hotel rooms.

Fields:

- "typeName" – Name of the room category.
- "capacity" – Maximum guest capacity.
- "basePrice" – Base price of the room.
- "description" – Description of the room.
- "amenities" – List of facilities available.

Room Categories:

1. Standard
2. Deluxe
3. Suite
4. Premium

Index: "typeName_1"

Current Documents: 4

D. Bookings Collection

The "bookings" collection stores customer room booking details.

Fields in the sample document:

- "bookingId" – Unique booking identifier.
- "customerName" – Customer name.
- "roomNumber" – Booked room number.
- "checkIn" – Check-in date.
- "checkOut" – Check-out date.
- "status" – Booking status.

Sample Booking:

- Booking ID: BK001
- Customer Name: Rahul Sharma
- Room Number: 101
- Check-in: 10 December 2026
- Check-out: 12 December 2026
- Status: Confirmed

Index: "bookingId_1"

Current Documents: 1

E. Bills Collection

The "bills" collection stores customer billing and payment details.

Fields in the sample document:

- "billId" – Unique bill identifier.
- "customerName" – Customer name.
- "roomNumber" – Room number.
- "amount" – Total bill amount.
- "paymentStatus" – Payment status.

Sample Bill:

- Bill ID: BILL001
- Customer Name: Rahul Sharma
- Room Number: 101
- Amount: ₹3000
- Payment Status: Paid

Index: "billId_1"

Current Documents: 1

5. Database Indexing

Indexes are created to improve query performance and help retrieve records efficiently.

The following indexes are configured:

Collection| Index
users| email_1 (Unique)
rooms| roomNumber_1
roomTypes| typeName_1
bookings| bookingId_1
bills| billId_1

MongoDB also creates a default unique "_id_" index for every collection.

6. Database Summary

Collection| Current Documents
users| 0
rooms| 4
roomTypes| 4
bookings| 1
bills| 1
Total| 10

7. Database Management

MongoDB Atlas is used to manage the database.

The following operations are performed:

- Created the "hotelDB" database.
- Created five collections.
- Inserted sample documents into the collections.
- Configured indexes for efficient data retrieval.
- Verified collections and documents through MongoDB Atlas.

8. Conclusion

The MongoDB database for the StayWise Hotel Room Management System has been created successfully. It contains five collections for managing users, rooms, room categories, bookings, and billing information.

The database structure provides the foundation for connecting the application backend with MongoDB and managing hotel operations efficiently.

---

Database Contribution: Database Design, MongoDB Atlas Setup, Collection Creation, Sample Data Insertion, and Index Configuration.

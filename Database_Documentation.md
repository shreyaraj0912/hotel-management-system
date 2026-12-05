# **Hotel Management System**

# 

## Database Documentation



### 1\. Introduction



This project is based on a Hotel Management System. The main purpose of this project is to manage hotel rooms, customers, bookings and payments in one place.



I have worked on the database part of this project using MySQL. I created the database and different tables to store the required information.



### 2\. Database Name



Database Name: "hotel\_management"



### 3\. Tables Created



I have created five tables in the database.



#### 1\. Users Table



This table stores the login details of users.



\- user\_id

\- username

\- email

\- password

\- role



#### 2\. Customers Table



This table stores the personal details of customers.



\- customer\_id

\- customer\_name

\- email

\- phone

\- address



#### 3\. Rooms Table



This table stores information about hotel rooms.



\- room\_id

\- room\_number

\- room\_type

\- price

\- status



#### 4\. Bookings Table



This table stores the booking details of customers.



\- booking\_id

\- customer\_id

\- room\_id

\- check\_in

\- check\_out

\- booking\_status



#### 5\. Payments Table

#### 

This table stores payment-related information.



\- payment\_id

\- booking\_id

\- amount

\- payment\_date

\- payment\_status



### 4\. Primary Keys



Primary keys are used to identify each record uniquely.



I have used the following primary keys:



\- users – user\_id

\- customers – customer\_id

\- rooms – room\_id

\- bookings – booking\_id

\- payments – payment\_id



### 5\. Foreign Keys

### 

Foreign keys are used to connect different tables.



I have created the following relationships:



\- customer\_id in bookings is connected to customers.

\- room\_id in bookings is connected to rooms.

\- booking\_id in payments is connected to bookings.



#### 6\. Tools Used



\- MySQL

\- MySQL Workbench

\- GitHub Desktop



### 7\. Work Done



In this part of the project, I created the hotel\_management database and its five tables. I also added primary keys and foreign keys to connect the tables.



I executed the SQL queries in MySQL Workbench and checked the tables and their columns.



I also uploaded my SQL file to the GitHub repository.



8\. Conclusion



The database structure for the Hotel Management System has been created successfully. It contains separate tables for users, customers, rooms, bookings and payments. This database will be used for the backend development of the project.


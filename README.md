
# Store Inventory REST API

A RESTful Store Inventory Management API built with Node.js and Express.js.

## About the Project

This API manages products in a store inventory. It supports creating, viewing, updating and deleting products.

It also supports filtering products by category and availability.

## Technologies

- Node.js
- Express.js
- Morgan
- CORS
- JavaScript

## Features

- Retrieve all products
- Retrieve a product by ID
- Add new products
- Replace existing products
- Delete products
- Filter products by category
- Filter products by availability
- Toggle product availability
- Request logging
- Input validation
- 404 error handling

## Project Structure

```text
store-inventory-api/
├── routes/
│   └── products.js
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/YoungTechCodes/store-inventory-api.git
```

Enter the project folder:

```bash
cd store-inventory-api
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Server address:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /products | Get all products |
| GET | /products/:id | Get one product |
| POST | /products | Add a product |
| PUT | /products/:id | Replace a product |
| DELETE | /products/:id | Delete a product |
| GET | /products?category=food | Filter by category |
| GET | /products?available=true | Filter by availability |
| PATCH | /products/:id/availability | Toggle availability |

## Example Product

```json
{
  "id": 1,
  "name": "Peak Milk",
  "price": 2500,
  "category": "drinks",
  "quantity": 20,
  "available": true
}
```

## Testing

Test the API using:

- Thunder Client
- Postman

## Data Storage

This project uses an in-memory JavaScript array for temporary storage.

Product changes are lost when the server restarts. No database is connected yet.

## Author

**Young Tech**

GitHub: https://github.com/YoungTechCodes

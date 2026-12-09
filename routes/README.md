
# Store Inventory REST API

A RESTful Store Inventory Management API built with Node.js and Express.js.

This project allows users to manage store products, update inventory, filter products, and check product availability.

## Features

- Get all products
- Get a single product by ID
- Add new products
- Update existing products
- Delete products
- Filter products by category
- Filter products by availability
- Toggle product availability
- Request logging with Morgan
- Cross-Origin Resource Sharing with CORS
- Input validation and error handling

## Technologies Used

- Node.js
- Express.js
- Morgan
- CORS
- JavaScript

## Project Structure

```text
store-inventory-api/
│
├── routes/
│   └── products.js
│
├── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Installation

Clone the repository:

```bash
git clone https://github.com/YoungTechCodes/store-inventory-api.git
```

Navigate into the project:

```bash
cd store-inventory-api
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
node index.js
```

The server runs at:

http://localhost:3000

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

API endpoints can be tested using Thunder Client or Postman.

## Data Storage

This project currently uses an in-memory JavaScript array for temporary storage.

Product changes are not permanent and reset when the server restarts.

No database is connected yet.

## Author

Young Tech

GitHub: https://github.com/YoungTechCodes

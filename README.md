# MT2-LABEXAM

## Neighbourhood Grocery Store Application

A simple grocery-store application built for the MT2 Lab Examination using
Node.js, Express.js, and MongoDB.

## Project structure

```text
MT2-LABEXAM/
├── package.json
├── .gitignore
├── README.md
├── expressApp.js
├── grocery.mongodb.js
└── screenshots/
```

## Requirements

- Node.js and npm
- MongoDB Community Server or MongoDB Atlas
- MongoDB Shell (`mongosh`) or MongoDB Compass
- Postman (for API testing)

## Part A: Express API setup

Open a terminal in this project folder and run:

```bash
npm install
npm start
```

The server runs at:

```text
http://localhost:4000
```

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Store welcome page (HTML) |
| GET | `/timings` | Store opening hours (HTML) |
| GET | `/items` | Get all grocery items |
| GET | `/items/low-stock` | Get items with stock below 10 |
| GET | `/items/:id` | Get one item by ID |
| POST | `/items` | Add an item |
| PUT | `/items/:id` | Update an item without changing its ID |
| DELETE | `/items/:id` | Delete an item |

### Sample POST body

In Postman, select **Body → raw → JSON**:

```json
{
  "id": 4,
  "name": "Mustard Oil",
  "category": "Staples",
  "unit": "1 litre",
  "price": 150,
  "stock": 20
}
```

## Part B: MongoDB

Start MongoDB and open `mongosh`. Run the commands in `grocery.mongodb.js`
in order. The file contains the initial database setup and questions Q5–Q9.

Run the MongoDB commands only once for the initial setup. If you run the
`insertMany()` setup again, duplicate records may be inserted.

## Screenshots

Save the required evidence in the `screenshots/` folder:

1. Running Express server in the terminal
2. Home page (`/`)
3. Timings page (`/timings`)
4. Postman GET request(s)
5. Postman POST request
6. Postman PUT request
7. Postman DELETE request
8. One error response
9. MongoDB outputs for Q5, Q6, Q7, Q8, and Q9

Use your own screenshots from your running application and MongoDB session.

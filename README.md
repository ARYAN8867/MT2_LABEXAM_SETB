# Campus Canteen Ordering Application

## Project Description
The Campus Canteen Ordering Application is developed using Node.js, Express.js and MongoDB. It provides REST APIs to manage canteen dishes and perform CRUD operations such as creating, reading, updating and deleting dishes.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- JavaScript (ES Modules)
- Postman

## Project Structure
```text
MT2_LABEXAM_SETB/
├── screenshots/
├── .gitignore
├── package.json
├── package-lock.json
├── expressApp.js
├── canteen.mongodb.js
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/digaridivyansh-create/MT2_LABEXAM_SETB.git
```

2. Open the project folder:
```bash
cd MT2_LABEXAM_SETB
```

3. Install dependencies:
```bash
npm install
```

4. Start the Express server:
```bash
node expressApp.js
```

Server runs at:
```text
http://localhost:5000
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome page |
| GET | `/timings` | Canteen timings |
| GET | `/dishes` | Get all dishes |
| GET | `/dishes/:id` | Get dish by ID |
| POST | `/dishes` | Add a new dish |
| PUT | `/dishes/:id` | Update a dish |
| DELETE | `/dishes/:id` | Delete a dish |

## MongoDB Operations

Database: `canteenDB`

Collection: `dishes`

MongoDB operations performed:
- Insert documents using `insertOne()` and `insertMany()`.
- Retrieve documents using `find()`.
- Filter documents using query operators.
- Apply projection and sorting.
- Update documents using `updateOne()` and `updateMany()`.
- Delete documents using `deleteMany()`.
- Perform multiple operations using `bulkWrite()`.

## Error Handling

The application handles:
- Invalid JSON requests (400 Bad Request).
- Missing dishes (404 Not Found).
- Duplicate dish IDs (409 Conflict).
- Invalid routes (404 Not Found).
- Internal server errors (500 Internal Server Error).

## Testing

The REST APIs were tested using Postman.

Screenshots of API testing are available in the `screenshots` folder.

## GitHub Repository

https://github.com/digaridivyansh-create/MT2_LABEXAM_SETB

## Result

Successfully developed a Campus Canteen Ordering Application using Node.js, Express.js and MongoDB, implementing REST APIs and database CRUD operations.

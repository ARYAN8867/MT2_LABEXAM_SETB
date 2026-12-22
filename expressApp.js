
import express from "express";

const app = express();
const PORT = 5000;

// Logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// JSON parsing middleware
app.use(express.json());

// Initial dishes
let dishes = [
    {
        id: 1,
        name: "Veg Burger",
        cuisine: "Western",
        category: "Snacks",
        price: 90,
        quantityAvailable: 20
    },
    {
        id: 2,
        name: "Paneer Wrap",
        cuisine: "Indian",
        category: "Snacks",
        price: 120,
        quantityAvailable: 15
    },
    {
        id: 3,
        name: "Masala Dosa",
        cuisine: "South Indian",
        category: "Breakfast",
        price: 80,
        quantityAvailable: 10
    }
];

// Q1: HTML responses

app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to College Canteen</h1>
        <p>Welcome! Order your favourite food here.</p>
    `);
});

app.get("/timings", (req, res) => {
    res.status(200).send(`
        <h1>College Canteen</h1>
        <h2>Serving Hours</h2>
        <p>Monday to Saturday: 8:00 AM - 6:00 PM</p>
    `);
});

// Q2: JSON responses

app.get("/dishes", (req, res) => {
    const category = req.query.category;

    if (category) {
        const filteredDishes = dishes.filter(
            dish => dish.category.toLowerCase() === category.toLowerCase()
        );

        return res.status(200).json(filteredDishes);
    }

    res.status(200).json(dishes);
});

app.get("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const dish = dishes.find(dish => dish.id === id);

    if (!dish) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    res.status(200).json(dish);
});

// Q3: Add a new dish

app.post("/dishes", (req, res) => {
    const { id, name, cuisine, category, price, quantityAvailable } = req.body;

    if (
        id === undefined || name === undefined || name === "" ||
        cuisine === undefined || category === undefined ||
        price === undefined || quantityAvailable === undefined ||
        !Number.isFinite(Number(price)) || Number(price) <= 0
    ) {
        return res.status(400).json({
            message: "Missing fields or invalid price"
        });
    }

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
        return res.status(400).json({
            message: "Invalid dish ID"
        });
    }

    if (dishes.some(dish => dish.id === Number(id))) {
        return res.status(409).json({
            message: "Dish ID already exists"
        });
    }

    const newDish = {
        id: Number(id),
        name,
        cuisine,
        category,
        price: Number(price),
        quantityAvailable: Number(quantityAvailable)
    };

    dishes.push(newDish);

    res.status(201).json({
        message: "Dish added successfully",
        dish: newDish
    });
});

// Update dish

app.put("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const dish = dishes.find(dish => dish.id === id);

    if (!dish) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    Object.assign(dish, updates);

    res.status(200).json({
        message: "Dish updated successfully",
        dish
    });
});

// Delete dish

app.delete("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = dishes.findIndex(dish => dish.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const deletedDish = dishes.splice(index, 1)[0];

    res.status(200).json({
        message: "Dish deleted successfully",
        dish: deletedDish
    });
});

// Unknown route handling

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling middleware

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});


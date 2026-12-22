// MT2 LAB EXAM - SET B
// Part B: MongoDB Queries
// Database: canteenDB
// Collection: dishes

use canteenDB

// Q5: Insert new Snacks dish
db.dishes.insertOne({
    id: 7,
    name: "Veg Sandwich",
    cuisine: "Western",
    category: "Snacks",
    price: 65,
    quantityAvailable: 30
});

// Display all Snacks dishes
db.dishes.find({ category: "Snacks" });


// Q6: Budget search (70 to 110)
db.dishes.find(
    { price: { $gte: 70, $lte: 110 } },
    { _id: 0, name: 1, price: 1 }
);


// Q7: Available Breakfast and Beverages
db.dishes.find({
    category: { $in: ["Breakfast", "Beverages"] },
    quantityAvailable: { $gt: 0 }
}).sort({ price: 1 });


// Q8: Increase price of all Snacks by 10
db.dishes.updateMany(
    { category: "Snacks" },
    { $inc: { price: 10 } }
);

// Add chef-special tag without duplicates
db.dishes.updateOne(
    { id: 3 },
    { $addToSet: { tags: "chef-special" } }
);


// Q9: End-of-day stock update using one bulkWrite()
db.dishes.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Cheese Sandwich",
                cuisine: "Western",
                category: "Snacks",
                price: 85,
                quantityAvailable: 20
            }
        }
    },
    {
        updateOne: {
            filter: { id: 5 },
            update: { $inc: { quantityAvailable: -5 } }
        }
    },
    {
        updateOne: {
            filter: { id: 15 },
            update: { $set: { price: 99 } },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: { quantityAvailable: 0 }
        }
    }
]);

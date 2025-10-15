// queries.js
// Run with: node queries.js
// Node.js version of your MongoDB Shell script

const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'plp_bookstore';
const collName = 'books';

async function main() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db(dbName);
    const books = db.collection(collName);

    // Helper: section header
    function sec(title) { console.log('\n--- ' + title + ' ---'); }

    // --- CRUD Operations ---
    sec('Find all books in genre Programming');
    console.log(await books.find({ genre: "Programming" }).toArray());

    sec('Find books published after 2010');
    console.log(await books.find({ published_year: { $gt: 2010 } }).toArray());

    sec('Find books by author James Clear');
    console.log(await books.find({ author: "James Clear" }).toArray());

    sec('Update price for "The Martian" to 17.00');
    const updateResult = await books.updateOne(
      { title: "The Martian" },
      { $set: { price: 17.00 } }
    );
    console.log('Modified count:', updateResult.modifiedCount);
    console.log(await books.findOne({ title: "The Martian" }));

    sec('Delete book titled "The Road"');
    const deleteResult = await books.deleteOne({ title: "The Road" });
    console.log('Deleted count:', deleteResult.deletedCount);

    // --- Advanced Queries ---
    sec('Books in stock AND published after 2010');
    console.log(await books.find({ in_stock: true, published_year: { $gt: 2010 } }).toArray());

    sec('Projection (title, author, price) for books in Programming');
    console.log(await books.find(
      { genre: "Programming" },
      { projection: { title: 1, author: 1, price: 1, _id: 0 } }
    ).toArray());

    sec('Sort by price ascending (limit 20)');
    console.log(await books.find({}, { projection: { title: 1, price: 1, _id: 0 } })
      .sort({ price: 1 }).limit(20).toArray());

    sec('Sort by price descending (limit 20)');
    console.log(await books.find({}, { projection: { title: 1, price: 1, _id: 0 } })
      .sort({ price: -1 }).limit(20).toArray());

    // Pagination example: 5 books per page, page 1
    const pageSize = 5;
    const page = 1;
    sec('Pagination example - page 1');
    console.log(await books.find({}, { projection: { title: 1, author: 1, price: 1, _id: 0 } })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .toArray());

    // --- Aggregation Pipelines ---
    sec('Aggregation: average price by genre');
    console.log(await books.aggregate([
      { $group: { _id: "$genre", avgPrice: { $avg: "$price" }, count: { $sum: 1 } } },
      { $project: { genre: "$_id", avgPrice: { $round: ["$avgPrice", 2] }, count: 1, _id: 0 } },
      { $sort: { avgPrice: -1 } }
    ]).toArray());

    sec('Aggregation: author with most books');
    console.log(await books.aggregate([
      { $group: { _id: "$author", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 1 },
      { $project: { author: "$_id", count: 1, _id: 0 } }
    ]).toArray());

    sec('Aggregation: group by publication decade');
    console.log(await books.aggregate([
      { $addFields: { decade: { $multiply: [{ $floor: { $divide: ["$published_year", 10] } }, 10] } } },
      { $group: { _id: "$decade", count: { $sum: 1 } } },
      { $project: { decade: "$_id", count: 1, _id: 0 } },
      { $sort: { decade: 1 } }
    ]).toArray());

    // --- Indexing ---
    sec('Create index on title');
    console.log(await books.createIndex({ title: 1 }, { name: "idx_title" }));

    sec('Create compound index on author + published_year');
    console.log(await books.createIndex({ author: 1, published_year: -1 }, { name: "idx_author_year" }));

    sec('Explain for find by title "Clean Code"');
    console.log(await books.find({ title: "Clean Code" }).explain("executionStats"));

    sec('Explain for author + year query');
    console.log(await books.find({ author: "Robert C. Martin", published_year: { $gte: 2000 } })
      .explain("executionStats"));

    sec('End of queries.js');

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

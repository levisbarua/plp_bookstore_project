// insert_books.js
// Usage:
//   MONGODB_URI="your_uri" node insert_books.js
// or just: node insert_books.js  (when using local mongodb://127.0.0.1:27017)

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = 'plp_bookstore';
const collName = 'books';

const sampleBooks = [
  { title: "The Silent Spring", author: "Rachel Carson", genre: "Environment", published_year: 1962, price: 12.99, in_stock: true, pages: 360, publisher: "Houghton Mifflin" },
  { title: "Clean Code", author: "Robert C. Martin", genre: "Programming", published_year: 2008, price: 34.50, in_stock: true, pages: 464, publisher: "Prentice Hall" },
  { title: "You Don't Know JS", author: "Kyle Simpson", genre: "Programming", published_year: 2015, price: 28.00, in_stock: false, pages: 278, publisher: "O'Reilly" },
  { title: "The Martian", author: "Andy Weir", genre: "Sci-Fi", published_year: 2011, price: 15.00, in_stock: true, pages: 384, publisher: "Crown" },
  { title: "Educated", author: "Tara Westover", genre: "Memoir", published_year: 2018, price: 18.99, in_stock: true, pages: 352, publisher: "Random House" },
  { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", published_year: 2018, price: 16.00, in_stock: true, pages: 320, publisher: "Avery" },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", genre: "Programming", published_year: 1999, price: 40.00, in_stock: true, pages: 352, publisher: "Addison-Wesley" },
  { title: "Never Split the Difference", author: "Chris Voss", genre: "Business", published_year: 2016, price: 14.95, in_stock: false, pages: 288, publisher: "HarperBusiness" },
  { title: "The Road", author: "Cormac McCarthy", genre: "Fiction", published_year: 2006, price: 11.99, in_stock: true, pages: 287, publisher: "Vintage" },
  { title: "Deep Work", author: "Cal Newport", genre: "Productivity", published_year: 2016, price: 17.50, in_stock: true, pages: 304, publisher: "Grand Central" }
];

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('Connected to', uri);
    const db = client.db(dbName);
    const coll = db.collection(collName);

    // Optionally clear the collection first (uncomment if you want clean start)
    // await coll.deleteMany({});
    // console.log('Cleared existing documents');

    const result = await coll.insertMany(sampleBooks);
    console.log(`Inserted ${result.insertedCount} documents into ${dbName}.${collName}`);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.close();
  }
}

main();

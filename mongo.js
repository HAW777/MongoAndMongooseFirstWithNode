//With Mongo Native Driver 
//Created new Database moviesDB and new collection(table) movies
import { MongoClient } from "mongodb";

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function run() {
  try {
    await client.connect();
    const db = client.db("moviesDB");
    const movies = db.collection("movies");

    //1. Insert the Data to collection movies
    const mvs = [
      { title: "Tom And Jerry", year: 1940 },
      { title: "Mr Bean", year: 1990 },
      { title: "Breaking Bad", year: 2008 },
    ];
    //const result=await movies.insertMany(mvs);
    console.log("Movies inserted!");

    // 2. READ / FIND ALL DATA SECTION
    //const allMovies = await movies.find({}).toArray();
    console.log("All Movies:", allMovies);

    await db.command({ ping: 1 });
    console.log("Connected to moviesDB!");
  } finally {
    await client.close();
  }
}
run().catch(console.error);

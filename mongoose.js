//With Mongoose
//Connection with MongoDB and if fruitsDB already created connected and if not created new DB of name will create
//ES6 version Created new database fruitsDB and new collections(tables) fruits and people
import { mongoose } from "mongoose";

mongoose.connect("mongodb://localhost:27017/fruitsDB");

//Create new collection with Schema and Model and insert new data into the collection
//New Schema for Fruit Collection
const fruitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Should put name for the specific fruit!"],
  },
  rating: {
    type: Number,
    min: 1,
    max: 10,
  },
  review: String,
});
//New Fruit model and fruits collection creating by new Schema
const Fruit = mongoose.model("Fruit", fruitSchema);

//Create new data using Fruit Model
const fruit1 = new Fruit({
  name: "Banana",
  rating: 7,
  review: "Good Energy",
});

//insert new data into fruits collection
//fruit.save();

//People Collection
const peopleSchema = new mongoose.Schema({
  name: String,
  age: Number,
  favouriteFood: fruitSchema,
});
const People = mongoose.model("Person", peopleSchema);
const person = new People({
  name: "Cristiano Ronaldo",
  age: 41,
});
//person.save();

//And then insert More datas to collection at Once-by Model.insertMany([],callback fun)
const person1 = new People({
  name: "Bellingham",
  age: 23,
});
const person2 = new People({
  name: "Musiala",
  age: 23,
});
const person3 = new People({
  name: "Htet Aung Win",
  age: 23,
});

// try {
//   await People.insertMany([person1, person2, person3]);
//   console.log("Successfully saved all the persons to the DB");
// } catch (err) {
//   console.log(err);
// }

//Mongoose stopped accepting callback funs in 2026 modern version
//Reading from db with Mongoose
People.find({})
  .then((persons) => {
    persons.forEach((person) => {
      console.log(person.name);
    });
  })
  .catch((err) => {
    console.log(err);
  });

//To check validations min,max of rating and name field required
const fruit2 = new Fruit({
  name: "Siuuu",
  rating: 10,
  review: "Very good!!!!!",
});
//fruit2.save();

//Update the existed data and If the data have name not have name will included and if have name before, it will change to the new given name
// Fruit.updateOne({ _id: "6a6ee9d90dd3aa007fc3cae9" }, { name: "Avocado" })
//   .then(() => {
//     console.log("Successfully updated!");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

//Delete the existed data
// Fruit.deleteOne({name:"Siuuu"})
// .then(()=>{
//     console.log("Deleted the selected specific fruit");
// })
// .catch((err)=>{
//     console.log(err);
// });

//Establishing relationships and embedding documents E.g If a person have favourite Fruit
const fruit3 = new Fruit({
  name: "Orange",
  rating: 8,
  review: "Worth to eat!",
});
const vegetarian = new People({
  name: "Steve Jobs",
  age: 43,
  favouriteFood: fruit3,
});

//vegetarian.save();
//mongoose.connection.close();

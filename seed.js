const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('./models/course'); 

// Dummy Admin ID validation pass karne ke liye
const dummyAdminId = new mongoose.Types.ObjectId();

const newCourses = [
  {
    title: "Generative AI Masterclass",
    description: "Master LLMs, Prompt Engineering, and build crazy AI apps using LangChain and OpenAI.",
    price: 4999,
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780efad99a",
    creatorId: dummyAdminId
  },
  {
    title: "AI & Machine Learning Complete Blueprint",
    description: "Learn Python, Supervised/Unsupervised Learning, Neural Networks, and Deep Learning from scratch.",
    price: 5999,
    imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    creatorId: dummyAdminId
  },
  {
    title: "Data Science & Advanced Analytics",
    description: "Dive deep into Pandas, NumPy, Data Visualization, Predictive Modeling, and SQL.",
    price: 3999,
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    creatorId: dummyAdminId
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Course.insertMany(newCourses);
    console.log("GenAI, AIML, and Data Science courses added successfully!");
    process.exit();
  })
  .catch(err => {
    console.error("Error seeding data:", err);
    process.exit(1);
  });
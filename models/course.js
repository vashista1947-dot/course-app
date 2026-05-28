const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    creatorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

module.exports = mongoose.model('Course' , courseSchema) ; // mongoose.model('Course', courseSchema) : Compiles your blueprint (courseSchema) into a working model named 'Course'

// module.exports: Exposes this model so you can import and use it in your route files to create, read, update, or delete courses.
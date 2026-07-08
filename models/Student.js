const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    // Fixed Core Fields - Standardized for every student
    core: {
        name: {
            type: String,
            required: [true, 'Student name is required'],
            trim: true
        },
        age: {
            type: Number,
            required: [true, 'Student age is required'],
            min: [1, 'Age must be valid']
        },
        place: {
            type: String,
            required: [true, 'Place/Location is required'],
            trim: true
        }
    },
    
    // Quick toggle for the most common conditional rendering
    hasHostel: {
        type: Boolean,
        default: false
    },
    
    // The Dynamic Bucket - Accepts any unpredictable JSON structure
    dynamicAttributes: {
        type: mongoose.Schema.Types.Mixed,
        default: {} 
    }
}, {
    timestamps: true, // Automatically adds createdAt and updatedAt tracking
    minimize: false   // Prevents Mongoose from stripping out empty dynamicAttributes objects
});

// Optional: Add an index if you plan to search heavily by name
studentSchema.index({ 'core.name': 1 });

module.exports = mongoose.model('Student', studentSchema);
const Student = require('../models/Student')
exports.Home = async (req, res) => {
  try {
    // 1. Fetch all students from MongoDB
    const students = await Student.find().lean();
    
    // 2. Calculate Dashboard Metrics
    const totalStudents = students.length;
    const hostelCount = students.filter(s => s.hasHostel).length;
    
    // Count all unique custom keys currently used across the entire class
    const uniqueKeys = new Set();
    students.forEach(student => {
      if (student.dynamicAttributes) {
        Object.keys(student.dynamicAttributes).forEach(key => uniqueKeys.add(key));
      }
    });

    // 3. Render the view and pass the data packages
    res.render('home', {
      students: students,
      stats: {
        totalStudents: totalStudents,
        hostelCount: hostelCount,
        uniqueAttributesCount: uniqueKeys.size
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
}

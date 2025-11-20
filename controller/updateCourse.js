import CourseModel from "../models/courseModel.js";

const updateCourse = async (req,res) => {
    try {
          const { id } = req.params;
    const updates = req.body;

    const updated = await CourseModel.findByIdAndUpdate(id, updates, {
      new: true,
    });
    if (!updated) return res.status(404).json({ error: "Course not found" });

    res.status(200).json(updated);  
    } catch (error) {
        console.error(error);
        res.status(500).json({error:"Internal server error"}) 
    }
};

export default updateCourse;
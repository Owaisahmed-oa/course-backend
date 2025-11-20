import CourseModel from "../models/courseModel.js";

const deleteCourse = async (req,res) => {
    try {
        const {id} = req.params;

        const deleted = await CourseModel.findByIdAndDelete(id);
        if(!deleted) res.status(400).json({error:"Course not found"});

    res.status(200).json({ message: "Course deleted successfully" });
        
        
    } catch (error) {
        console.error(error);
        res.status(500).json({error:"Internal server error"}) 
    }
    
};

export default deleteCourse;
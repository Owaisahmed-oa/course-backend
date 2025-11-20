import CourseModel from "../models/courseModel.js";

const getCourseBySlug = async (req,res) => {
    try {
        const {slug} = req.params;

        const course = await CourseModel.findOne({slug});
        if(!course) return res.status(404).json({error:"Course not found"});

        res.status(200).json(course);
    } catch (error) {
        console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
    }
    
};

export default getCourseBySlug;
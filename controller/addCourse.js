import CourseModel from "../models/courseModel.js";

const addCourse = async (req,res) => {
    try {
        const {title,slug,description,thumbnailUrl,category,level,tags}=req.body;

        const existing = await CourseModel.findOne({slug});
        
        if(existing)
            return res.status(400).json({error:"Course with this slug already exists"});

        const course = await CourseModel.create({
            title,slug,description,thumbnailUrl,category,level,tags
        });
        res.status(200).json(course);
    } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export default addCourse;
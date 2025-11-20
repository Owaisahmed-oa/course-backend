import CourseModel from "../models/courseModel.js"

const getAllCourses = async(req,res) =>{

try {
    const courses = await CourseModel.find()
    return res.status(200).json(courses)
} catch (error) {
    console.error("Error in get all coures",error.message)
    res.status(500).json({error:error.message})
}

}

export default getAllCourses;
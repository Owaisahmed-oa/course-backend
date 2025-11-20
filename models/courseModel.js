import mongoose from "mongoose";

const {Schema} = mongoose;

const courseSchema = new Schema(
    {
        title:{type:String,required:true},
        slug:{type:String,required:true},
        description:{type:String},
        thumbnailUrl:{type:String},
        Category:{type:String},
        level:{type:String,enum:["beginner","intermediate","advanced"]},
        tags:{type:String},
        isPublished:{type:Boolean,default:false},
    }
);

const CourseModel = mongoose.model("course", courseSchema);

export default CourseModel;
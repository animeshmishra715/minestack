import mongoose from "mongoose"

const userSchema= new moogoose.Schema(
    {
        username:{
            type:String,
            required:true,
            unique: true,
            lowercase: true,

        },//we can define "String" here also,but we have done it by an object
        email:{
            type:String,
            required: [true,"email is required"],
            unique:true,
        },
        password:String,
        isActive: Boolean
    },{timestamps: true}
)

export const user=mongoose.model("user",userSchema)

//when we give model to database of mongodb its name will become pural


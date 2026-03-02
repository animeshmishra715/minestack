import mongoose from "mongoose"
const todoSchema= new mongoose.Schema(
    {
        content:{
            type:String,
            require:true,
        },
        complete:{
            type:Boolean,
            defaults:false,
        },
        createdBy:{ //
            type: mongoose.Schema.Types.ObjectId,
            ref:"user"//name under the model
        },
        subtodo:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"subtodo"
            }
        ]//Array of subtodos
    },{timestamps:true})

export const todo = mongoose.model("todo",todoSchema)//model ask two question from us what name in db and at basis i make schema
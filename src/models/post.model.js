const mongoose=require('mongoose')


const PostSchema=new mongoose.Schema({
    image: String,
    caption: String,
})

const postModel=mongoose.model("post",PostSchema)// in that post is a collection name

module.exports=postModel;


const knex = require("../models/knex");
const postModel = require("../models/post");
const bcrypt = require("bcryptjs");

const create_user = async (req, res, next) => {
  const { fullname, username, password, email } = req.body;
  const post = await postModel.create({
    
    fullname:fullname,
    username:username,
    password:password,
    email:email
        
    // title:title,
    // content:content
  })

  return res.send({
    message : "Success",
    data: post
  });
}

const encryptPassword = async (req,res,next) =>{
  const {password} = req.body;
  const hashedPassword = await bcrypt.hash (password,10);

  return res.send({
    message : "Success",
    data: hashedPassword
  });
}
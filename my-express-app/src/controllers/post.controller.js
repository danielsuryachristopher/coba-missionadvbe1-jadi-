
const knex = require("../models/knex");
const postModel = require("../models/post");
const bcrypt = require("bcryptjs");

const create = async (req, res, next) => {
  const { title, content } = req.body;
  const post = await postModel.create({
    title:title,
    content:content
  })

  return res.send({
    message : "Success",
    data: post
  });
}


const index = async (_req, res, _next) => {
  console.log("masuk ke contoller post index");
  const post = await knex.select("*").from("posts");
  return res.send({
    message: "Success",
    data: post,
  });
}
const getById = async (req, res, _next) => {
  const { id } = req.params;
  const post = await knex.select("*").from("posts").where({ id: id }).first();
  return res.send({
    message: "Berhasil",
    data: post,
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


module.exports = {
  index,
  getById,
  create,
  encryptPassword

};

// const index = async (_req, res, _next) => {
//   const post = await knex.select("*").from("posts");
//   return res.send({
//     message: "Success",
//     data: post,
//   });
// }
// const getById = async (req, res, _next) => {
//   const { id } = req.params;
//   const post = await knex.select("*").from("posts").where({ id: id }).first();
//   return res.send({
//     message: "Berhasil",
//     data: post,
//   });
// }

// // const index = async (_req, res) => {
// //   const data = await knex("posts").select("id", "title", "content");
// //   return res.send({ message: "Success", data });
// // };

// // const getById = async (req, res) => {
// //   const data = await knex("posts").where({ id: req.params.id }).first();
// //   return res.send({ message: "Berhasil", data });
// // };

// const deleteIndex = async (_req, res) => {
//   const data = await knex("posts").del();
//   return res.send({ message: 
//     "Success Delete All", data });
// };

// const deleteGetById = async (req, res) => {
//   const data = await knex("posts").where({ id: req.params.id }).del();
//   return res.send({ message: "Berhasil", data });
// };

// const updateIndex = async (req, res) => {
//   const data = await knex("posts").update(req.body);
//   return res.send({ message: "Success Update All", data });
// };

// const updateGetById = async (req, res) => {
//   const data = await knex("posts").where({ id: req.params.id }).update(req.body);
//   return res.send({ message: "Berhasil", data });
// };

// const putIndex = async (req, res) => {
//   const data = await knex("posts").update(req.body);
//   return res.send({ message: "Success Update All", data });
// };

// const putGetById = async (req, res) => {
//   const data = await knex("posts").where({ id: req.params.id }).update(req.body);
//   return res.send({ message: "Berhasil", data });
// };

// const create = async (req, res) => {
//   const data = await knex("posts").insert(req.body);
//   return res.send({ message: "Success Create Data", data });
// };



const knex = require("../models/knex");

const sendResponse = (res, status, message, data = null) => {
  return res.status(status).json({ message, data });
};

// GET: Ambil semua data
const index = async (_req, res) => {
  try {
    const posts = await knex("posts").select("*");
    return sendResponse(res, 200, "Success fetch all posts", posts);
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

// GET: Ambil satu data berdasarkan ID
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await knex("posts").where({ id }).first();

    if (!post) return sendResponse(res, 404, "Post not found");

    return sendResponse(res, 200, "Success fetch post", post);
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

// POST: Buat data baru
const create = async (req, res) => {
  try {
    const [id] = await knex("posts").insert(req.body);
    return sendResponse(res, 201, "Success create post", { id, ...req.body });
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

// PATCH/PUT: Update data berdasarkan ID
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await knex("posts").where({ id }).update(req.body);

    if (!affectedRows) return sendResponse(res, 404, "Post not found or no changes made");

    return sendResponse(res, 200, "Success update post");
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

// DELETE: Hapus data berdasarkan ID
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await knex("posts").where({ id }).del();

    if (!affectedRows) return sendResponse(res, 404, "Post not found");

    return sendResponse(res, 200, "Success delete post");
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

// DELETE: Hapus semua data (Gunakan dengan hati-hati!)
const removeAll = async (_req, res) => {
  try {
    await knex("posts").del();
    return sendResponse(res, 200, "Success delete all posts");
  } catch (error) {
    return sendResponse(res, 500, error.message);
  }
};

module.exports = {
  index,
  getById,
  create,
  update,
  remove,
  removeAll
};

// const knex = require("../models/knex");
// const postModel = require("../models/post");
// const bcrypt = require("bcryptjs");


// const index = async (_req, res, _next) => {
//   console.log("masuk ke contoller post index");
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



// module.exports = {
//   index,
//   create,
//   getById,
//   deleteIndex,
//   deleteGetById,
//   updateIndex,
//   updateGetById,
//   putIndex,
//   putGetById,
//   //encryptPassword
// };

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



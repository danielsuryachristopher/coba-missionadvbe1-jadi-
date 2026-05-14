

const express = require("express");
const router = express.Router();

const {
    index,
    getById,
    create,
    update,
    remove,
    removeAll
} = require("../controllers/post.controller.js");

// GET: Ambil semua data & Ambil berdasarkan ID
router.get("/", index);          // GET /posts
router.get("/:id", getById);     // GET /posts/:id

// POST: Tambah data baru
router.post("/", create);        // POST /posts

// PATCH/PUT: Update data (Idempotent)n
router.patch("/:id", update);    // PATCH /posts/:id
router.put("/:id", update);      // PUT /posts/:id

// DELETE: Hapus satu data atau semua
router.delete("/all", removeAll); // DELETE /posts/all (Hati-hati!)
router.delete("/:id", remove);    // DELETE /posts/:id

module.exports = router;

// const express = require("express");

// const router = express.Router(); // buat endpoint

// const {
//     index,
//     getById,
//     create,
//     update,
//     remove,
//     removeAll
// }
//     = require("../controllers/post.controller.js");

// router.get("/all", index);
// router.get("/:id", getById);
// router.post("/", create)

// router.post("/course", create);

// router.delete("/course", deleteIndex);
// router.delete("/course/:id", deleteGetById);

// router.patch("/course", updateIndex);
// router.patch("/course/:id", updateGetById);

// router.put("/course", putIndex);
// router.put("/course/:id", putGetById);

// //router.post ("/encrypt-password", encryptPassword);

// module.exports = router;

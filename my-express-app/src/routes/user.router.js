




const express = require("express");
const router = express.Router();

// Import middleware autentikasi (image_b101f4.png & image_b11878.png)
const authMiddleware = require("../middlewares/authenticate.js");

// Import controller yang sudah diperbarui
const { 
    register, 
    login,
    verifyEmail,
    getAllData,
    uploadImage,
    upload, // Middleware multer dari controller
    getProfile
} = require("../controllers/user.controller.js");

/**
 * PUBLIC ROUTES
 * Endpoint yang bisa diakses tanpa token
 */

// 1. Register User (image_b11fc4.png & image_b09cfc.png)
router.post("/register", register);

// 2. Login User (image_b11fa1.png & image_b118dc.png)
router.post("/login", login);

// 3. Verifikasi Email (Langkah Keenam - image_b09cfc.png & image_b09c9b.png)
router.get("/verify-email", verifyEmail);


//Endpoint yang membutuhkan verifikasi token
 
// Get Data dengan Query Params: Filter, Sort, & Search (image_b0a3a4.png & image_b09c9b.png)
// Endpoint: /course (sesuai referensi tabel)
router.get("/course", authMiddleware.verifyToken, getAllData);

// 5. Upload Image menggunakan Multer
// Payload: file
router.post("/upload", authMiddleware.verifyToken, upload.single('file'), uploadImage);

// 6. Contoh Profile User
router.get("/me", authMiddleware.verifyToken, getProfile);

module.exports = router;


// const express = require("express");
// const router = express.Router();

// // Import middleware autentikasi (Langkah Keempat - image_b101f4.png)
// const authMiddleware = require("../middlewares/authenticate.js");

// // Import controller
// const { 
//     register, 
//     login,
//     getProfile // Contoh endpoint yang butuh login
// } = require("../controllers/post.controller.js");

// /**
//  * PUBLIC ROUTES
//  * Endpoint ini tidak butuh token (Register & Login)
//  */
// router.post("/register", register);
// router.post("/login", login);

// /**
//  * PROTECTED ROUTES
//  * Sesuai image_b101f4.png, tambahkan middleware di antara route dan controller.
//  */
// // Contoh: Mengambil data profil user yang sedang login
// router.get("/me", authMiddleware.verifyToken, getProfile);

// module.exports = router;






// const express = require ("express");

// const router = express.Router(); // buat endpoint

// const { 
//     create_user,
//     encryptPassword
//     } 
//     = require ("../controllers/post.controller.js");

// router.get ("/create_user", create_user);
// router.post ("/encrypt-password", encryptPassword);

// // router.post ("/course", create);

// // router.delete ("/course", deleteIndex);
// // router.delete ("/course/:id", deleteGetById);

// // router.patch ("/course", updateIndex);
// // router.patch ("/course/:id", updateGetById);

// // router.put ("/course", putIndex);
// // router.put ("/course/:id", putGetById);

// module.exports = router;
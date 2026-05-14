










const knex = require("../models/knex");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer"); 
const { v4: uuidv4 } = require("uuid"); 
const multer = require("multer");
const path = require("path");

const JWT_SECRET = process.env.JWT_SECRET || "kode_rahasia_anda";

// --- KONFIGURASI MULTER ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage: storage });

// --- HELPER SEND EMAIL ---
const sendMail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: '"EduCourse App" <no-reply@educourse.com>',
    to: email,
    subject: "Verifikasi Akun Anda",
    text: `Klik link ini untuk verifikasi: http://localhost:3000/api/users/verify-email?token=${token}`,
  };

  return transporter.sendMail(mailOptions);
};

// --- CONTROLLERS ---

const register = async (req, res) => {
  try {
    const { fullname, username, password, email } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const verificationToken = uuidv4();

    const [userId] = await knex("users").insert({
      fullname,
      username,
      email,
      password: hashedPassword,
      verification_token: verificationToken,
      is_verified: false,
    });

    await sendMail(email, verificationToken);

    return res.status(201).json({
      message: "Success Register User. Please check your email for verification.",
      data: { id: userId, email }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    const user = await knex("users").where({ verification_token: token }).first();

    if (!user) {
      return res.status(400).json({ message: "Invalid Verification Token" });
    }

    await knex("users").where({ id: user.id }).update({
      is_verified: true,
      verification_token: null 
    });

    return res.status(200).json({ message: "Email Verified Successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await knex("users").where({ email }).first();

    if (!user) return res.status(404).json({ message: "User not found" });
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    if (!user.is_verified) return res.status(401).json({ message: "Please verify your email first" });

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1d" });

    return res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    
    return res.status(200).json({
      message: "Image uploaded successfully",
      file: req.file.filename
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await knex("users").where({ id: req.user.id }).first();
    if (!user) return res.status(404).json({ message: "User not found" });

    const { password, verification_token, ...userData } = user;
    return res.status(200).json({ data: userData });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getAllData = async (req, res) => {
    try {
        const data = await knex("users").select("id", "fullname", "username", "email");
        return res.status(200).json({ data });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
  register,
  login,
  verifyEmail,
  getAllData,
  uploadImage,
  upload, 
  getProfile
};




// const knex = require("../models/knex");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const nodemailer = require("nodemailer"); 
// const { v4: uuidv4 } = require("uuid"); 
// const multer = require("multer");
// const path = require("path");

// const JWT_SECRET = process.env.JWT_SECRET || "kode_rahasia_anda";

// // --- KONFIGURASI MULTER (Langkah Ketujuh: image_b09cda.png) ---
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // Folder destination ke 'uploads/'
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });
// const upload = multer({ storage: storage });

// // --- HELPER SEND EMAIL (Poin 6 image_b09cfc.png) ---
// const sendMail = async (email, token) => {
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const mailOptions = {
//     from: '"EduCourse App" <no-reply@educourse.com>',
//     to: email,
//     subject: "Verifikasi Akun Anda",
//     text: `Klik link ini untuk verifikasi: http://localhost:3000/verify-email?token=${token}`,
//   };

//   return transporter.sendMail(mailOptions);
// };

// // --- CONTROLLERS ---

// const register = async (req, res) => {
//   try {
//     const { fullname, username, password, email } = req.body;
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // Poin 4 & 5 image_b09cfc.png: Generate unique token & simpan ke DB
//     const verificationToken = uuidv4();

//     const [userId] = await knex("users").insert({
//       fullname,
//       username,
//       email,
//       password: hashedPassword,
//       verification_token: verificationToken, // Field baru (Poin 3)
//       is_verified: false,
//     });

//     // Jalankan program pengirim email
//     await sendMail(email, verificationToken);

//     return res.status(201).json({
//       message: "Success Register User. Please check your email for verification.",
//       data: { id: userId, email }
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * Endpoint: GET /verify-email
//  */
// const verifyEmail = async (req, res) => {
//   try {
//     const { token } = req.query; // Mengirimkan parameter token

//     const user = await knex("users").where({ verification_token: token }).first();

//     if (!user) {
//       return res.status(400).json({ message: "Invalid Verification Token" }); // Poin 7
//     }

//     await knex("users").where({ id: user.id }).update({
//       is_verified: true,
//       verification_token: null // Hapus token setelah berhasil
//     });

//     return res.status(200).json({ message: "Email Verified Successfully" }); // Poin 8
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * Endpoint: POST /upload
//  */
// const uploadImage = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No file uploaded" });
//     }
//     return res.status(200).json({
//       message: "Image uploaded successfully",
//       file: req.file.filename
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// // --- FUNGSI LOGIN & GETALLDATA TETAP SAMA ---
// const login = async (req, res) => { /* ... kode lama ... */ };
// const getAllData = async (req, res) => { /* ... kode lama ... */ };

// module.exports = {
//   register,
//   login,
//   verifyEmail,
//   getAllData,
//   uploadImage,
//     upload, // Ekspor middleware multer untuk route
//     getProfile
// };






// const knex = require("../models/knex");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// const JWT_SECRET = process.env.JWT_SECRET || "kode_rahasia_anda";

// const register = async (req, res) => {
//   try {
//     const { fullname, username, password, email } = req.body;

//     // Mengenkripsi password menggunakan library bcrypt sebelum disimpan
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     // Perintah INSERT ke database menggunakan password yang sudah aman
//     const [userId] = await knex("users").insert({
//       fullname,
//       username,
//       email,
//       password: hashedPassword,
//     });

//     return res.status(201).json({
//       message: "Success Register User",
//       data: { id: userId, fullname, username, email }
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // 1. Memeriksa keberadaan user berdasarkan email
//     const user = await knex("users").where({ email }).first();

//     // Jika tidak ditemukan, beri status kode yang sesuai (401 Unauthorized)
//     if (!user) {
//       return res.status(401).json({ message: "Email atau password yang dimasukkan salah" });
//     }

//     // 2. Memeriksa kecocokan password menggunakan bcrypt.compare
//     const isPasswordMatch = await bcrypt.compare(password, user.password);

//     if (!isPasswordMatch) {
//       return res.status(401).json({ message: "Email atau password yang dimasukkan salah" });
//     }

//     // 3. Jika sesuai, buat token menggunakan jsonwebtoken
//     const token = jwt.sign(
//       { id: user.id, email: user.email },
//       JWT_SECRET,
//       { expiresIn: "1h" }
//     );

//     // 4. Berikan respon berhasil dan sampaikan token kepada user
//     return res.status(200).json({
//       message: "Berhasil login",
//       token: token
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   register,
//   login
// };

// const knex = require("../models/knex");
// const postModel = require("../models/post");
// const bcrypt = require("bcryptjs");

// const create_user = async (req, res, next) => {
//   const { fullname, username, password, email } = req.body;
//   const post = await postModel.create({
//     fullname:fullname,
//     username:username,
//     password:password,
//     email:email
//   })

//   return res.send({
//     message : "Success",
//     data: post
//   });
// }

// const encryptPassword = async (req,res,next) =>{
//   const {password} = req.body;
//   const hashedPassword = await bcrypt.hash (password,10);

//   return res.send({
//     message : "Success",
//     data: hashedPassword
//   });
// }
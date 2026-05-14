










const express = require("express");
const path = require("path"); // Tambahkan path
const app = express();
const port = 3000;

const postRouter = require('./routes/post.router');
const userRouter = require('./routes/user.router');

// 1. Parsing Data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Akses Folder Uploads (Agar gambar bisa dibuka di browser)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get('/sapaan', (req, res) => {
  res.send("hello, world");
});

// 3. Routing Users
app.use("/api/users", (req, res, next) => {
  console.log("Request masuk ke API Users");
  next();
}, userRouter);

// 4. Routing Posts
app.use("/api/posts", (req, res, next) => {
  console.log("Request masuk ke API Posts");
  next();
}, postRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});





// const express = require("express");
// const app = express();
// const port = 3000;
// const postRouter = require ('./routes/post.router');
// const userRouter = require ('./routes/user.router');

// app.use(express.json());
// app.get('/sapaan', (req,res) => {
//   res.send ("hello, world")
// }
// )

// app.use ("/api/posts", (req, res, next) => {

//   console.log("masuk ke api/post");
//   next();
// }, postRouter);


// app.use ("/api/users", (req, res, next) => {

//   console.log("masuk ke api/post");
//   next();
// }, userRouter);


// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })


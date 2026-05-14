const express = require("express");
const app = express();
const port = 3000;
const postRouter = require ('./routes/post.router');

app.use(express.json());
app.get('/sapaan', (req,res) => {
  res.send ("hello, world")
}
)

app.use ("/api/posts", (req, res, next) => {

  console.log("masuk ke api/post");
  next();
}, postRouter);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


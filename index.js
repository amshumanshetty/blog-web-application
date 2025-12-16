import express from "express";

const app = express();
const port = 3000;
let blogList=[];

app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.render("index.ejs");
})

app.get("/blog",(req,res)=>{
    res.render("blogs.ejs",{blogs: blogList});
})

app.post("/blog",(req,res)=>{
    const newBlog={
    id:blogList.length+1,
    title: req.body.title,
    content: req.body.content,
    };
    blogList.push(newBlog);
    res.redirect("/blog");
})

app.get("/manage",(req,res)=>{
    res.render("manage.ejs",{blogs:blogList});
})

app.post("/blog/delete", (req, res) => {
  const blogId = parseInt(req.body.id);
  blogList = blogList.filter(blog => blog.id !== blogId);
  res.redirect("/manage");
});

app.post("/blog/edit", (req, res) => {
  const blogId = parseInt(req.body.id);
  const blog = blogList.find(b => b.id === blogId);
  if (blog) {
    blog.title = req.body.title;
    blog.content = req.body.content;
  }
  res.redirect("/manage");
});


app.use(express.static("public"));

app.listen(port,()=>{
    console.log("App running on port 3000");
})

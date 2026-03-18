// const port = 4000;
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const multer = require("multer");
// const path = require("path");
// const cors = require("cors");

// app.use(express.json());
// app.use(cors());

// // MongoDB Connection
// mongoose.connect("mongodb+srv://vinosuma:vino@cluster0.tsv8lbk.mongodb.net/shop")
// .then(()=>console.log("MongoDB Connected"))
// .catch((err)=>console.log(err));

// // API Test
// app.get("/",(req,res)=>{
//      res.send("Express App is Running");
// });

// app.get("/test", (req,res)=>{
//   res.send("API working");
// });

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "upload/images");
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + "-" + file.originalname);
//   }
// });

// const upload = multer({ storage: storage });



// // Static Folder
// app.use('/image',express.static('upload/images'));

// app.post("/upload", upload.single("image"), (req, res) => {

//   if (!req.file) {
//     return res.status(400).json({ error: "No file uploaded" });
//   }

//   console.log(req.file);

//   res.json({
//     success: 1,
//     image_url: `http://localhost:${port}/image/${req.file.filename}`
//   });
// });
// //schema

// const Product = mongoose.model("Product", {
//     id:{
//         type:Number,
//         required:true,
//     },
//     name:{
//         type:String,
//         required:true,
//     },
    
//     image:{
//         type:String,
//         required:true,
//     },
//     category:{
//         type:String,
//         required:true,
//     },
//     new_price:{
//         type:Number,
//         required:true,
//     },
//      old_price:{
//         type:Number,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     avilable:{       
//         type:Boolean,
//         default:true,
//     }
// })

// app.post('/addproduct', async(req,res)=>{
//     const product = new Product({
//         id:req.body.id,
//         name:req.body.name,
//         image:req.body.image,
//         category:req.body.category,
//         new_price:req.body.new_price,
//         old_price:req.body.old_price,
//     });

//     console.log(product);
//     await product.save();
//     console.log("saved");
//     res.json({
//         success:true,
//         name:req.body.name,
//     })
// })
// app.listen(port,()=>{
//     console.log("Server Running on port " + port)
// });


// const port = 4000;
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const multer = require("multer");
// const cors = require("cors");

// app.use(express.json());
// app.use(cors());

// // MongoDB
// mongoose.connect(
//   "mongodb+srv://vinosuma:vino@cluster0.tsv8lbk.mongodb.net/shop?retryWrites=true&w=majority",
//   {
//     serverSelectionTimeoutMS: 5000
//   }
// )
// .then(() => {
//   console.log("✅ MongoDB Connected");
// })
// .catch((err) => {
//   console.log("❌ MongoDB Connection Failed");
//   console.log(err.message);
// });

// // Test API
// app.get("/",(req,res)=>{
//     res.send("Server Running");
// });

// // Multer Storage
// const storage = multer.diskStorage({
//   destination: function(req,file,cb){
//     cb(null,"upload/images")
//   },
//   filename: function(req,file,cb){
//     cb(null,Date.now()+"-"+file.originalname)
//   }
// });

// const upload = multer({storage:storage});

// // Static folder
// app.use("/image",express.static("upload/images"));

// // Upload API
// app.post("/upload",upload.single("image"),(req,res)=>{
//     if(!req.file){
//         return res.status(400).json({error:"File not uploaded"})
//     }

//     res.json({
//         success:1,
//         image_url:`http://localhost:${port}/image/${req.file.filename}`
//     })
// });
// // schema

// const Product = mongoose.model("Product", {
//     id:{
//         type:Number,
//         required:true,
//     },
//     name:{
//         type:String,
//         required:true,
//     },
    
//     image:{
//         type:String,
//         required:true,
//     },
//     category:{
//         type:String,
//         required:true,
//     },
//     new_price:{
//         type:Number,
//         required:true,
//     },
//      old_price:{
//         type:Number,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     avilable:{       
//         type:Boolean,
//         default:true,
//     }
// })

// app.post('/addproduct', async(req,res)=>{
//     const product = new Product({
//         id:req.body.id,
//         name:req.body.name,
//         image:req.body.image,
//         category:req.body.category,
//         new_price:req.body.new_price,
//         old_price:req.body.old_price,
//     });

//     console.log(product);
//     await product.save();
//     console.log("saved");
//     res.json({
//         success:true,
//         name:req.body.name,
//     })
// })

// // Start Server
// app.listen(port,()=>{
//     console.log("Server Running on port "+port)
// });

const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");

app.use(express.json());
app.use(cors());


// MongoDB Connection
mongoose.connect(
"mongodb+srv://vinosuma:vino@cluster0.tsv8lbk.mongodb.net/shop?retryWrites=true&w=majority"
)
.then(()=>{
    console.log("✅ MongoDB Connected");
})
.catch((err)=>{
    console.log("❌ MongoDB Connection Failed");
    console.log(err);
});


// Test API
app.get("/",(req,res)=>{
    res.send("Server Running");
});


// Multer Storage
const storage = multer.diskStorage({
  destination: function(req,file,cb){
    cb(null,"upload/images");
  },
  filename: function(req,file,cb){
    cb(null,Date.now()+"-"+file.originalname);
  }
});

const upload = multer({storage:storage});


// Static Folder
app.use("/images",express.static("upload/images"));


// Upload Image API
app.post("/upload",upload.single("image"),(req,res)=>{

    if(!req.file){
        return res.status(400).json({error:"File not uploaded"});
    }

    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    });

});


// Product Schema
const Product = mongoose.model("Product",{

    name:{
        type:String,
        required:true
    },

    image:{
        type:String,
        required:true
    },

    category:{
        type:String,
        required:true
    },

    new_price:{
        type:Number,
        required:true
    },

    old_price:{
        type:Number,
        required:true
    },

    date:{
        type:Date,
        default:Date.now
    },

    available:{
        type:Boolean,
        default:true
    }

});


// Add Product API
app.post('/addproduct', async(req,res)=>{

    let products = await Product.find({});
    let id;

    if(products.length>0){
        let last_product = products.slice(-1)[0];
        id = last_product.id + 1;
    }else{
        id = 1;
    }

    const product = new Product({
        id:id,
        name:req.body.name,
        image:req.body.image,
        category:req.body.category,
        new_price:req.body.new_price,
        old_price:req.body.old_price
    });

    await product.save();

    console.log("Product Saved");

    res.json({
        success:true,
        name:req.body.name
    });

});

// GET all products
app.get("/allproducts", async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// DELETE
app.post("/removeproduct", async (req, res) => {
  await Product.findByIdAndDelete(req.body._id);
  res.json({ success: true });
});

// Get All Products
app.get("/allproducts",async(req,res)=>{

    let products = await Product.find({});
    res.send(products);

});


// Start Server
app.listen(port,()=>{
    console.log("Server Running on port "+port);
});


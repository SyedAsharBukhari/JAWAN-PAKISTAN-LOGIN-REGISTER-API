// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
const { Registerapi, Loginapi } = require("./controllers/user.controllers")
const express = require("express");

const app = express();
app.use(express.json());



app.post("/login", Loginapi)


app.post("/register", Registerapi)


app.listen(3000, () => {
    console.log("server is runing on port 3000")
})
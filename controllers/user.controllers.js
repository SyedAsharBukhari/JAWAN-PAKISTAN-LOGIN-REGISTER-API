
const Loginapi = async (req,res) => {
    const {email, password} = req.body;
    console.log("reuest aa rhi j")
    res.status(201).json({
 email: email,
  message: "User login successfully",
});
}


const Registerapi = async (req,res) => {
    const {name, email, password} = req.body;
console.log(name, email, password)

// const bcryptpassword = await bcrypt.hash(password, 10)

res.status(201).json({
  success: true,
  name: name,
  email: email,
  message: "User registered"
});
}


module.exports = {
    Registerapi,
    Loginapi
}
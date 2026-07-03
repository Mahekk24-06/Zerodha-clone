const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.post("/signin", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
        return res.status(400).json({
            message: "User not found"
        });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
        return res.status(400).json({
            message: "Wrong Password"
        });

    const token = jwt.sign(
        {
            id: user._id
        },
        "zerodhaSecret"
    );

    res.json({
        token,
        user
    });

});
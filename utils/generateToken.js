const jwt = require("jsonwebtoken");

const generateToken = (user) => {
    return jwt.sing (
        {
            id: user._id,
            role: user.role,
            ism: user.ism,
            yosh: user.yosh
        },

        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
}

module.exports = generateToken
const express =  require("express")
const router = express.Router();

const userController = require("../controllers/userController");
const { model } = require("mongoose");

router.get("/users", userController.getUsers);

router.post("/users", userController.createUser);

router.delete("/users/:id", userController.deleteUser);

router.post("/send-otp", userController.sendOTP);

router.post("/verify-otp", userController.verifyOTP);

router.post("/login", userController.getLogin);


module.exports = router
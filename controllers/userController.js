const User = require("../models/User");

const transporter = require("../config/mail");


exports.getUsers =  async(req , res)=>{
    try {

        const users = await User.find()
        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

    
};

exports.createUser = async (req, res)=>{
    try {
        const user = await User.create(req.body);

        res.status(201).json({message:"User qo'shildi"});
        
    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }
   
};


exports.deleteUser = async(req,res) =>{
    try {

        const user = await User.findByIdAndDelete(req.params.id);
        res.status(200).json({message:"O'chirildi"});

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

    
};


exports.sendOTP = async(req,res) =>{
    try {
        const {email} = req.body

        if(!email){
            return res.status(400).json({
                message: "Email bo'lishi shart!"
            })
        }

        const otp = Math.floor(100000 + Math.random()*900000);

        const otpStore = {}

        otpStore[email] = otp

        await transporter.sendMail({
            from: "abduvohidi683@gmail.com",
            to: email , 
            subject: "OTP code" ,
            text: `Sening OTP ko'din ${otp}`
        })

        res.status(200).json({
            message : "OTP yuborildi!"
        })
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


exports.verifyOTP = async(req,res)=> {
    const {email , otp} = req.body

    if(!email || !otp) {
        return res.status(400).json({
            message : "Email yoki OTP bo'lishi shart!"
        })
    }

    if( otpStore[email] == otp){
        delete otpStore[email]

        return res.status(200).json({
            message : "OTP tastiqlandi!"
        })
    }


    res.status(400).json({
        message : "OTP invalid"
    })
}


//


exports.getLogin = async(req , res) =>{
    const token = generateToken(user)

    res.status(200).json({
        message : "Login mofaqaiyatli",
        token
    })
}


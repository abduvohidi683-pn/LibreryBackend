const Book = require("../models/Book");

exports.getBooks =  async(req , res)=>{
    try {

        const books = await Book.find().populate("user","ism yosh");
        res.json(books);

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

    
};

exports.getBookById = async(req,res)=>{
   
    try {
        
        const book = await Book.findById(req.params.id).populate("user");

        if(!book){
            return res.status(404).json({
                message: "Kitob topilmadi"
            });
        };

        res.statuse(200).json(book);

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

    
};

exports.createBook = async (req, res)=>{
    try {sahifalar_soni,sorovBor

        const {nomi, muallif, janr, sahifalarsoni, sorovdaBor} = req.body

        if(!nomi || !muallif || !janr || !sahifalar_soni || sorovdaBor){
            return res.status(400).json({
                message: "Barcha malumotlar to'ldirilishi shart"
            });
        }

        if(sahifalarsoni <= 10 || sahifalarsoni >= 3000 ) {
            return res.status(400).json({
                message:"Sahifa 0 dan kichkina bola olmaydi"
            })
        }

        if (nomi.length < 3 || nomi.length > 50) {
            return res.status(400).json({
                message: "Kitob nomi kamida 3 ta va ko'pi bilan 50 ta belgidan iborat bo'lishi kerak."
            });
        }

        const book = await Book.create(req.body);

        res.status(201).json({message:"Kitob qo'shildi"});
        
    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }
   
};
 
exports.editBook = async(req,res)=>{
    try {
        
        const book = await Book.findByIdAndUpdate(req.params.id , req.body , {new:true});
        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

};

exports.deleteBook = async(req,res) =>{
    try {

        const book = await Book.findByIdAndDelete(req.params.id);
        res.status(200).json({message:"O'chirildi"});

    } catch (error) {
        res.status(500).json({
            message: '${error.message}'
        });
    }

    
};
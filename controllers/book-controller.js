const Book = require("../models/Book")
const getAllBooks = async(req,res)=>{
   try{
     const allBooks = await Book.find({});
     if(allBooks?.length > 0){
       res.status(200).json({
        success : true,
        message : "List of books fetched successfully",
        data : allBooks
       })
     }
     else{
        res.status(404).json({
            success : false,
            message : "No books found in database"
        })
     }
   }
   catch(e){
     res.status(500).json({
        success : false,
        message : "Something went wrong! Please try again"
     })
   }
}

const getSingleBookById = async(req,res)=>{
    try{
      const getCurrentBookID = req.params.id;
      const bookDetailsByID = await Book.findById(getCurrentBookID);
      
      if(!bookDetailsByID){
        res.status(404).json({
            success : false,
            message : "Book with current ID not found!"
        })
        
      }
      res.status(200).json({
            success : true,
            data : bookDetailsByID
        })
    }
    catch(e){
        console.log(e);
    }
}

const addNewBook = async(req,res)=>{
    try{
      const newBookFormData = req.body;
      const newlyCreatedBook = await Book.create(newBookFormData);
      if(newlyCreatedBook){
        res.status(201).json({
            success : true,
            message : "Bood added successfully",
            data : newlyCreatedBook,
        })
      }
    }
    catch(e){
     res.status(500).json({
        success : false,
        message : "Something went wrong! Please try again"
    });
    }
}

const updateBook = async(req,res)=>{
    try{
      const updateBookFormData = req.body;
      const getCurrentBookID = req.params.id;
      const updatedBook = await Book.findByIdAndUpdate(getCurrentBookID, updateBookFormData, {new : true,});

      if(!getCurrentBookID){
        res.status(404).json({
            success : false,
            message : "Book is not found with this ID"
        })
      }
      res.status(200).json({
        success : true,
        message : "Book updated successfully",
        data : updatedBook
      })
    }
    catch(e){
        res.status(500).json({
        success : false,
        message : "Something went wrong! Please try again"
    })
    }
}

const deleteBook = async(req,res)=>{
    try{
      const getCurrentBookID = req.params.id;
      const deleteBook = await Book.findByIdAndDelete(getCurrentBookID);

      if(!getCurrentBookID){
        res.status(404).json({
            success : false,
            message : "Book is not found with this ID",
        })
      }
      res.status(200).json({
        success : true,
        data : deleteBook
      })
    }

    catch(e){
        res.status(500).json({
        success : false,
        message : "Something went wrong! Please try again"
    });
    }
}
module.exports = {getAllBooks,getSingleBookById, addNewBook, updateBook, deleteBook};
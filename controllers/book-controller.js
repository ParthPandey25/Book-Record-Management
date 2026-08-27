const { UserModel, BookModel } = require("../models");
const IssuedBook = require("../dtos/book-dto");

exports.getAllBooks = async (req, res) => {
  try {
    const books = await BookModel.find();
    if (books.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books found in the record",
      });
    }

    return res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSingleBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await BookModel.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found with the provided ID",
      });
    }

    return res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllIssuedBooks = async (req, res) => {
  try {
    const users = await UserModel.find({
      issuedBook: { $exists: true, $ne: null },
    }).populate("issuedBook");

    const issuedBooks = users
      .filter((user) => user.issuedBook)
      .map((user) => new IssuedBook(user));

    if (issuedBooks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No books are currently issued to any user",
      });
    }

    return res.status(200).json({
      success: true,
      data: issuedBooks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.addNewBook = async (req, res) => {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({
        success: false,
        message: "Please provide book data to create a record",
      });
    }

    await BookModel.create(data);

    const allBooks = await BookModel.find();

    return res.status(201).json({
      success: true,
      message: "Book added successfully",
      data: allBooks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = req.body;

    const updatedBook = await BookModel.findOneAndUpdate(
      { _id: id },
      data,
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found to update",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: updatedBook,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteBookById = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if book is currently issued
    const isIssued = await UserModel.findOne({ issuedBook: id });
    if (isIssued) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete book. It is currently issued to a user.",
      });
    }

    const deletedBook = await BookModel.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found to delete",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: deletedBook,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

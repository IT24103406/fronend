import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// CREATE book
router.post("/", async (req, res) => {
  const { title, author, category, price, publishedYear } = req.body;

  if (!title || !author || !category) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (price <= 0) {
    return res.status(400).json({ message: "Invalid price" });
  }

  const newBook = new Book({
    title,
    author,
    category,
    price,
    publishedYear
  });

  await newBook.save();
  res.json(newBook);
});

// DELETE book
router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
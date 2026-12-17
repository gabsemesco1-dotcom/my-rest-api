
import * as bookService from '../services/book.service.js';

export const getBooks = async (req, res) => {
  const books = await bookService.getAllBooks();
  res.json(books);
};

export const createBook = async (req, res) => {
  const book = await bookService.createBook(req.body);
  res.status(201).json(book);
};

export const updateBook = async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid book ID' });
  }

  const book = await bookService.updateBook(id, req.body);
  res.json(book);
};


import { prisma } from '../lib/prisma.js';

export const getAllBooks = () => {
  return prisma.book.findMany({
    include: { category: true }
  });
};

export const createBook = (data) => {
  return prisma.book.create({
    data,
    include: { category: true }
  });
};

export const updateBook = (id, data) => {
  return prisma.book.update({
    where: { id },
    data,
    include: { category: true }
  });
};

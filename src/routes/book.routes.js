
import { Router } from 'express';
import * as bookController from '../controllers/book.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createBookSchema,
  updateBookSchema
} from '../validators/book.validator.js';

const router = Router();

router.get('/', bookController.getBooks);
router.post('/', validate(createBookSchema), bookController.createBook);
router.put('/:id', validate(updateBookSchema), bookController.updateBook);

export default router;

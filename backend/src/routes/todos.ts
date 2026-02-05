import { Router, Request, Response } from 'express';
import { Todo } from '../models/Todo';

const router = Router();

/**
 * Create a new item
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const todo = await Todo.create({ title });

    return res.status(201).json(todo);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to create item' });
  }
});

/**
 * Read all items
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const todos = await Todo.find();
    return res.status(200).json(todos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to fetch items' });
  }
});

/**
 * Update an item
 */
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined && { title }),
        ...(completed !== undefined && { completed }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(201).json(updatedTodo);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to update item' });
  }
});

/**
 * Delete an item
 */
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    return res.status(200).json({ message: 'Todo deleted successfully', todo: deletedTodo });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to delete item' });
  }
});

export default router;

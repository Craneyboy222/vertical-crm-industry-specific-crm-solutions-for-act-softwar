import { Request, Response, NextFunction } from 'express';
import { Category } from '../models/Category';
import { logger } from '../utils/logger';

class CategoryService {
  async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const category = await Category.create({ name });
      res.status(201).json(category);
    } catch (error) {
      logger.error('Error creating category', error);
      next(error);
    }
  }

  async getCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await Category.findByPk(req.params.id);
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      res.status(200).json(category);
    } catch (error) {
      logger.error('Error retrieving category', error);
      next(error);
    }
  }

  async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const { name } = req.body;
      const category = await Category.update({ name }, { where: { id: req.params.id } });
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      res.status(200).json({ message: 'Category updated successfully' });
    } catch (error) {
      logger.error('Error updating category', error);
      next(error);
    }
  }

  async deleteCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await Category.destroy({ where: { id: req.params.id } });
      if (!category) {
        return res.status(404).json({ message: 'Category not found' });
      }
      res.status(200).json({ message: 'Category deleted successfully' });
    } catch (error) {
      logger.error('Error deleting category', error);
      next(error);
    }
  }
}

export default new CategoryService();
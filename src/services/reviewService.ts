import { Request, Response, NextFunction } from 'express';
import { Review } from '../models/Review';
import { logger } from '../utils/logger';

class ReviewService {
  async createReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, productId, rating, comment } = req.body;
      // Validate rating
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Invalid rating, must be between 1 and 5' });
      }
      const review = await Review.create({ userId, productId, rating, comment });
      res.status(201).json(review);
    } catch (error) {
      logger.error('Error creating review', error);
      next(error);
    }
  }

  async getReview(req: Request, res: Response, next: NextFunction) {
    try {
      const review = await Review.findByPk(req.params.id);
      if (!review) {
        return res.status(404).json({ message: 'Review not found' });
      }
      res.status(200).json(review);
    } catch (error) {
      logger.error('Error retrieving review', error);
      next(error);
    }
  }

  async updateReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { rating, comment } = req.body;
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Invalid rating, must be between 1 and 5' });
      }
      const review = await Review.update({ rating, comment }, { where: { id: req.params.id } });
      if (!review) {
        return res.status(404).json({ message: 'Review not found' });
      }
      res.status(200).json({ message: 'Review updated successfully' });
    } catch (error) {
      logger.error('Error updating review', error);
      next(error);
    }
  }

  async deleteReview(req: Request, res: Response, next: NextFunction) {
    try {
      const review = await Review.destroy({ where: { id: req.params.id } });
      if (!review) {
        return res.status(404).json({ message: 'Review not found' });
      }
      res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
      logger.error('Error deleting review', error);
      next(error);
    }
  }
}

export default new ReviewService();
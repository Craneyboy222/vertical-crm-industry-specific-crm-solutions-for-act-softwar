import { Request, Response, NextFunction } from 'express';
import { Notification } from '../models/Notification';
import { logger } from '../utils/logger';
import { io } from '../utils/socket';

class NotificationService {
  async createNotification(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, message, type } = req.body;
      const notification = await Notification.create({ userId, message, type });
      // Emit notification to the user's socket
      io.to(userId.toString()).emit('notification', notification);
      res.status(201).json(notification);
    } catch (error) {
      logger.error('Error creating notification', error);
      next(error);
    }
  }

  async getUserNotifications(req: Request, res: Response, next: NextFunction) {
    try {
      const notifications = await Notification.findAll({ where: { userId: req.user.id } });
      res.status(200).json(notifications);
    } catch (error) {
      logger.error('Error retrieving notifications', error);
      next(error);
    }
  }
}

export default new NotificationService();
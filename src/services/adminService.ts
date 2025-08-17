import { Request, Response, NextFunction } from 'express';
import { Users } from '../models';
import { logger } from '../utils/logger';

export const adminService = {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await Users.findAll();
      return res.status(200).json(users);
    } catch (error) {
      logger.error('Error fetching users', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { id, role } = req.body;
    try {
      const user = await Users.findByPk(id);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await user.save();
      return res.status(200).json(user);
    } catch (error) {
      logger.error('Error updating user role', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
};
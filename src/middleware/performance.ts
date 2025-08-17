/* Performance middleware */
import express from 'express';
import { setCache, getCache } from '../services/cache';

const cacheMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const key = req.originalUrl || req.url;
  getCache(key).then((cachedData) => {
    if (cachedData) {
      res.json(cachedData);
    } else {
      res.sendResponse = res.json;
      res.json = (body) => {
        setCache(key, body);
        res.sendResponse(body);
      };
      next();
    }
  });
};

export default cacheMiddleware;
import Logger from '../models/logger.js';

const loggerMiddleware = async (req, res, next) => {
  const start = Date.now();

  const originalSend = res.send;
  res.send = async function (body) {
    
    try {
      await Logger.create({
        url: req.originalUrl,
        method: req.method,
        payload: req.body,
        response: JSON.parse(body), 
        statusCode: res.statusCode,
        user: req.user?.id || 'Guest' 
      });
    } catch (err) {
      console.error('Logger error:', err);
      }
      
    originalSend.call(this, body);
  };

  next();
};

export default loggerMiddleware;

import Logger from '../models/logger.js';

// Get all logs
export const getAllLogs = async (req, res) => {
  try {
    const logs = await Logger.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    console.error('Error fetching logs:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};


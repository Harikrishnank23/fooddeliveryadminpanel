import mongoose from 'mongoose';

const LoggerSchema = new mongoose.Schema({
  url: { type: String, required: true },
  method: { type: String, required: true },
  headers: { type: Object },
  payload: { type: Object },
  response: { type: Object },
  statusCode: { type: Number },
  user: { type: String, default: 'Guest' }, // optional, if you have auth
  createdAt: { type: Date, default: Date.now }
});

const Logger = mongoose.model('Logger', LoggerSchema);

export default Logger;

// models/Message.js
import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  userPrompt: String,
  aiResponse: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Message', messageSchema);

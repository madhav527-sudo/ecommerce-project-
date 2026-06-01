import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/madcart';
  await mongoose.connect(uri);
  console.log('MongoDB connected');
  return true;
};

export default connectDB;

import Notification from '../models/Notification.js';

export const createNotification = async (io, userId, payload) => {
  const notification = await Notification.create({
    user: userId,
    ...payload,
  });
  if (io) {
    io.to(`user:${userId}`).emit('notification', notification);
  }
  return notification;
};

export const notifyOrderUpdate = async (io, userId, order) => {
  await createNotification(io, userId, {
    type: 'order',
    title: 'Order Update',
    message: `Your order #${order._id.toString().slice(-6)} is now ${order.status}`,
    link: `/orders/${order._id}`,
  });
};

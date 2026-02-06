import { prisma } from '$prisma/client';
import {ValidationError} from "$utils/errors";

export type NotificationServiceSendParams = {
  userId: string;
  message: string;
  type: string;
};


//NOTIFICATIONS_REVIEW There's a lot of unused functionality here, can we use them instead of relying on prisma
// in the controller?

export class NotificationService {
  async send(data: NotificationServiceSendParams) {
    const MAX_RETRIES = 3;
    const RETRY_DELAY = 1000;

    if (!data.userId || !data.message || !data.type) {
      throw new Error('Missing required fields');
    }

    try {
      const notification = await prisma.notification.create({
        data: {
          userId: data.userId,
          message: data.message,
          type: data.type,
        },
      });

      return notification;
    } catch (error) {
      console.error('Failed to send notification:', error);
      throw error;
    }
  }


  // need to validate who the message is for?
  async markAsRead(notificationId: string, userId: string) {
    const notification = await prisma.notification.findUnique({
      where: { id: notificationId, userId: userId, readAt: null },
    });

    if (!notification) {
      throw new ValidationError('Notification not found');
    }

    return prisma.notification.update({
      where: { id: notificationId },
      data: { readAt: new Date() },
    });
  }
}

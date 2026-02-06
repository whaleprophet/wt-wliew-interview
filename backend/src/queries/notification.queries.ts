import { prisma } from '$prisma/client';
import {NotificationEntity} from "$entities/notification.entity";

// DEPRECATED
// NOTIFICATIONS_REVIEW Why is this deprecated?
export class NotificationQueries {

  // NOTIFICATIONS_REVIEW can we use the DTO mapping here? I saw NotificationEntity
  // NOTIFICATIONS_REVIEW do we need to sort notifications by user by created At? What happens if there's way too many notifications per user? I assume we need to add pagination

  // We sh
  async getNotificationsForUser(userId: string): Promise<NotificationEntity[]> {
    // OLD PATTERN - No DTO mapping
    return prisma.notification.findMany({
      where: { userId },
    });
  }

  async getUnreadNotificationsForUser(userId: string): Promise<NotificationEntity[]> {
    return prisma.notification.findMany({
      where: { userId, readAt: null },
    });
  }

  async getNotificationsWithDetailsForUser(userId: string) {
    const notifications = await prisma.notification.findMany({
      where: { userId },
    });
    for (const notification of notifications) {
      const user = await prisma.user.findUnique({
        where: { id: notification.userId },
      });
      (notification as any).user = user;
    }

    return notifications;
  }

  async getUnreadCountForUsers(userIds: string) {
    // TODO: Return count of unread notifications for the given userIds as a map
  }
}

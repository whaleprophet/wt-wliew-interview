import { Request, Response, NextFunction } from 'express';
import { prisma } from '$prisma/client';
import { NotificationQueries } from '$queries/notification.queries';
import {NotificationService} from "$services/notification.service";

// DEPRECATED - use services in controllers instead of
// direct/inline code executions of e.g. prisma calls

//NOTIFICATIONS_REVIEW Use notification service here, is there a way to add typing to requests in Express middleware?

//NOTIFICATIONS_REVIEW I prefer to use arrow notation as it binds this to all the functions automatically

//NOTIFICATIONS_REVIEW Do we need to make sure we're throwing errors, giving users/frontend correct status codes? (400, 500, etc)

export class NotificationsController {
  private notificationQueries: NotificationQueries;

  //mark as read functionality
  private notificationService: NotificationService;

  //NOTIFICATIONS_REVIEW I'm not sure how to do dependency injection in express.js but we probably should do it here so
  // we don't have multiple instances of NotificationQueries
  constructor() {
    this.notificationQueries = new NotificationQueries();
    this.notificationService = new NotificationService();
  }

  /**
   * POST /api/notifications

   */

  // NOTIFICATIONS_REVIEW Add comments for what the returning statements are also add expected body from the Request?
  // NOTIFICATION_REVIEW Do we need to add a middleware or something to validate the content type? Body here can be not json

  create = async(req: Request, res: Response, next: NextFunction): Promise<void> => {

    //NOTIFICATIONS_REVIEW For a body we should validate the body before it goes into any prisma notification functoin

    try {

      // NOTIFICATIONS_REVIEW Do we need to validate type to make sure it exists?
      const {message, type} = req.body;

      const notification = await prisma.notification.create({
        data: {
          userId: req.user!.id,
          message: message,
          type: type
        },
      });

      res.json(notification);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications
   * Get all notifications for authenticated user
   */


  //NOTIFICATIONS_REVIEW: Do we need to add pagination to this function? This could get expensive with thousands of notifications
  getForUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {

      const {
        unread
      } = req.query

      const { id: userId } = req.user!;

      //NOTIFICATIONS_REVIEW this had a bug because it was not binded
      const notifications = unread == 1 ? await this.notificationQueries.getUnreadNotificationsForUser(userId) :
          await this.notificationQueries.getNotificationsForUser(userId);

      res.json(notifications);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/notifications/unread-count
   * Get unread notification count for authenticated user
   */
  async getUnreadCount(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const count = await prisma.notification.count({
        where: {
          userId: req.user!.id,
          readAt: null,
        },
      });
      res.json({ count });
    } catch (error) {
      next(error);
    }
  }

  markMessageAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { notificationId } = req.body;
      const { id: userId } = req.user!;

      const readNotification = await this.notificationService.markAsRead(notificationId, userId);
      res.json(readNotification);
    } catch(error) {
      next(error);
    }
  }
}

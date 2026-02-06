import { Router } from 'express';
import { NotificationsController } from '$controllers/notifications';

const router: Router = Router();
const controller = new NotificationsController();

//NOTIFICATIONS_REVIEW all of these functions need to be binded, however i think we should put this directly into the Notification controller
router.get('/', controller.getForUser);
router.get('/unread-count', controller.getUnreadCount);
router.post('/', controller.create);
router.post('/read', controller.markMessageAsRead);

export default router;

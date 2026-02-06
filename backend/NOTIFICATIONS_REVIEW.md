I'm honestly not the most familiar with Express but some best practices are:

Notification Service is not being used at all.
We should abstract the controller functionality into those files
In general I would recommend consolidating some of the functionality, I've noticed there's NotificationService, NotificationQueries which do mostly the same things.
Regarding Error handling, we should probably more gracefully handle those.
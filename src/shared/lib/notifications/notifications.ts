import { toast } from "sonner";

class NotificationManager {
  private static instance: NotificationManager;

  private constructor() {}

  public static getInstance(): NotificationManager {
    if (!NotificationManager.instance) {
      NotificationManager.instance = new NotificationManager();
    }

    return NotificationManager.instance;
  }

  public success(title: string, description?: string) {
    toast.success(title, {
      description,
    });
  }

  public error(title: string, description?: string,) {
    toast.error(title, {
      description,
    });
  }
}

export const notificationManager = NotificationManager.getInstance();

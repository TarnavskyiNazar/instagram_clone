import Notification from "../db/models/notification.js";

export async function createNotification(
  recipientId: number,
  actorId: number,
  type: "follow" | "like" | "comment",
  postId?: number,
) {
  try {
    if (actorId === recipientId) {
      return;
    }

    const notification = await Notification.create({
      recipientId,
      actorId,
      type,
      postId: postId ?? null,
    });
    return notification;
  } catch (error) {
    console.error("Invalid proccess");
  }
}

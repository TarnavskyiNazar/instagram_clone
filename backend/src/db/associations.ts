import Comment from "./models/comment.js";
import Follow from "./models/follow.js";
import Like from "./models/like.js";
import Notification from "./models/notification.js";
import Post from "./models/post.js";
import User from "./models/user.js";

export function setupAssociations() {
  User.hasMany(Post, { foreignKey: "userId", onDelete: "CASCADE" });
  Post.belongsTo(User, { foreignKey: "userId" });
  User.hasMany(Like, { foreignKey: "userId" });
  Like.belongsTo(User, { foreignKey: "userId" });
  Post.hasMany(Comment, { foreignKey: "postId", onDelete: "CASCADE" });
  Comment.belongsTo(Post, { foreignKey: "postId" });
  User.hasMany(Comment, { foreignKey: "userId", onDelete: "CASCADE" });
  Comment.belongsTo(User, { foreignKey: "userId" });
  Post.hasMany(Like, { foreignKey: "postId", onDelete: "CASCADE" });
  Like.belongsTo(Post, { foreignKey: "postId" });
  User.hasMany(Follow, { foreignKey: "followerId", onDelete: "CASCADE" });
  Follow.belongsTo(User, { foreignKey: "followerId" });
  User.hasMany(Follow, { foreignKey: "followingId", onDelete: "CASCADE" });
  Follow.belongsTo(User, { foreignKey: "followingId" });
  User.hasMany(Notification, {
    foreignKey: "recipientId",
    onDelete: "CASCADE",
  });
  Notification.belongsTo(User, { foreignKey: "recipientId" });
  User.hasMany(Notification, { foreignKey: "actorId", onDelete: "CASCADE" });
  Notification.belongsTo(User, { foreignKey: "actorId" });
  Post.hasMany(Notification, {
    foreignKey: "postId",
    onDelete: "CASCADE",
  });
  Notification.belongsTo(Post, { foreignKey: "postId" });
}

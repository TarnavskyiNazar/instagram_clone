export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  avatar: string | null;
  username: string | null;
  website: string | null;
  about: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface Comment {
  id: number;
  content: string;
  userId: number;
  postId: number;
  createdAt: string;
  updatedAt: string;
}
export interface Post {
  id: number;
  title: string;
  content: string;
  userId: number;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface Notification {
  id: number;
  recipientId: number;
  actorId: number;
  type: "like" | "comment" | "follow";
  postId: number | null;
  read: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface Like {
  id: number;
  userId: number;
  postId: number;
  createdAt: string;
  updatedAt: string;
}
export interface PostData {
  id: number;
  title: string;
  content: string;
  userId: number;
  image: string | null;
  createdAt: string;
  updatedAt: string;
}
export interface Follow {
  id: number;
  followerId: number;
  followingId: number;
}
export interface Search {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  username: string | null;
  website: string | null;
  about: string | null;
  createdAt: string;
  updatedAt: string;
}

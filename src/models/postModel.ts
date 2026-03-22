export interface Post {
  id: number;
  authorId: number;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
  authorName: string;
  likesCount: number;
  likedByUser: boolean;
}
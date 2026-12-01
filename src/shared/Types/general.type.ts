export type User = {
  id: number;
  username: string;
  email: string;
  role: "user" | "admin";
  avatar: {
    id: number;
  } | null;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  updatedAt: string;
};

export type Media = {
  id: number;
  url: string;
  // Add other properties returned by your API.
};

export type Tag = {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
};

export type PostStatus = "published" | "draft";

export type Posts = {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string; // TinyMCE HTML content
  status: PostStatus;
  author: User;
  category: Category;
  coverMedia: Media | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
};

export type CreatePost = {
  title: string;
  description: string;
  content: string;
  categoryId: number;
  coverMediaId: number | null;
  tagIds: number[];
  status: PostStatus;
};

export type analytics = {
  postId: number;
  title: string;
  totalViews: number;
  totalPosts: number;
  totalUsers: number;
};

export type useQueryAuth = {
  accessToken: string;
};

export type infiniteResponse = {
  items: Posts[];
  hasMore: boolean;
  nextSkip: number;
};

export type Signup = {
  username: string;
  email: string;
  password: string;
};

export type PaginatedPost = {
  items: Posts[];
  total: number;
};

export type PaginatedUser = {
  items: User[];
  total: number;
};

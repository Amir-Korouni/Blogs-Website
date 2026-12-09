export type User = {
  id: number;
  username: string;
  email: string;
  role: "user" | "admin";
  avatarMedia: {
    id: number;
    filename?: string;
    path?: string;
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
  excerpt: string;
  content: string; // TinyMCE HTML content
  status: PostStatus;
  author: User;
  category: Category;
  coverMedia: Media | null;
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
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

export type bestAuthors = {
  articleCount: number;
  avatarMedia: {
    id: number;
    filename?: string;
    path?: string;
  } | null;
  id: number;
  username: string;
  email: string;
};

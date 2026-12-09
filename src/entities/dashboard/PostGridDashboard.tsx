"use client";
import { Posts } from "@/shared/Types/general.type";
import PostCardDashboard from "./PostCardDashboard";

type postGrid = {
  posts: Posts[];
};

export const PostGridDashboard = ({ posts }: postGrid) => {
  if (!posts) {
    return (
      <section className="w-full h-full flex justify-center items-center">
        <p className="text-lg text-muted-foreground">No posts found.</p>
      </section>
    );
  }

  console.log(
    "PostGridDashboard props:",
    posts.map((post) => post.id),
  );
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCardDashboard key={post.id} post={post} />
      ))}
    </div>
  );
};

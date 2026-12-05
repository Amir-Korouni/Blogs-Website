"use client";
import PostCard from "./PostCard";
import { Posts } from "@/shared/Types/general.type";

type postGrid = {
  posts: Posts[];
};

export const PostGrid = ({ posts }: postGrid) => {
  if (!posts) {
    return (
      <section className="w-full h-full flex justify-center items-center">
        <p className="text-lg text-muted-foreground">No posts found.</p>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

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
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-6">
      {posts.map((post) => (
        <div key={post.id} className="min-w-0">
          <PostCard post={post} />
        </div>
      ))}
    </div>
  );
};

import { Posts } from "@/shared/Types/general.type";
import Link from "next/link";

type ArticleProps = {
  posts: Posts;
};

const PostArticle = ({ posts }: ArticleProps) => {
  return (
    <>
      <div
        key={posts.id}
        className="w-[70%] m-auto h-[50vh] bg-border flex flex-col justify-start items-start p-10"
      >
        <h1 className="text-[clamp(1.8rem,4vw,3rem)] font-bold ">
          <Link
            href={`#${posts.title}`}
            className="duration-300 hover:text-[var(--sidebar-ring)]"
          >
            #
          </Link>
          {posts.title}
        </h1>

        <article
          className="w-[80%] pl-5"
          dangerouslySetInnerHTML={{ __html: posts.content }}
        />
      </div>
    </>
  );
};

export default PostArticle;

import PostArticle from "@/entities/post/ui/PostArticle";
import { postsControllerGetPost } from "@/shared/api/generated";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata | undefined> {
  const { slug } = await params;
  const postDetail = await postsControllerGetPost(Number(slug));

  if (!postDetail.data) {
    return {
      title: "Page not found.",
    };
  }

  const post = postDetail.data;

  return {
    title: post.title,
    description: post.excerpt,
  };
}

const Page = async ({ params }: PageProps) => {
  const { slug } = await params;
  console.log("SLUG:", slug);
  const postDetail = await postsControllerGetPost(Number(slug));

  if (!postDetail.data) {
    notFound();
  }
  const post = postDetail.data;

  return (
    <>
      <main>
        <section className="w-full h-[40vh] flex flex-col justify-center items-center gap-10">
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold">
            {post.category.name}
          </h2>
          <h3 className="w-full text-center text-[clamp(1.8rem,4vw,3rem)]">
            {post.title}
          </h3>
          <div className="w-[30%] md:w-[50%] max-sm:w-[80%] flex justify-between items-center">
            <p>{post.author.username}</p>
            <time dateTime={post.createdAt}>
              {new Date(post.createdAt).toLocaleDateString()}
            </time>
          </div>
        </section>
        <section className="w-full border-t border-t-px">
          <PostArticle posts={post} />
        </section>
      </main>
    </>
  );
};

export default Page;

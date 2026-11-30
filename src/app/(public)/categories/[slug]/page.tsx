import { notFound } from "next/navigation";
import { PostGrid } from "@/entities/post/ui/PostGrid";
import {
  categoriesControllerGetCategories,
  postsControllerGetPosts,
} from "@/shared/api/generated";
import type { Metadata } from "next";
import { cache } from "react";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const getCategoryBySlug = cache(async (slug: string) => {
  const response = await categoriesControllerGetCategories();

  return response.data.find((category) => category.slug === slug) ?? null;
});

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category not found",
    };
  }

  return {
    title: `${category.name} | DEVLOG`,
    description: `Explore articles about ${category.name}.`,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const postsResponse = await postsControllerGetPosts({
    categoryId: category.id,
  });

  const posts = postsResponse.data.items;

  return (
    <main className="w-full">
      <section className="w-full max-w-7xl min-h-[80vh] mx-auto px-4 sm:px-6 lg:px-8 mt-15 mb-10 flex flex-col gap-10">
        <div className="w-full text-center">
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold">
            {category.name}
          </h2>

          <p className="mt-3 text-sm sm:text-base lg:text-lg text-muted-foreground">
            Articles about {category.name} development and modern web
            technologies.
          </p>
        </div>

        <div className="w-full">
          <PostGrid posts={posts} />
        </div>
      </section>
    </main>
  );
}

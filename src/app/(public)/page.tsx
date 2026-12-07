import { postsControllerGetPosts } from "@/shared/api/generated";
import NewsletterSection from "@/widgets/landing/NewsletterSection";
import PopularAuthors from "@/widgets/landing/PopularAuthors";
import Categories from "@/widgets/landing/Categories";
import Hero from "@/widgets/landing/Hero";
import LatestSection from "@/widgets/landing/Latest";
import { apiClient } from "@/shared/api/client.service";
import { bestAuthors } from "@/shared/Types/general.type";

export default async function Home() {
  const posts = await postsControllerGetPosts();
  console.log(posts.items);

  const bestAuthors: bestAuthors[] = (
    await apiClient.get<bestAuthors[]>("/posts/top-authors")
  ).data;
  return (
    <>
      <Hero />
      <LatestSection posts={posts.items} />
      <PopularAuthors authors={bestAuthors} />
      <Categories />
      <NewsletterSection />
    </>
  );
}

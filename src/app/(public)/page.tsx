import { postsControllerGetPosts } from "@/shared/api/generated";
import NewsletterSection from "@/widgets/landing/NewsletterSection";
import PopularAuthors from "@/widgets/landing/PopularAuthors";
import Categories from "@/widgets/landing/Categories";
import Hero from "@/widgets/landing/Hero";
import LatestSection from "@/widgets/landing/Latest";

export default async function Home() {
  const posts = await postsControllerGetPosts();
  console.log(posts.items);

  const authors = [
    {
      id: 1,
      username: "Paniz Mohammadi",
      role: "Software Developer",
      bio: "Interested in web development, and software architecture.",
      avatarUrl: "/images/authors/Paniz.jpg",
      email: "paniz@example.com",
      postCount: 1,
      postsHref: "/posts?authorId=2",
      socials: {
        github: "https://github.com/Paniz_MM",
      },
    },
    {
      id: 2,
      username: "Amir Korouni",
      role: "Software Developer",
      bio: "Interested in web development, Linux, and software architecture.",
      avatarUrl: "/images/authors/amir.jpg",
      email: "amir@example.com",
      postCount: 5,
      postsHref: "/posts?authorId=1",
      socials: {
        github: "https://github.com/Amir-Korouni",
      },
    },
    {
      id: 3,
      username: "Hamed",
      role: "DevOps",
      bio: "Interested in web development, Linux, and software architecture.",
      avatarUrl: "/images/authors/amir.jpg",
      email: "hamed@example.com",
      postCount: 5,
      postsHref: "/posts?authorId=6",
      socials: {
        github: "https://github.com/Amir-Korouni",
      },
    },
    {
      id: 4,
      username: "Amir Hossien",
      role: "Software Developer",
      bio: "Interested in web development, Linux, and software architecture.",
      avatarUrl: "/images/authors/amir.jpg",
      email: "amir@example.com",
      postCount: 5,
      postsHref: "/posts?authorId=5",
      socials: {
        github: "https://github.com/Amir-Korouni",
      },
    },
  ];
  return (
    <>
      <Hero />
      <LatestSection posts={posts.items} />
      <PopularAuthors authors={authors} />
      <Categories />
      <NewsletterSection />
    </>
  );
}

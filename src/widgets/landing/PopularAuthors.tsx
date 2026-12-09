import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowUpRight, FileText } from "lucide-react";
import { bestAuthors } from "@/shared/Types/general.type";
import { getMediaAccessUrl } from "@/entities/media/lib/getMediaAccessUrl";

export type PopularAuthor = {
  id: string | number;
  username: string;
  role?: string;
  bio?: string;
  avatarUrl?: string | null;
  email?: string;
  postCount: number;
  postsHref: string;
  socials?: {
    instagram?: string;
    twitter?: string;
    github?: string;
  };
};

type PopularAuthorsProps = {
  authors: bestAuthors[];
};

const avatarBackgrounds = [
  "bg-teal-500",
  "bg-purple-600",
  "bg-indigo-600",
  "bg-red-500",
];

const PopularAuthors = ({ authors }: PopularAuthorsProps) => {
  const displayedAuthors = authors.slice(0, 4);
  
  return (
    <section className="relative w-full overflow-hidden border-t border-border bg-background px-5 py-20 sm:px-8 lg:px-12">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">
        {/* Section Heading */}
        <div className="flex flex-col items-center gap-3 text-center ">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            DEVLOG Community
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Meet Our Authors
          </h2>

          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Meet the developers, creators, and technology enthusiasts behind the
            knowledge shared on DEVLOG.
          </p>

          <div className="mt-2 h-1 w-16 rounded-full bg-primary" />
        </div>

        {/* Authors Grid */}
        {displayedAuthors.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {displayedAuthors.map((author, index) => (
              <article
                key={author.id}
                className="group flex flex-col items-center text-center border border-px p-5 rounded"
              >
                {/* Avatar Container */}
                <div className="relative mb-8 ">
                  {/* Colored Circle */}
                  <div
                    className={`
                      relative
                      h-44
                      w-44
                      overflow-hidden
                      rounded-full
                      ${avatarBackgrounds[index % avatarBackgrounds.length]}
                      ring-4
                      ring-background
                      transition-all
                      duration-500
                      group-hover:scale-105
                      group-hover:ring-primary/40
                      sm:h-48
                      sm:w-48
                    `}
                  >
                    {author.avatarMedia?.path ? (
                      <Image
                        src={
                          (author.avatarMedia ?? author.avatarMedia)
                            ? getMediaAccessUrl(author.avatarMedia.id)
                            : "/default-avatar.png"
                        }
                        alt={`${author.username}'s profile picture`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 176px, 192px"
                        className="object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-6xl font-bold text-white">
                        {author.username.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>

                  {/* Email Button */}
                  {/* <span>{author.email}</span> */}
                  {author.email && (
                    <Link
                      href={`mailto:${author.email}`}
                      aria-label={`Email ${author.username}`}
                      className="
                        absolute
                        -right-2
                        top-0
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-border
                        bg-background
                        text-foreground
                        shadow-lg
                        transition-all
                        duration-300
                        hover:scale-110
                        hover:bg-primary
                        hover:text-primary-foreground
                      "
                    >
                      <Mail size={19} />
                    </Link>
                  )}
                </div>

                {/* Author Information */}
                <div className="flex w-full flex-col items-center gap-3">
                  <div>
                    <h3 className="text-lg font-bold transition-colors duration-300 group-hover:text-primary">
                      {author.username}
                    </h3>
                    <span>
                      {author.articleCount} Published{" "}
                      {author.articleCount === 1 ? "Post" : "Posts"}
                    </span>
                  </div>

                  <Link
                    href={`/posts?authorId=${String(author.id)}`}
                    className="
                      mt-2
                      inline-flex
                      items-center
                      gap-2
                      rounded-lg
                      border
                      border-border
                      bg-card
                      px-5
                      py-2.5
                      text-sm
                      font-semibold
                      transition-all
                      duration-300
                      hover:border-primary
                      hover:bg-primary
                      hover:text-primary-foreground
                    "
                  >
                    View My Posts
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-center">
            <FileText size={32} className="text-muted-foreground" />

            <h3 className="text-lg font-semibold">No authors to display yet</h3>

            <p className="text-sm text-muted-foreground">
              Be the first to share your knowledge with DEVLOG.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularAuthors;

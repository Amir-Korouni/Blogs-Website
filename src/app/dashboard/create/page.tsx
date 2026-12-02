import { CreatePosts } from "@/features/create-post/ui/CreatedForm";
import Link from "next/link";

const CreatePost = () => {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-col gap-2 px-5">
        <section className="w-full min-h-[220px] sm:min-h-[260px] bg-[var(--latest-section)] text-zinc-100 flex flex-col justify-center items-center px-4 py-10">
          <div className="text-foreground text-center space-y-2 max-w-3xl">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-bold">
              User Dashboard
            </h2>

            <p className="text-[clamp(0.9rem,2vw,1.2rem)]">
              Hello {"user"}! 👋
            </p>

            <p className="text-[clamp(0.85rem,2vw,1.2rem)]">
              Welcome to your personal space on DEVLOG.
            </p>
            <p className="text-sm sm:text-base">
              Create a new post or navigate to your
              <Link
                href="/dashboard"
                className="underline text-[var(--ring)] font-bold px-1"
              >
                {" "}
                Dashboard
              </Link>
            </p>
          </div>
        </section>
        <div className="w-full px-5 m-auto mt-5 flex justify-between items-center">
          <h2 className="text-[clamp(1.4rem,4vw,2.4rem)]">Create Posts</h2>
        </div>
        <div>
          <CreatePosts />
        </div>
      </div>
    </div>
  );
};

export default CreatePost;

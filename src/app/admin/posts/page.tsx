import { DataTable } from "@/widgets/admin/data-table";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import Search from "@/features/search/search-posts/Search";
import { auth } from "@/shared/lib/auth/auth";
import { PostsControllerGetAllPostsForAdminStatus } from "@/shared/api/generated/models";

type PageProps = {
  searchParams: Promise<{
    page?: string;
    query?: string;
    category?: string;
    status?: PostsControllerGetAllPostsForAdminStatus;
  }>;
};

const Page = async ({ searchParams }: PageProps) => {
  const { query, status } = await searchParams;

  const session = await auth();

  return (
    <>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="w-full px-5 m-auto mt-5 flex justify-between items-center">
            <h2 className="text-[clamp(1.4rem,4vw,2.4rem)]">Posts</h2>
            <Link href={"/admin/posts/create"}>
              <Button
                aria-label="create post"
                className="cursor-pointer min-w-[100px] min-h-[45px]"
              >
                Create Post
                <Plus />
              </Button>
            </Link>
          </div>
          <div className="w-full px-5 m-auto mt-5 flex justify-between items-center">
            <Search ifAdmin={true} />
          </div>
          <div className="w-full h-full flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <DataTable
              query={query}
              status={status}
              accessToken={session?.user.accessToken}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;

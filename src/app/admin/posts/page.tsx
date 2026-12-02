import { DataTable } from "@/widgets/admin/data-table";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";
import Pagination from "@/entities/dashboard/ui/PagePagination";
import Link from "next/link";
import Search from "@/features/public/Search";
import { auth } from "@/shared/lib/auth/auth";
import { postsControllerGetAllPostsForAdmin } from "@/shared/api/generated";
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
  const { page, query, status } = await searchParams;

  const limit = 4;
  const currentPage = Math.max(1, Number(page) || 1);
  const skip = (currentPage - 1) * limit;

  const session = await auth();

  let data;
  let totalPages;

  try {
    const response = await postsControllerGetAllPostsForAdmin(
      {
        skip,
        search: query,
        status: status,
        limit: limit,
      },
      {
        headers: {
          Authorization: `Bearer ${session?.user.accessToken}`,
        },
      },
    );
    console.log("Response", response);
    console.log("Total", response.total);

    data = response.items;
    totalPages = Math.ceil(response.total / limit);
  } catch (error) {
    console.error(error);
    return (
      <section className="flex flex-1 items-center justify-center p-6">
        <p className="text-destructive">
          Failed to load posts. Please try again later.
        </p>
      </section>
    );
  }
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
            <DataTable data={data} accessToken={session?.user.accessToken} />
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </div>
      </div>
    </>
  );
};

export default Page;

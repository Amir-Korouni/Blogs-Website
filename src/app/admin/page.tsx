import { SectionCards } from "@/entities/admin/section-cards";
import { redirect } from "next/navigation";
import AuthProtected from "@/shared/lib/auth/auth-Protected";
import { postsControllerGetAllPostsForAdmin } from "@/shared/api/generated";
import axios from "axios";
import { auth } from "@/shared/lib/auth/auth";
import { OverviewDataTable } from "@/widgets/admin/overview-data-table";

const Page = async () => {
  AuthProtected();

  const session = await auth();

  if (session?.error === "RefreshAccessTokenError") {
    redirect("/signin");
  }

  if (session?.user.role !== "admin") {
    redirect("/");
  }

  let data;

  try {
    const response = await postsControllerGetAllPostsForAdmin(undefined, {
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`,
      },
    });
    data = response.items;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);
    }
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
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <h2 className="text-[clamp(1.4rem,4vw,2.4rem)] px-5">Overview</h2>
            <SectionCards data={data} />
            <div className="w-full h-full flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <OverviewDataTable
                items={data}
                accessToken={session?.user.accessToken}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;

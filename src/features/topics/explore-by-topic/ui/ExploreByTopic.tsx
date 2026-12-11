"use client";

import { useCategoriesControllerGetCategories } from "@/shared/api/generated";
import { Button } from "@/shared/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const ExploreByTopic = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    data: categories = [],
    isLoading,
    isError,
  } = useCategoriesControllerGetCategories();

  const selectedCategoryId = searchParams.get("categoryId");

  const handleCategoryChange = (categoryId?: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (categoryId !== undefined) {
      params.set("categoryId", categoryId.toString());
    } else {
      params.delete("categoryId");
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  if (isLoading) {
    return (
      <div className="mt-10 flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-9 w-24 animate-pulse rounded-full bg-muted"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="mt-10 text-sm text-muted-foreground">
        Failed to load categories.
      </p>
    );
  }

  return (
    <div className="mt-10">
      <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Explore by topic
      </p>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          onClick={() => handleCategoryChange()}
          aria-pressed={!selectedCategoryId}
          className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
            !selectedCategoryId
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-transparent text-muted-foreground hover:border-primary hover:text-foreground"
          }`}
        >
          All Posts
        </Button>

        {categories.map((category) => {
          const isActive = selectedCategoryId === category.id.toString();

          return (
            <Button
              key={category.id}
              type="button"
              onClick={() => handleCategoryChange(category.id)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {category.name}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default ExploreByTopic;

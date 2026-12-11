"use client";

import { Status } from "@/shared/config/dropDownLists.config";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { useTransition } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../shared/ui/select";

import { Input } from "../../../shared/ui/input";
import { useCategoriesControllerGetCategories } from "@/shared/api/generated";

type SearchType = {
  ifAdmin?: boolean;
};

const Search = ({ ifAdmin }: SearchType) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const { data: categories = [] } = useCategoriesControllerGetCategories();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (term.trim()) {
      params.set("query", term.trim());
    } else {
      params.delete("query");
    }

    startTransition(() => {
      const queryString = params.toString();

      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    });
  }, 500);

  // Update category filter using category ID
  const handleFilter = (categoryId: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (categoryId === "all") {
      params.delete("categoryId");
    } else {
      params.set("categoryId", categoryId);
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handleFilterState = (status: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (status === "all") {
      params.delete("status");
    } else {
      params.set("status", status);
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div className="flex w-full flex-col gap-5 sm:flex-row sm:justify-between">
      <div className="w-full sm:w-[40%]">
        <label htmlFor="search" className="mb-2 block text-sm">
          Search Posts
        </label>

        <Input
          type="search"
          name="search"
          id="search"
          defaultValue={searchParams.get("query") ?? ""}
          placeholder="Search..."
          className="h-10 w-full"
          onChange={(e) => handleSearch(e.target.value)}
        />

        {isPending && (
          <p className="mt-2 text-sm text-muted-foreground">
            Updating Results...
          </p>
        )}
      </div>

      {!ifAdmin && (
        <div className="w-full sm:w-[40%]">
          <label htmlFor="category-filter" className="mb-2 block text-sm">
            Filter Posts
          </label>

          <Select
            value={searchParams.get("categoryId") ?? "all"}
            onValueChange={handleFilter}
          >
            <SelectTrigger
              id="category-filter"
              name="category-filter"
              className="h-10 w-full"
            >
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All</SelectItem>

              {categories.map((category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {ifAdmin && (
        <div className="w-full sm:w-[40%]">
          <label htmlFor="status-filter" className="mb-2 block text-sm">
            Filter Posts
          </label>

          <Select
            value={searchParams.get("status") ?? "all"}
            onValueChange={handleFilterState}
          >
            <SelectTrigger
              id="status-filter"
              name="status-filter"
              className="h-10 w-full"
            >
              <SelectValue placeholder="Select a status" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">All</SelectItem>

              {Status.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
};

export default Search;

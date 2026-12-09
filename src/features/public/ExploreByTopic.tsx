"use client";

import { Button } from "@/shared/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const topics = [
  { label: "All Posts", value: "" },
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "DevOps", value: "devops" },
  { label: "Programming", value: "programming" },
  { label: "Technology", value: "technology" },
  { label: "General", value: "general" },
];

const ExploreByTopic = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedTopic = searchParams.get("category") ?? "";

  const handleTopicChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("category", value);
    } else {
      params.delete("category");
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div className="mt-10">
      <p className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
        Explore by topic
      </p>

      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => {
          const isActive = selectedTopic === topic.value;

          return (
            <Button
              key={topic.value || "all"}
              type="button"
              onClick={() => handleTopicChange(topic.value)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-transparent text-muted-foreground hover:border-primary hover:text-foreground"
              }`}
            >
              {topic.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default ExploreByTopic;

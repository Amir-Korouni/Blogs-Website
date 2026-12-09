import CategoryCardPage from "@/entities/category/ui/CategoryCardPage";
import { categoriesControllerGetCategories } from "@/shared/api/generated";

const Categories = async () => {
  const categories = await categoriesControllerGetCategories();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden bg-background">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" />

        <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Discover DEVLOG
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h1 className="text-[clamp(3rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
                Explore
                <br />
                <span className="text-primary">Categories</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Explore different topics, discover new ideas, and find articles
                that match your interests.
              </p>
            </div>

            <div className="flex items-center gap-3 md:mb-2">
              <span className="text-5xl font-bold tracking-tight text-foreground">
                {categories.length.toString().padStart(2, "0")}
              </span>

              <div className="flex flex-col">
                <span className="text-sm font-semibold">Categories</span>
                <span className="text-xs text-muted-foreground">
                  Topics to explore
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="h-px w-full bg-border" />
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <div className="mb-10">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Browse Topics
            </span>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              All Categories
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Choose a topic and start exploring
            </p>
          </div>

          {categories.length > 0 ? (
            <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categories.map((category) => (
                <CategoryCardPage key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-dashed border-border text-center">
              <h3 className="text-lg font-semibold">No categories yet</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Categories will appear here once they are available
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Categories;

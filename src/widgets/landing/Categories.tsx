import CategoryCard from "@/entities/category/ui/CategoryCard";
import { categoriesControllerGetCategories } from "@/shared/api/generated";

const Categories = async () => {
  const categoryPosts = await categoriesControllerGetCategories();

  return (
    <>
      <section className="w-full min-h-[100vh] bg-[var(--latest-section)] bordet-t border-t-[1px] flex flex-col justify-center items-center">
        <section className="size-full flex flex-col justify-evenly items-center">
          <h2 className="text-[clamp(2.5rem,7vw,4rem)]">Categories</h2>
          <section className="w-[80%] xl:w-[70%] md:w-[60%] sm:w-[100%] flex justify-center items-center gap-5 flex-wrap">
            {categoryPosts.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </section>
        </section>
      </section>
    </>
  );
};

export default Categories;

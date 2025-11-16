import { courses } from "@/lib/data";
import { CourseCard } from "@/components/courses/course-card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function CoursesPage() {
  const categories = ["All", ...Array.from(new Set(courses.map((c) => c.category)))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Course Library</h1>
        <p className="text-muted-foreground">
          Explore our wide range of courses and find your next learning adventure.
        </p>
      </div>

      <Tabs defaultValue="All" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:grid-cols-5">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
          ))}
        </TabsList>
        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {(category === "All" ? courses : courses.filter(c => c.category === category)).map(course => {
                const thumbnail = PlaceHolderImages.find(p => p.id === course.thumbnailUrl);
                return <CourseCard key={course.id} course={course} thumbnail={thumbnail} />;
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

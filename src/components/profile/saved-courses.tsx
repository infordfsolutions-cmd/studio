import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courses, user } from "@/lib/data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export function SavedCourses() {
  const saved = courses.filter(c => user.savedCourses.includes(c.id));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Saved Courses</CardTitle>
        <CardDescription>Your bookmarked courses for future learning.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {saved.map((course) => (
            <div key={course.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
              <div>
                <h3 className="font-semibold">{course.title}</h3>
                <Badge variant="secondary">{course.category}</Badge>
              </div>
              <Link href={`/app/courses/${course.id}`}>
                <Button variant="secondary">View</Button>
              </Link>
            </div>
          ))}
          {saved.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>You haven't saved any courses yet.</p>
              <Link href="/app/courses">
                <Button variant="link">Explore Courses</Button>
              </Link>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

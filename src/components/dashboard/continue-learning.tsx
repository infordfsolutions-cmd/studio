import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { user, getCourseById } from "@/lib/data";

export function ContinueLearning() {
  const lastCourse = getCourseById(user.courses[0].id);
  if (!lastCourse) return null;

  const progress = Math.round((user.completedLessons.filter(id => lastCourse.lessons.some(l => l.id === id)).length / lastCourse.lessons.length) * 100);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Continue Learning</CardTitle>
        <CardDescription>You're doing great! Pick up where you left off.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <h3 className="font-semibold">{lastCourse.title}</h3>
            <p className="text-sm text-muted-foreground">{lastCourse.lessons.length} lessons</p>
            <Progress value={progress} />
            <p className="text-sm text-muted-foreground">{progress}% complete</p>
        </div>
        <Link href={`/app/courses/${lastCourse.id}`} className="w-full">
            <Button className="w-full">
                Go to Course
            </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

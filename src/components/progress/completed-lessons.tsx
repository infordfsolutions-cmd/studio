import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { user, courses } from "@/lib/data";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { Button } from "../ui/button";

export function CompletedLessons() {
  const completed = user.completedLessons.map(lessonId => {
    for (const course of courses) {
      const lesson = course.lessons.find(l => l.id === lessonId);
      if (lesson) {
        return { course, lesson };
      }
    }
    return null;
  }).filter(Boolean);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Completed Lessons</CardTitle>
        <CardDescription>A log of all the lessons you've completed.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lesson</TableHead>
              <TableHead>Course</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {completed.map(({ course, lesson }) => (
              <TableRow key={lesson.id}>
                <TableCell className="font-medium">{lesson.title}</TableCell>
                <TableCell>
                  <Badge variant="outline">{course.title}</Badge>
                </TableCell>
                <TableCell className="text-right">
                    <Link href={`/app/courses/${course.id}/lessons/${lesson.id}`}>
                        <Button variant="outline" size="sm">Review</Button>
                    </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

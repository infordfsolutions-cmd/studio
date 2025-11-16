import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Course } from "@/lib/types";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { Clock, Star, Users } from "lucide-react";

type CourseCardProps = {
  course: Course;
  thumbnail?: ImagePlaceholder;
};

export function CourseCard({ course, thumbnail }: CourseCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader className="p-0 relative">
        <Link href={`/app/courses/${course.id}`}>
          {thumbnail && (
            <Image
              src={thumbnail.imageUrl}
              alt={course.title}
              width={600}
              height={400}
              className="object-cover w-full h-48"
              data-ai-hint={thumbnail.imageHint}
            />
          )}
        </Link>
        <Badge className="absolute top-2 right-2">{course.category}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        <CardTitle className="text-lg font-semibold leading-snug mb-2">
            <Link href={`/app/courses/${course.id}`}>{course.title}</Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground flex-grow">{course.description}</p>
        <div className="flex items-center text-sm text-muted-foreground mt-4 space-x-4">
            <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
                <Star className="h-4 w-4" />
                <span>{course.rating}</span>
            </div>
             <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.students.toLocaleString()}</span>
            </div>
        </div>
        <Link href={`/app/courses/${course.id}`} className="mt-4">
          <Button className="w-full">View Course</Button>
        </Link>
      </CardContent>
    </Card>
  );
}

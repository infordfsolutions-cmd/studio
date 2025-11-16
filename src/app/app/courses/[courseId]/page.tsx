import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseById } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Star, Users, PlayCircle, BookText } from "lucide-react";

export default function CourseDetailPage({ params }: { params: { courseId: string } }) {
  const course = getCourseById(Number(params.courseId));

  if (!course) {
    notFound();
  }

  const thumbnail = PlaceHolderImages.find(p => p.id === course.thumbnailUrl);
  const authorAvatar = PlaceHolderImages.find(p => p.id === "user-avatar-1");

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <Badge>{course.category}</Badge>
        <h1 className="text-4xl font-bold tracking-tight">{course.title}</h1>
        <p className="text-lg text-muted-foreground">{course.description}</p>
        <div className="flex items-center gap-4">
            <Avatar>
                {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={course.author} data-ai-hint={authorAvatar.imageHint} />}
                <AvatarFallback>{course.author.slice(0,1)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{course.author}</p>
                <p className="text-sm text-muted-foreground">Instructor</p>
            </div>
        </div>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span>{course.rating}</span>
            </div>
            <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.students.toLocaleString()} students</span>
            </div>
             <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
            </div>
        </div>
        {thumbnail && (
          <Image
            src={thumbnail.imageUrl}
            alt={course.title}
            width={800}
            height={450}
            className="rounded-lg object-cover w-full aspect-video"
            data-ai-hint={thumbnail.imageHint}
          />
        )}
         <Card>
            <CardHeader>
                <CardTitle>About this course</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    This comprehensive course will take you from a complete beginner to a confident {course.category} professional. 
                    You'll learn through a mix of video lectures, reading materials, and hands-on projects.
                    By the end, you'll have a strong portfolio and the skills needed to succeed.
                </p>
            </CardContent>
        </Card>
      </div>
      <div>
        <Card className="sticky top-20">
            <CardHeader>
                <CardTitle>Course Content</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                {course.lessons.map((lesson, index) => (
                    <li key={lesson.id}>
                    <Link href={`/app/courses/${course.id}/lessons/${lesson.id}`}>
                        <div className="p-3 rounded-lg hover:bg-muted flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                {lesson.type === 'video' ? <PlayCircle className="h-5 w-5 text-muted-foreground" /> : <BookText className="h-5 w-5 text-muted-foreground" />}
                                <div>
                                    <p className="font-medium">Lesson {index + 1}: {lesson.title}</p>
                                    <p className="text-sm text-muted-foreground">{lesson.duration} mins</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                    </li>
                ))}
                </ul>
                <Link href={`/app/courses/${course.id}/lessons/${course.lessons[0].id}`} className="w-full">
                    <Button className="w-full mt-6">Start Learning</Button>
                </Link>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

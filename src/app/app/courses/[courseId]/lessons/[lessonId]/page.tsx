import Image from "next/image";
import { notFound } from "next/navigation";
import { getLessonById, getCourseById } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Bookmark, Notebook, ChevronLeft, ChevronRight } from "lucide-react";
import AiSummary from "@/components/lesson/ai-summary";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export default function LessonPage({ params }: { params: { courseId: string; lessonId: string } }) {
  const courseId = Number(params.courseId);
  const lessonId = Number(params.lessonId);
  
  const lesson = getLessonById(courseId, lessonId);
  const course = getCourseById(courseId);

  if (!lesson || !course) {
    notFound();
  }

  const lessonIndex = course.lessons.findIndex(l => l.id === lesson.id);
  const progress = ((lessonIndex + 1) / course.lessons.length) * 100;

  const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;

  const videoPlaceholder = PlaceHolderImages.find(p => p.id === "lesson-video-placeholder");

  return (
    <div className="mx-auto max-w-4xl space-y-6">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink asChild>
                    <Link href="/app/courses">Courses</Link>
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbLink asChild>
                    <Link href={`/app/courses/${course.id}`}>{course.title}</Link>
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage>{lesson.title}</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
      
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{lesson.title}</h1>
        <p className="text-muted-foreground">{course.title}</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} />
      </div>

      {lesson.type === 'video' && videoPlaceholder && (
        <div className="aspect-video w-full bg-muted rounded-lg overflow-hidden">
          <Image
            src={videoPlaceholder.imageUrl}
            alt={lesson.title}
            width={1280}
            height={720}
            className="object-cover w-full h-full"
            data-ai-hint={videoPlaceholder.imageHint}
          />
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <Button variant="outline"><Notebook className="mr-2 h-4 w-4" /> Notes</Button>
            <Button variant="outline"><Bookmark className="mr-2 h-4 w-4" /> Bookmark</Button>
        </div>
        <AiSummary lessonContent={lesson.content} />
      </div>

      <div className="prose dark:prose-invert max-w-none text-foreground/90">
        <p>{lesson.content}</p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.</p>
      </div>

      <div className="flex justify-between items-center pt-8">
        {prevLesson ? (
            <Link href={`/app/courses/${course.id}/lessons/${prevLesson.id}`}>
                <Button variant="outline"><ChevronLeft className="mr-2 h-4 w-4"/> Previous Lesson</Button>
            </Link>
        ) : <div />}
        {nextLesson ? (
            <Link href={`/app/courses/${course.id}/lessons/${nextLesson.id}`}>
                <Button>Next Lesson <ChevronRight className="ml-2 h-4 w-4"/></Button>
            </Link>
        ) : (
            <Button>Finish Course</Button>
        )}
      </div>
    </div>
  );
}

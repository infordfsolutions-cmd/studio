import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPersonalizedCourseRecommendations } from "@/ai/flows/personalized-course-recommendations";
import { user, courses } from "@/lib/data";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";

export async function Recommendations() {
  const recommendations = await getPersonalizedCourseRecommendations({
    learningGoals: user.learningGoals,
    pastProgress: user.pastProgress,
  });

  const recommendedCourses = courses.filter(course => recommendations.recommendedCourses.includes(course.title));

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent"/>
            <CardTitle>Personalized For You</CardTitle>
        </div>
        <CardDescription>{recommendations.reasoning}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendedCourses.map((course) => (
            <div key={course.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
              <div>
                <h3 className="font-semibold">{course.title}</h3>
                <p className="text-sm text-muted-foreground">{course.author}</p>
                <Badge variant="secondary">{course.category}</Badge>
              </div>
              <Button variant="ghost" size="icon" asChild>
                <Link href={`/app/courses/${course.id}`}>
                    <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

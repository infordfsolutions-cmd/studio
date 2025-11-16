import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProgressChart } from "@/components/progress/progress-chart";
import { BadgesGrid } from "@/components/progress/badges-grid";
import { CompletedLessons } from "@/components/progress/completed-lessons";

export default function ProgressPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Progress</h1>
        <p className="text-muted-foreground">
          Track your learning journey, achievements, and stats.
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
            <ProgressChart />
        </TabsContent>
        <TabsContent value="badges">
            <BadgesGrid />
        </TabsContent>
        <TabsContent value="completed">
            <CompletedLessons />
        </TabsContent>
      </Tabs>
    </div>
  );
}

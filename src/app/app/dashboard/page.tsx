import { Greeting } from "@/components/dashboard/greeting";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { Recommendations } from "@/components/dashboard/recommendations";
import { ContinueLearning } from "@/components/dashboard/continue-learning";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Greeting />
      <StatsCards />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Recommendations />
        </div>
        <div className="lg:col-span-1">
          <ContinueLearning />
        </div>
      </div>
    </div>
  );
}

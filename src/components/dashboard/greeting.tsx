import { user } from "@/lib/data";

export function Greeting() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">
        Welcome back, {user.name.split(" ")[0]}!
      </h1>
      <p className="text-muted-foreground">
        Here's what's happening with your learning journey today.
      </p>
    </div>
  );
}

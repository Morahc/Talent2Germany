import KnowledgeForm from "@/components/form/knowledge-form";
import { Button } from "@/components/ui/button";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/create")({
  component: RouteComponent,
});

function RouteComponent() {
  const router = useRouter();

  return (
    <div className="h-full flex flex-col gap-8 container">
      <div className="flex items-center gap-2 lg:gap-8">
        <Button variant="ghost" onClick={() => router.history.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-lg lg:text-2xl">Create New Entry</h1>
        </div>
      </div>

      <KnowledgeForm />
    </div>
  );
}

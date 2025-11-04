import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { getKnowledgeQueryOptions, useSuspenseGetKnowledge } from "@/api/get-knowledge";
import KnowledgeForm from "@/components/form/knowledge-form";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/$id")({
  component: RouteComponent,
  loader: async ({ context, params }) => {
    await context.queryClient.prefetchQuery(getKnowledgeQueryOptions(params.id));
  },
});

function RouteComponent() {
  const router = useRouter();
  const params = Route.useParams();
  const { data } = useSuspenseGetKnowledge(params.id);

  return (
    <div className="h-full flex flex-col gap-8 container">
      <div className="flex items-center gap-2 lg:gap-8">
        <Button variant="ghost" onClick={() => router.history.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-lg lg:text-2xl">Update Existing Entry</h1>
        </div>
      </div>

      <KnowledgeForm initialData={data} />
    </div>
  );
}

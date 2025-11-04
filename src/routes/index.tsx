import { getAllKnowledgeQueryOptions, useSuspenseGetAllKnowledge } from "@/api/get-all-knowledge";
import ErrorComponent from "@/components/error";
import KnowledgeList from "@/components/knowledge-list";
import Pagination from "@/components/pagination";
import { buttonVariants } from "@/components/ui/button";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import z from "zod";

export const Route = createFileRoute("/")({
  component: App,
  validateSearch: z.object({
    page: z.number().default(1),
  }),
  beforeLoad: async ({ context, search }) => {
    await context.queryClient.prefetchQuery(getAllKnowledgeQueryOptions(search.page));
  },
  errorComponent: () => <ErrorComponent />,
});

function App() {
  const { page } = Route.useSearch();

  const navigate = useNavigate();

  const setPage = (newPage: number) => {
    navigate({
      to: "/",
      search: (s) => ({ ...s, page: newPage }),
    });
  };

  const {
    data: { data, pages, items, next, prev },
  } = useSuspenseGetAllKnowledge(page);

  return (
    <div className="h-full flex flex-col gap-8 container">
      <div className="flex justify-between items-center gap-2">
        <h1 className="font-bold text-xl lg:text-4xl">Knowledge List ({items})</h1>
        <Link to="/create" className={buttonVariants({ variant: "secondary", size: "lg" })}>
          <Plus />
          Add Entry
        </Link>
      </div>

      {/* <AnimatePresence mode="popLayout"> */}
        <KnowledgeList data={data} />

        {items > 5 && (
          <Pagination
            page={page}
            setPage={setPage}
            pages={pages}
            items={items}
            next={next}
            prev={prev}
          />
        )}
      {/* </AnimatePresence> */}
    </div>
  );
}

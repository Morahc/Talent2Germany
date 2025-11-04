import type { Knowledge } from "@/types";
import KnowledgeItem from "./knowledge-item";
import { LucideBookX } from "lucide-react";
import { AnimatePresence } from "motion/react";

type KnowledgeListProps = { data: Knowledge[] };

export default function KnowledgeList({ data }: KnowledgeListProps) {
  if (data.length === 0) {
    return (
      <div className="p-6 flex flex-col justify-center items-center gap-2 border border-black shadow-b rounded-2xl h-90">
        <LucideBookX className="size-8" />
        <p>No entries available.</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      <div className="flex flex-col gap-4" data-testid="knowledge-list">
        {/* <div className="flex justify-between items-center gap-2">
        <div className="border border-black flex items-center gap-2 rounded-md px-3 py-2 lg:w-1/3 mb-4">
          <Search className="text-muted-foreground" />
          <Input className="border-none shadow-none" placeholder="Search title" />
        </div>
        <Link to="/create" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <Plus />
          Add Idea
        </Link>
      </div> */}
        {data.map((item) => (
          <KnowledgeItem key={item.id} {...item} />
        ))}
      </div>
    </AnimatePresence>
  );
}

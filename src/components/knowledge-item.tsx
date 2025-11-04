import { motion } from "motion/react";

import type { Knowledge } from "@/types";
import { Button, buttonVariants } from "./ui/button";
import { Pencil, Trash } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useDeleteKnowledge } from "@/api/delete-knowledge";

type KnowledgeItemProps = Knowledge;

export default function KnowledgeItem({ id, title, description }: KnowledgeItemProps) {
  const { mutate: deleteKnowledge } = useDeleteKnowledge();

  return (
    <motion.div
      data-testid={`knowledge-item-${id}`}
      layout
      whileHover={{
        y: -3,
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 6px 0px 0 rgba(0, 0, 0)",
        scale: 1.01,
        transition: { type: "spring", stiffness: 400, damping: 20 },
      }}
      whileTap={{
        scale: 0.99,
      }}
      exit={{
        opacity: 0,
        x: -100,
        scale: 0.95,
        transition: { duration: 0.25, ease: "easeInOut" },
      }}
      className="bg-white p-3 lg:p-6 flex items-center justify-between gap-8 border border-black rounded-lg lg:rounded-2xl"
    >
      <div className="space-y-1">
        <h3 className="text-lg lg:text-xl font-bold w-fit">{title}</h3>
        <p className="text-sm text-muted-foreground tracking-wider">{description}</p>
      </div>
      <div className="flex items-center gap-2 lg:gap-4">
        <Link
          to="/$id"
          params={{ id }}
          className={buttonVariants({ variant: "outline", size: "sm" })}
          aria-label="update-btn"
        >
          <Pencil />
        </Link>
        <Button size={"sm"} onClick={() => deleteKnowledge(id)} aria-label="delete-btn">
          <Trash />
        </Button>
      </div>
    </motion.div>
  );
}

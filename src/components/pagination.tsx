import { Button } from "./ui/button";

type PaginationProps = {
  page: number;
  setPage: (page: number) => void;
  pages: number;
  items: number;
  next: number | null;
  prev: null | number;
};

export default function Pagination({ page, setPage, pages, next, prev }: PaginationProps) {
  function handlePrevious() {
    if (page > 1) {
      setPage(page - 1);
    }
  }
  function handleNext() {
    if (page < pages) {
      setPage(page + 1);
    }
  }
  return (
    <div className="space-y-2 pb-4">
      <div className="flex items-center gap-2">
        <Button
          variant={"outline"}
          disabled={prev == null}
          onClick={handlePrevious}
          className="rounded-e-none"
        >
          Prev
        </Button>
        <Button disabled={next == null} onClick={handleNext} className="rounded-s-none">
          Next
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Page {page} of {pages}
      </p>
    </div>
  );
}

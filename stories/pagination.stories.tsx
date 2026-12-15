import { useState } from "react";
import { expect, fn } from "storybook/test";
import preview from "../.storybook/preview";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../src/components/pagination";

const meta = preview.meta({
  component: Pagination,
  tags: ["autodocs", "ai-generated"],
  parameters: {
    docs: {
      description: {
        component:
          "Page navigation. `PaginationLink`, `PaginationPrevious` and `PaginationNext` render links when given `href`, and buttons otherwise, for pages held in client state.",
      },
    },
  },
});

export const Links = meta.story({
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#page-1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#page-3">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#page-3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
    await expect(canvas.getByRole("link", { name: "Go to next page" })).toHaveAttribute(
      "href",
      "#page-3",
    );
  },
});

function visiblePages(page: number, pageCount: number) {
  const start = Math.max(1, Math.min(page - 2, pageCount - 4));
  const end = Math.min(pageCount, start + 4);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function ClientPagination({
  pageCount,
  onPageChange,
}: {
  pageCount: number;
  onPageChange: (page: number) => void;
}) {
  const [page, setPage] = useState(1);
  const goTo = (next: number) => {
    setPage(next);
    onPageChange(next);
  };

  return (
    <Pagination aria-label="Members pages" className="justify-end">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            label="Önceki"
            aria-label="Önceki sayfa"
            disabled={page <= 1}
            onClick={() => goTo(page - 1)}
          />
        </PaginationItem>
        {visiblePages(page, pageCount).map((number) => (
          <PaginationItem key={number}>
            <PaginationLink isActive={number === page} onClick={() => goTo(number)}>
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            label="Sonraki"
            aria-label="Sonraki sayfa"
            disabled={page >= pageCount}
            onClick={() => goTo(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

const onPageChange = fn();

export const ClientState = meta.story({
  render: () => <ClientPagination pageCount={8} onPageChange={onPageChange} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Önceki sayfa" })).toBeDisabled();

    await userEvent.click(canvas.getByRole("button", { name: "Sonraki sayfa" }));
    await expect(onPageChange).toHaveBeenLastCalledWith(2);
    await expect(canvas.getByRole("button", { name: "2" })).toHaveAttribute("aria-current", "page");

    await userEvent.click(canvas.getByRole("button", { name: "5" }));
    await expect(canvas.getByRole("button", { name: "7" })).toBeInTheDocument();
  },
});

export const SinglePage = meta.story({
  render: () => <ClientPagination pageCount={1} onPageChange={() => {}} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Önceki sayfa" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Sonraki sayfa" })).toBeDisabled();
  },
});

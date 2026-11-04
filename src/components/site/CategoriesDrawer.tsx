import * as React from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Grid2x2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { categories } from "@/data/catalog";

type DrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

export function useCategoriesDrawer() {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) throw new Error("useCategoriesDrawer must be used within CategoriesDrawerProvider");
  return ctx;
}

/**
 * Slide-in drawer that lists every category (with its subcategories)
 * for quick selection. Opened from the "All Categories" button and
 * the "View All" links on the homepage.
 */
export function CategoriesDrawerProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <DrawerContext.Provider value={{ open, setOpen }}>
      {children}

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="flex w-full flex-col gap-0 bg-card p-0 sm:max-w-[340px]">
          <SheetHeader className="border-b border-border px-5 py-4 text-left">
            <SheetTitle className="flex items-center gap-2 text-[15px] font-semibold text-ink">
              <Grid2x2 className="h-4 w-4 text-brand" /> All Categories
            </SheetTitle>
            <SheetDescription className="text-[12px] text-ink-soft">
              {categories.length} categories to explore
            </SheetDescription>
          </SheetHeader>

          <nav className="flex-1 overflow-y-auto px-3 py-3">
            <ul className="space-y-1">
              {categories.map(({ slug, name, tagline, Icon }) => (
                <li key={slug}>
                  <Link
                    to="/category/$slug"
                    params={{ slug }}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-soft"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft group-hover:bg-card">
                      <Icon className="h-4 w-4 text-brand" />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate text-[13px] font-medium text-ink">
                        {name}
                      </span>
                      <span className="block truncate text-[11px] text-ink-soft">{tagline}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </DrawerContext.Provider>
  );
}

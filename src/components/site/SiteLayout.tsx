import type { ReactNode } from "react";
import { CartProvider } from "./CartProvider";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CategoriesDrawerProvider } from "./CategoriesDrawer";

/**
 * Shared storefront chrome: categories drawer + cart provider + header/footer.
 * Every customer-facing page renders its content inside <SiteLayout>.
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <CategoriesDrawerProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-page">
          <SiteHeader />
          <main className="flex-1 pt-1">{children}</main>
          <SiteFooter />
        </div>
      </CartProvider>
    </CategoriesDrawerProvider>
  );
}

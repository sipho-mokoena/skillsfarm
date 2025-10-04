"use client";
import { FrameworkProvider } from "fumadocs-core/framework";
import { SidebarProvider } from "fumadocs-ui/contexts/sidebar";

type FrameworkProps = {
  usePathname: () => string;
  useParams: () => Record<string, string | string[]>;
  useRouter: () => {
    push: (...args: unknown[]) => void;
    refresh: () => void;
    replace?: (...args: unknown[]) => void;
  };
};

const frameworkImpl: FrameworkProps = {
  usePathname: () => "",
  useParams: () => ({}) as Record<string, string | string[]>,
  useRouter: () => ({ push: () => {}, refresh: () => {}, replace: () => {} }),
};

export default function DocsFrameworkProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FrameworkProvider {...frameworkImpl}>
      <SidebarProvider>{children}</SidebarProvider>
    </FrameworkProvider>
  );
}

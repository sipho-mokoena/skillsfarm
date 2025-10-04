import { DocsLayout } from "fumadocs-ui/layouts/docs";
import DocsFrameworkProvider from "@/components/DocsFrameworkProvider";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <DocsFrameworkProvider>
      <DocsLayout tree={source.pageTree} {...baseOptions()}>
        {children}
      </DocsLayout>
    </DocsFrameworkProvider>
  );
}

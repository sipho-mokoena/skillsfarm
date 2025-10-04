import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
  metaSchema,
} from "fumadocs-mdx/config";

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
// Explicitly annotate `docs` to avoid TypeScript inferring zod types from the
// return type of `defineDocs` which would make the exported type non-portable
// during Next.js build emit. A portable, looser type prevents the build error.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const _docs = defineDocs({
  docs: {
    schema: frontmatterSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// Portable type to avoid exporting zod-inferred types from this module.
type PortableDocs = {
  toFumadocsSource(): unknown;
  [key: string]: unknown;
};

// Export a portable-typed `docs` symbol so the module doesn't expose zod-inferred types.
export const docs: PortableDocs = _docs as unknown as PortableDocs;

export default defineConfig({
  mdxOptions: {
    // MDX options
  },
});

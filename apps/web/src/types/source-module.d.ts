// @ts-nocheck
declare module "@/.source" {
  export const docs: {
    toFumadocsSource(): any;
    // allow any additional access
    [key: string]: any;
  };
  export default docs;
}

// Minimal augmentations for fumadocs types used in the app
declare module "fumadocs-core/source" {
  export type PageData = {
    title?: string;
    getText?(key: string): Promise<string> | string;
    [key: string]: any;
  };

  export type Source<T = any> = any;

  export function loader(opts: {
    baseUrl: string;
    source: any;
    plugins?: any[];
  }): any;
  export type InferPageType<S> = any;
}

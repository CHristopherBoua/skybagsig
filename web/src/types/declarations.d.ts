declare module "next" {
  export interface Metadata {
    title?: string;
    description?: string;
    [key: string]: unknown;
  }
  export interface NextConfig {
    [key: string]: unknown;
  }
  export interface Viewport {
    themeColor?: string;
    [key: string]: unknown;
  }
  const next: unknown;
  export default next;
}

declare module "next/dist/lib/metadata/types/metadata-interface.js" {
  export interface Metadata {
    title?: string;
    description?: string;
    [key: string]: unknown;
  }
  export type ResolvingMetadata = (...args: unknown[]) => unknown;
  export type ResolvingViewport = (...args: unknown[]) => unknown;
}

declare module "next/dist/build/segment-config/app/app-segment-config.js" {
  export type AppSegmentConfig = Record<string, unknown>;
  export type InstantConfigForTypeCheckInternal = Record<string, unknown>;
  export type Prefetch = Record<string, unknown>;
  export type EnsureStatic = Record<string, unknown>;
}

declare module "next/types.js" {
  export type PageProps = Record<string, unknown>;
  export type LayoutProps<T = string> = { params?: Promise<Record<string, string>>; children?: React.ReactNode };
  export type ResolvingMetadata = (...args: unknown[]) => unknown;
  export type ResolvingViewport = (...args: unknown[]) => unknown;
  const types: unknown;
  export default types;
}
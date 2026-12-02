export {};

declare global {
  interface Window {
    __setTheme?: (theme: "light" | "dark" | null) => void;
  }
}

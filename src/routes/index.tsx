import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-12 text-center">
        <h1 className="text-5xl font-bold sm:text-6xl">Welcome to Your Project</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          This is the home page for your app. Replace this content with your own components,
          routes, and page layout.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href="#"
            className="inline-flex rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Get started
          </a>
          <a
            href="#"
            className="inline-flex rounded-md border border-input bg-background px-6 py-3 text-base font-semibold text-foreground transition hover:bg-accent"
          >
            Open your UI
          </a>
        </div>
      </div>
    </main>
  );
}

function Index() {
  return <HomePage />;
}

"use client";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="main" className="wrap lost">
      <h1>This page didn&rsquo;t load</h1>
      <p className="lede">Something broke while showing it. Trying again usually works.</p>
      <p className="actions">
        <button type="button" className="button" onClick={() => retry()}>
          Try again
        </button>
      </p>
    </main>
  );
}

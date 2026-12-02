"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap flex min-h-svh flex-col items-start justify-center">
      <h1 className="title">This page failed to load.</h1>
      <p className="lead mt-6">Try again. If it keeps happening, come back in a few minutes.</p>
      <button type="button" onClick={reset} className="btn btn-solid mt-10">Try again</button>
    </div>
  );
}

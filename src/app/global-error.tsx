"use client";

import { IGlobalErrorProps } from "./error.model";

export default function GlobalError({ reset }: IGlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <main>
          <h1>Application error</h1>
          <p>An unexpected error occurred</p>
          <button type="button" onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}

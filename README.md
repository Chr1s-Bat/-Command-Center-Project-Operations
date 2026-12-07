# My First App: Military Command Center

Next.js 16 app by **Christian G. Babatuan** (BSIT-3, Section 2).
Midterm Assignment 4: Dynamic Routes, Loading and Error.

## How to run

```
npm install
npm run dev
```

Then open http://localhost:3000

| URL | What it shows |
| --- | --- |
| `/projects` | List of all mission files (projects) |
| `/projects/recon-drone-tracker` | A project page (loading screen shows for 2 seconds first) |
| `/projects/broken` | The error screen (with a Try again button) |
| `/projects/anything-else` | The not-found screen |

## Answers

### 1. Why do we `await params` in Next.js 16?
In Next.js 16, `params` is a Promise, not a plain object. The values from the URL are
only available once that Promise resolves, so we use `await params` before reading
`slug`. This lets Next.js prepare the parts of a page that do not depend on the
request while it waits for the parts that do.

### 2. When does `loading.tsx` show, and when does `error.tsx` show?
`loading.tsx` shows while the page is still being prepared, such as during our
2-second delay, and it is replaced by the page once it is ready. `error.tsx` shows
when something throws an error while the page is rendering, like when we visit
`/projects/broken`.

### 3. Why must `error.tsx` start with `"use client"`?
An error boundary has to run in the browser. It needs to catch the error there and
respond to clicks, such as the Try again button that calls `retry`. Server Components
cannot handle click events, so `error.tsx` must be a Client Component.

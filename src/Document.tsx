import type { ParentProps } from "solid-js";

const TITLE = "alicedcodes";
const DESCRIPTION = "An amateur programmer from Australia.";
const PUBLIC_URL = "https://alicedcodes.github.io";

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />

        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="author" content="Alice Driscoll" />
        <link rel="canonical" href={PUBLIC_URL} />

        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PUBLIC_URL} />

        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body>{props.children}</body>
    </html>
  );
}

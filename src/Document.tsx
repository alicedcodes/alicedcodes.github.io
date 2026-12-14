import type { ParentProps } from "solid-js";

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#F5F5F4" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1C1917" media="(prefers-color-scheme: dark)" />

        <title>alicedcodes</title>
      </head>
      <body class="bg-background pb-[env(safe-area-inset-bottom)] text-primary">
        {props.children}
      </body>
    </html>
  );
}

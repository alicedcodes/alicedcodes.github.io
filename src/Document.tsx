import type { ParentProps } from "solid-js";

export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />

        <title>alicedcodes</title>
      </head>
      <body class="bg-background pb-[env(safe-area-inset-bottom)] text-primary">
        {props.children}
      </body>
    </html>
  );
}

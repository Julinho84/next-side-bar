import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const theme = `${process.env.NEXT_THEME?? ''}`;
  return (
    <Html lang="en" suppressHydrationWarning className={theme}>
      <Head />
      <body className="antialiased" suppressHydrationWarning>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

export const metadata = {
  title: 'Calculator App',
  description: 'Simple Next.js calculator',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

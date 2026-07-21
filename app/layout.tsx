import './globals.css';

export const metadata = {
  title: 'Project IDRA',
  description: 'Every ride starts somewhere.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

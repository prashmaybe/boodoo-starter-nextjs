import 'boodoo/css';
import 'haticons/css';

export const metadata = {
  title: 'Boodoo + Next.js Starter',
  description: 'Next.js App Router starter powered by Boodoo CSS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

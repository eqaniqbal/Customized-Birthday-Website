import './globals.css';

export const metadata = {
  title: 'Kukku Birthday Surprise',
  description: 'A cute interactive birthday surprise website',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}

import './globals.css';

export const metadata = {
  title: 'Full Stack Portfolio | IIIT Raichur',
  description:
    'Portfolio of a 3rd year CSE student at IIIT Raichur showcasing skills, projects, and experience.'
};

export const viewport = {
  themeColor: '#090909',
  colorScheme: 'dark'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

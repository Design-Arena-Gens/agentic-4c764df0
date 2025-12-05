import './globals.css';

export const metadata = {
  title: 'NextGen Studio',
  description:
    'Create cinematic videos, concept art, immersive soundscapes, and perfect prompts in one creative workspace.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


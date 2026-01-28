// src/app/layout.js
import './global.css'; // Pastikan hanya satu titik jika di folder yang sama

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
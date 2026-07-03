import './globals.css'

export const metadata = {
  title: 'GolPool — Tu quiniela, sin excel',
  description: 'Crea una quiniela deportiva en 2 minutos y sigue la tabla de posiciones en vivo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}

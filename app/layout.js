export const metadata = {
  title: 'ZOOM | Dia dos Namorados',
  description: 'O presente perfeito para ela — Zoom Calçados',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}

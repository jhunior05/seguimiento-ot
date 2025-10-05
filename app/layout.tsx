
export const metadata = { title: "Sistema OT", description: "Seguimiento de Órdenes de Trabajo" };

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

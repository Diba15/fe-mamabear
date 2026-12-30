export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* TODO (Group A): Header / Navbar Online Store */}
      <main className="flex-1">{children}</main>
      {/* TODO (Group A): Footer Online Store */}
    </div>
  );
}

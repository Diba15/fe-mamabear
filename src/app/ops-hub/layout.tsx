export default function OpsHubLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      {/* TODO (Group B): Sidebar Ops Hub */}
      <div className="flex flex-1 flex-col">
        {/* TODO (Group B): Topbar Ops Hub */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

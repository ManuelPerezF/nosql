export function AppHeader() {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">MovieStream Admin</h1>
        <p className="text-sm text-muted-foreground">
          Explora y modifica tu modelo documental NoSQL — películas e interacciones
        </p>
      </div>
    </header>
  );
}

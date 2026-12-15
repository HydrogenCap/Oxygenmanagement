export function GapNote({ children }: { children: string }) {
  return (
    <p className="border border-dashed border-foreground/35 bg-secondary px-4 py-3 text-sm text-foreground">
      {children}
    </p>
  );
}

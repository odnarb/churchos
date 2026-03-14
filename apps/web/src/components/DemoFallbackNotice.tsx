export function DemoFallbackNotice({ message }: { message: string }) {
  return (
    <section className="dashboard-warning" role="alert">
      <strong>Backend unavailable.</strong>
      <p>{message}</p>
    </section>
  );
}

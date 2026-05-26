export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "ui-sans-serif, system-ui" }}>
      <h1>Trinity Platform</h1>
      <p>
        Headless commerce orchestration layer. The HTTP surface is at{" "}
        <code>POST /api/checkout</code>.
      </p>
      <p>
        See <code>README.md</code> for architecture and{" "}
        <code>.env.example</code> for required credentials.
      </p>
    </main>
  );
}

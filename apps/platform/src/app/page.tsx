import { KNOWN_MODULES } from "@muhand-os/module-sdk";

export default function Home() {
  return (
    <main>
      <h1>Muhand OS</h1>
      <p>Phase 0 skeleton. The central dashboard arrives in Phase 1.</p>
      <h2>Modules</h2>
      <ul>
        {Object.entries(KNOWN_MODULES).map(([id, m]) => (
          <li key={id}>
            <code>{id}</code>: {m.status}
          </li>
        ))}
      </ul>
    </main>
  );
}

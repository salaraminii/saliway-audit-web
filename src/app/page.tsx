import Link from "next/link";

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1>Saliway AI Audit</h1>
      <p>
        Find where AI can help your small business, and what to do first. The audit asks a
        short list of yes/no questions and gives a priority list of AI opportunities.
      </p>
      <p>
        <Link href="/questions">See the audit questions</Link>
      </p>
    </main>
  );
}

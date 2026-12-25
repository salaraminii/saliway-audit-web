import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";

export default function QuestionsPage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <p>
        <Link href="/">Back to start</Link>
      </p>
      <h1>Audit questions</h1>
      <p>Answer each question with yes or no. The audit uses your answers to find AI opportunities.</p>
      <ol>
        {QUESTIONS.map((q) => (
          <li key={q.key} style={{ marginBottom: "0.75rem" }}>
            {q.text}
          </li>
        ))}
      </ol>
      <p>{QUESTIONS.length} questions in total.</p>
    </main>
  );
}

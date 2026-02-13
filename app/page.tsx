import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl p-6">
        <h1 className="text-3xl font-bold mb-4">Pet Judge AI</h1>
        <p className="mb-6">
          Talk to an adorable, sarcastic pet powered by an LLM.
        </p>
        <Link
          href="/pets/cat"
          className="bg-indigo-600 px-4 py-2 rounded"
        >
          Chat with the cat
        </Link>
      </div>
    </main>
  );
}


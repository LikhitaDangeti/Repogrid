import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <h1 className="text-lg font-semibold">Repogrid</h1>
      <Link className="mt-3 inline-block underline" href="/workspace">
        Open workspace
      </Link>
    </main>
  );
}

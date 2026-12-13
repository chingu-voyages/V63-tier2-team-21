import { useState } from "react";

export default function PromoGenerator({ event, onGenerateCopy }) {
  const [audience, setAudience] = useState("First-time attendees");
  const [purpose, setPurpose] = useState("Get sign-ups");
  const [tone, setTone] = useState("Friendly");
  const [cta, setCta] = useState("Sign up today!");

  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const name = (event?.title || event?.name || "").trim();
  const date = (event?.date || "").trim();
  const location = (event?.location || "").trim();
  const link = (event?.registrationUrl || event?.registrationLink || "").trim();

  const missing = [];
  if (!name) missing.push("name");
  if (!date) missing.push("date");
  if (!location) missing.push("location");

  async function handleGenerate(e) {
    e.preventDefault();
    setError("");

    if (!event || missing.length > 0) {
      setError(
        `Please add missing event details first: ${missing.join(", ")}.`
      );
      return;
    }

    setLoading(true);
    try {
      const text = await onGenerateCopy({
        event: { name, date, location, link },
        brief: { audience, purpose, tone, cta },
      });
      setDraft(typeof text === "string" ? text : "");
    } catch {
      setError("Something went wrong. Your text in the box was kept.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl rounded border p-4">
      <h2 className="text-lg font-bold">Promo Copy Generator</h2>

      {missing.length > 0 && (
        <p className="mt-2 rounded bg-yellow-100 p-2 text-sm">
          Missing event info: {missing.join(", ")}. Please fill those in first.
        </p>
      )}

      {error && (
        <p className="mt-2 rounded bg-red-100 p-2 text-sm text-red-800">
          {error}
        </p>
      )}

      <form onSubmit={handleGenerate} className="mt-4 space-y-3">
        <div>
          <label className="block text-sm font-medium">Target audience</label>
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="mt-1 w-full rounded border p-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Purpose</label>
          <input
            type="text"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="mt-1 w-full rounded border p-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Tone</label>
          <input
            type="text"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="mt-1 w-full rounded border p-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Call to action</label>
          <input
            type="text"
            value={cta}
            onChange={(e) => setCta(e.target.value)}
            className="mt-1 w-full rounded border p-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !event || missing.length > 0}
          className="w-full rounded bg-blue-600 px-4 py-2 text-sm text-white disabled:opacity-50 sm:w-auto"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      <div className="mt-4">
        <label className="block text-sm font-medium">Editable promo text</label>
        <textarea
          rows={5}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Your generated text will appear here..."
          className="mt-1 w-full rounded border p-2 text-sm"
        />
      </div>
    </div>
  );
}

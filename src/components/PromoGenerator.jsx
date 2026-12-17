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

    if (!event) {
      setError("Please select or create an event first.");
      return;
    }

    if (missing.length > 0) {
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
  const inputClass =
    "mt-1 min-h-11 w-full rounded-lg border border-[#86BCDE] bg-white px-3 py-2 text-base text-[#0F273F] placeholder:text-[#0F273F]/50 focus:border-[#065E98] focus:ring-2 focus:ring-[#2FA6B0] focus:outline-none";

  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-[#86BCDE]/60 bg-white p-4 shadow-xs sm:p-6">
      <h2 className="text-lg font-bold text-[#0F273F] sm:text-xl">
        Promo Copy Generator
      </h2>

      {/* [S6.5] Show a clearer empty state when no event exists yet */}
      {!event ? (
        <p
          role="status"
          className="mt-3 rounded-lg border border-[#86BCDE]/60 bg-[#86BCDE]/10 px-3 py-2 text-base text-[#0F273F]/80"
        >
          No event selected yet. Create or select an event first to generate
          promo copy.
        </p>
      ) : (
        missing.length > 0 && (
          <p
            role="status"
            className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-base text-[#0F273F]"
          >
            Missing event info: {missing.join(", ")}. Please fill those in
            first.
          </p>
        )
      )}

      {error && (
        <p
          role="alert"
          className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-base text-red-800"
        >
          {error}
        </p>
      )}

      <form onSubmit={handleGenerate} className="mt-4 space-y-3.5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="promo-audience"
              className="block text-base font-medium text-[#0F273F]"
            >
              Target audience
            </label>
            <input
              id="promo-audience"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="promo-purpose"
              className="block text-base font-medium text-[#0F273F]"
            >
              Purpose
            </label>
            <input
              id="promo-purpose"
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="promo-tone"
              className="block text-base font-medium text-[#0F273F]"
            >
              Tone
            </label>
            <input
              id="promo-tone"
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="promo-cta"
              className="block text-base font-medium text-[#0F273F]"
            >
              Call to action
            </label>
            <input
              id="promo-cta"
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !event || missing.length > 0}
          className="min-h-11 w-full cursor-pointer rounded-lg bg-[#065E98] px-4 py-2 text-base font-semibold text-white transition-colors hover:bg-[#2FA6B0] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:opacity-100 sm:w-auto"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </form>

      <div className="mt-5">
        <label
          htmlFor="promo-draft"
          className="block text-base font-medium text-[#0F273F]"
        >
          Editable promo text
        </label>
        <textarea
          id="promo-draft"
          rows={5}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Your generated text will appear here..."
          className={`${inputClass} min-h-28`}
        />
      </div>
    </div>
  );
}

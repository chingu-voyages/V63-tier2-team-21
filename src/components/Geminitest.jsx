
import { useState } from "react";

export default function GeminiTest() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGeminiCall = async () => {
    setLoading(true);
    setResponse("");
    setError("");

    try {
      const result = await fetch(
        "/.netlify/functions/test-gemini",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        }
      );

      const responseText = await result.text();

let data;

try {
  data = JSON.parse(responseText);
} catch {
  throw new Error(
    responseText || `Server returned an invalid response (${result.status})`
  );
}

if (!result.ok) {
  throw new Error(data.message || "Gemini request failed");
}

if (!data.success) {
  throw new Error(data.message || "Gemini request failed");
}

setResponse(data.message);

      if (!result.ok) {
        throw new Error(data.message || "Gemini request failed");
      }

      setResponse(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={handleGeminiCall}
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? "Asking Gemini..." : "Ask Gemini"}
      </button>

      {response && (
        <div className="mt-4 rounded border p-4">
          <h3 className="font-bold">Gemini Response</h3>
          <p>{response}</p>
        </div>
      )}

      {error && (
        <p className="mt-4 text-red-600">{error}</p>
      )}
    </div>
  );
}

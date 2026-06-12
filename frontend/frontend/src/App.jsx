import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const summarizeNotes = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post("http://127.0.0.1:8000/summarize", {
        text,
      });

      setSummary(response.data.summary);
    } catch (error) {
      setSummary("Something went wrong.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[180px] opacity-20 top-0 left-0"></div>
      <div className="absolute w-96 h-96 bg-cyan-500 rounded-full blur-[180px] opacity-20 bottom-0 right-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-10">
          <span className="px-4 py-2 rounded-full bg-white/10 text-cyan-300 border border-cyan-500/20 text-sm">
            AI Powered
          </span>

          <h1 className="text-6xl md:text-7xl font-black text-white mt-5 leading-tight">
            Smart Notes
            <br />
            Summarizer
          </h1>

          <p className="text-slate-400 text-lg mt-4 max-w-2xl">
            Convert lengthy notes into structured summaries using modern AI.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <div className="flex justify-between mb-4">
              <h2 className="text-white text-xl font-bold">Your Notes</h2>

              <span className="text-slate-400 text-sm">
                {text.length} chars
              </span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your notes here..."
              className="w-full h-[500px] bg-transparent text-white outline-none resize-none"
            />

            <button
              onClick={summarizeNotes}
              disabled={loading}
              className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-lg hover:scale-[1.02] transition-all duration-300"
            >
              {loading ? "Generating Summary..." : "✨ Generate Summary"}
            </button>
          </div>

          {/* Summary Panel */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-xl font-bold">AI Summary</h2>

              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
            </div>

            <div className="h-[570px] overflow-y-auto text-slate-200 leading-8 whitespace-pre-wrap">
              {summary ? (
                summary
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500 text-center">
                  Your AI-generated summary will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

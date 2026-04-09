/// <reference types="vite/client" />
import { useEffect, useRef, useState } from "react";
import { getPlants, getChatHistory, saveChatHistory, clearChatHistory, type ChatMessage, type Plant } from "@/src/lib/store";
import { Card, CardContent } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Paperclip, Send, Trash2, Bot, User } from "lucide-react";

const GEMINI_API_KEY = ((import.meta.env as any).VITE_GEMINI_API_KEY || (process.env as any).GEMINI_API_KEY);
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are PlantPal AI, a friendly and expert plant care assistant. You help users:
- Diagnose plant diseases, pests, and health issues (especially from photos)
- Give specific watering, fertilizing, and care recommendations
- Identify plants from descriptions or photos
- Suggest ideal growing conditions (light, humidity, soil type)
- Answer general plant care and gardening questions

Be warm, concise, and always give practical actionable advice. When a photo is shared, describe what you see in detail and give a diagnosis.`;

export default function DiagnosePage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [attachedImage, setAttachedImage] = useState<{ base64: string; mimeType: string; preview: string; name: string } | null>(null);
  const [selectedPlant, setSelectedPlant] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages(getChatHistory());
    setPlants(getPlants());
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { alert("Image must be under 4MB"); return; }
    const reader = new FileReader();
    reader.onload = (ev: ProgressEvent<FileReader>) => {
      const dataUrl = ev.target?.result as string;
      setAttachedImage({
        base64: dataUrl.split(",")[1],
        mimeType: file.type,
        preview: dataUrl,
        name: file.name,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  async function sendMessage() {
    const text = input.trim();
    if (!text && !attachedImage) return;

    const userMsg: ChatMessage = { role: "user", text: text || "(Attached a photo)", ts: Date.now() };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    const imgSnapshot = attachedImage;
    setAttachedImage(null);
    setLoading(true);

    // Build context from selected plant
    const plant = plants.find((p: Plant) => p.id === selectedPlant);
    const plantCtx = plant
      ? `\n\nThe user is asking about their plant: "${plant.name}" (${plant.species || "unknown species"}). Health status: ${plant.healthStatus}. Location: ${plant.location}. Light: ${plant.light}. Water every ${plant.waterFreqDays} days. Notes: ${plant.notes || "none"}.`
      : plants.length > 0
      ? `\n\nThe user has ${plants.length} plants: ${plants.map((p: Plant) => `${p.name} (${p.healthStatus})`).join(", ")}.`
      : "";

    // Build Gemini API contents
    const contents = [
      // System as first user turn (Gemini doesn't have system role)
      { role: "user", parts: [{ text: SYSTEM_PROMPT + plantCtx }] },
      { role: "model", parts: [{ text: "Got it! I'm ready to help with plant care. What can I assist you with?" }] },
      // Past conversation (last 10 messages)
      ...messages.slice(-10).map((m: ChatMessage) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
      // Current message
      {
        role: "user",
        parts: [
          ...(imgSnapshot ? [{ inlineData: { mimeType: imgSnapshot.mimeType, data: imgSnapshot.base64 } }] : []),
          { text: text || "Please diagnose this plant from the photo. What do you see and what care does it need?" },
        ],
      },
    ];

    try {
      if (!GEMINI_API_KEY) {
        throw new Error("Gemini API key not configured. Please set GEMINI_API_KEY or VITE_GEMINI_API_KEY environment variable.");
      }

      const res = await fetch(GEMINI_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents }),
      });
      const data = await res.json();
      console.log("FULL RESPONSE:", data);

      if (!res.ok || data.error) {
        const errorMsg = data.error?.message || `API Error (${res.status}): ${JSON.stringify(data.error)}`;
        throw new Error(errorMsg);
      }

      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't get a response. Please try again.";
      const botMsg: ChatMessage = { role: "model", text: reply, ts: Date.now() };
      const finalMsgs = [...newMsgs, botMsg];
      setMessages(finalMsgs);
      saveChatHistory(finalMsgs);
      setLoading(false);
    } catch (err) {
      console.error("Gemini Error:", err);
      const errorText = err instanceof Error ? err.message : "Unknown error occurred";
      const errorMsg: ChatMessage = { role: "model", text: `Error: ${errorText}`, ts: Date.now() };
      setMessages([...newMsgs, errorMsg]);
      setLoading(false);
    }
  }

  function handleClear() {
    if (confirm("Clear all chat history?")) {
      clearChatHistory();
      setMessages([]);
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-h-[800px]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Plant Assistant</h1>
          <p className="text-slate-500 text-sm">Ask anything — or attach a photo for instant diagnosis</p>
        </div>
        <div className="flex gap-2 items-center">
          {plants.length > 0 && (
            <select value={selectedPlant} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedPlant(e.target.value)}
              className="text-sm border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
              <option value="">No plant context</option>
              {plants.map((p: Plant) => <option key={p.id} value={p.id}>{p.imageEmoji} {p.name}</option>)}
            </select>
          )}
          <Button variant="outline" size="sm" onClick={handleClear} className="gap-1 text-slate-400">
            <Trash2 size={14}/> Clear
          </Button>
        </div>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3 text-slate-400">
              <Bot size={48} className="text-[var(--color-primary-light)]" />
              <div>
                <p className="font-semibold text-slate-600">PlantPal AI is ready!</p>
                <p className="text-sm mt-1">Ask about care schedules, disease symptoms,<br/>or attach a photo for a diagnosis.</p>
              </div>
              <div className="grid grid-cols-1 gap-2 mt-2 w-full max-w-sm">
                {["Why are my plant's leaves turning yellow?", "How often should I water a cactus?", "My plant has white spots — what is it?"].map(q => (
                  <button key={q} onClick={() => setInput(q)}
                    className="text-left text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-[var(--color-primary)] hover:bg-green-50 text-slate-600 transition-colors">
                    💬 {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg: ChatMessage, i: number) => (
            <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs
                ${msg.role === "user" ? "bg-slate-400" : "bg-[var(--color-primary)]"}`}>
                {msg.role === "user" ? <User size={14}/> : <Bot size={14}/>}
              </div>
              <div className={`max-w-[80%] space-y-1 ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col`}>
                {msg.role === "user" && (msg as any).imagePreview && (
                  <img src={(msg as any).imagePreview} className="rounded-xl max-w-[180px] border border-slate-200" alt="attached"/>
                )}
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
                  ${msg.role === "user"
                    ? "bg-[var(--color-primary)] text-white rounded-tr-sm"
                    : "bg-slate-100 text-slate-800 rounded-tl-sm"}`}>
                  {msg.text}
                </div>
                <p className="text-xs text-slate-400 px-1">
                  {new Date(msg.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-white"/>
              </div>
              <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1 items-center h-4">
                  {[0, 150, 300].map(d => (
                    <span key={d} className="w-2 h-2 bg-[var(--color-primary-light)] rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }}/>
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef}/>
        </CardContent>

        {/* Input area */}
        <div className="border-t border-slate-100 p-4 space-y-2">
          {/* Image preview */}
          {attachedImage && (
            <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
              <img src={attachedImage.preview} className="w-10 h-10 rounded-lg object-cover border border-green-200" alt="preview"/>
              <span className="text-xs font-medium text-green-700 flex-1">{attachedImage.name}</span>
              <Button size="sm" variant="ghost" onClick={() => setAttachedImage(null)} className="text-slate-400 h-6 w-6 p-0">✕</Button>
            </div>
          )}

          <div className="flex gap-2 items-end">
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange}/>
            <Button variant="outline" size="icon" onClick={() => fileInputRef.current?.click()}
              title="Attach photo" className="flex-shrink-0">
              <Paperclip size={16}/>
            </Button>
            <textarea
              value={input}
              onChange={e => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px"; }}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Ask about plant care, diseases, watering… (Enter to send)"
              rows={1}
              className="flex-1 resize-none px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--color-background)] min-h-[42px] max-h-[120px]"
            />
            <Button onClick={sendMessage} disabled={loading || (!input.trim() && !attachedImage)} className="gap-1 flex-shrink-0">
              <Send size={15}/> Send
            </Button>
          </div>
          <p className="text-xs text-slate-400 text-center">Powered by Gemini AI · Shift+Enter for new line</p>
        </div>
      </Card>
    </div>
  );
}

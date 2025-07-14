import React, { useRef, useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Bot, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

const FAQS = [
  {
    q: "What is Beacon Global Foods?",
    a: "Beacon Global Foods is a leading provider of premium food distribution and supply chain solutions worldwide.",
  },
  {
    q: "How can I contact Beacon for business inquiries?",
    a: "You can use the contact form on our website or email us at info@beaconglobalfoods.com.",
  },
  {
    q: "What services does Beacon offer?",
    a: "We offer end-to-end food distribution, product development, regulatory consulting, and supply chain management.",
  },
  {
    q: "Where does Beacon operate?",
    a: "We serve clients across India and globally, with a focus on quality and reliability.",
  },
  {
    q: "How do I become a client or partner?",
    a: "Please reach out via our inquiry form or email, and our team will get in touch with you promptly.",
  },
  {
    q: "Can I get help with regulatory or export issues?",
    a: "Yes, our experts can assist with FSSAI, ISO, FDA, and other regulatory/export requirements.",
  },
];

// Enhanced: More options, categories, and smarter greeting handling
const CATEGORIES = [
  {
    name: "General",
    options: [
      "What is Beacon Global Foods?",
      "Where does Beacon operate?",
      "How do I become a client or partner?",
    ],
  },
  {
    name: "Contact & Support",
    options: [
      "How can I contact Beacon for business inquiries?",
      "Can I get help with regulatory or export issues?",
      "How do I request a quote?",
    ],
  },
  {
    name: "Services",
    options: [
      "What services does Beacon offer?",
      "Do you offer product development?",
      "Can you help with food safety compliance?",
    ],
  },
];

const initialOptions = [
  "What is Beacon Global Foods?",
  "How can I contact Beacon for business inquiries?",
  "What services does Beacon offer?",
  "Where does Beacon operate?",
  "How do I become a client or partner?",
  "Can I get help with regulatory or export issues?",
];

const Chatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hi! I can answer FAQs about Beacon or help with your inquiry. Type your question or select a common one below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showInitialOptions, setShowInitialOptions] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Handle sending a user message & getting AI reply
  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user" as const, text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      // Find FAQ answer or fallback
      const found = FAQS.find((faq) =>
        input.toLowerCase().includes(faq.q.toLowerCase().split(" ")[0])
      );
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: found
            ? found.a
            : "Thank you for your inquiry! Our team will get back to you soon, or you can email info@beaconglobalfoods.com.",
        },
      ]);
      setLoading(false);
    }, 800);
  };

  const handleInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  // If the Dialog is closed, reset input
  useEffect(() => {
    if (!open) {
      setInput("");
    }
  }, [open]);

  // Enhanced: Show options if user says hi/hello, and always on open
  useEffect(() => {
    if (messages.length === 1 && open) setShowInitialOptions(true);
    const last = messages[messages.length - 1]?.text?.toLowerCase();
    if (last && ["hi", "hello", "hey", "menu", "help"].includes(last.trim())) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "How can I help you today? Choose a category or type your question." },
      ]);
      setShowInitialOptions(true);
      setSelectedCategory(null);
    }
  }, [messages, open]);

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full shadow-2xl bg-[#FFA500] hover:bg-[#ffb733] text-[#070432] w-16 h-16 border-4 border-white/80"
              aria-label="Open chatbot"
              style={{ boxShadow: "0 8px 32px 0 rgba(255,165,0,0.18)" }}
            >
              <Bot className="w-8 h-8" />
            </Button>
          </DialogTrigger>
          <DialogContent className="p-0 max-w-[98vw] w-[500px] rounded-3xl shadow-2xl border-0 bg-gradient-to-br from-white via-[#FFF8E7] to-[#FFD580]">
            <DialogHeader className="border-b border-gray-100 px-8 py-6 bg-[#FFA500] rounded-t-3xl">
              <DialogTitle>
                <span className="flex items-center gap-2 text-white text-xl font-bold">
                  <Bot className="w-7 h-7 text-[#FFD580]" /> Beacon Chat Support
                </span>
                <span className="block text-sm text-[#FFF8E7] mt-1 font-normal">For FAQs & Inquiries about Beacon</span>
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col h-[600px] bg-gradient-to-br from-white via-[#FFF8E7] to-[#FFD580] rounded-b-3xl">
              <div
                ref={messagesRef}
                className="flex-1 px-8 py-6 overflow-y-auto space-y-4 custom-scrollbar"
                style={{scrollbarWidth:'thin'}}
              >
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      m.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <span
                      className={`px-4 py-2 rounded-2xl max-w-[80%] text-sm shadow-lg transition-all duration-200
                        ${m.sender === "user"
                          ? "bg-[#FFA500] text-white rounded-br-3xl rounded-tl-3xl"
                          : "bg-white/90 text-gray-900 border border-[#FFD580] rounded-bl-3xl rounded-tr-3xl"
                        }`}
                      style={{
                        boxShadow:
                          m.sender === "user"
                            ? "0 2px 12px 0 rgba(255,165,0,0.10)"
                            : "0 2px 8px 0 rgba(212,163,115,0.08)",
                      }}
                    >
                      {m.text}
                    </span>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <span className="px-4 py-2 rounded-2xl max-w-[80%] text-sm bg-white/90 text-gray-900 shadow flex items-center gap-2 border border-[#FFD580] animate-pulse">
                      <Loader2 className="animate-spin w-4 h-4 mr-2 text-[#FFA500]" />{" "}
                      Beacon is typing...
                    </span>
                  </div>
                )}
                {/* Enhanced: Show categories and options at the top or after hi/hello */}
                {showInitialOptions && (
                  <div className="my-4">
                    <div className="mb-1 font-semibold text-[#FFA500] text-sm">Choose a category:</div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.name}
                          className={`px-3 py-1 rounded-lg border text-xs font-medium shadow-sm transition ${selectedCategory === cat.name ? 'bg-[#FFA500] text-white border-[#FFA500]' : 'bg-[#FFF8E7] text-[#070432] border-[#FFD580] hover:bg-[#FFD580]'}`}
                          onClick={() => setSelectedCategory(cat.name)}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                    {selectedCategory && (
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.find((c) => c.name === selectedCategory)?.options.map((opt, i) => (
                          <button
                            key={i}
                            className="px-3 py-1 rounded-lg bg-[#FFF8E7] text-[#070432] hover:bg-[#FFD580] transition text-xs font-medium shadow-sm border border-[#FFD580]"
                            onClick={() => { setInput(opt); setShowInitialOptions(false); }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <div className="border-t border-gray-200 p-3 bg-white/80 flex items-center gap-2 rounded-b-3xl shadow-inner">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleInputKey}
                  placeholder={
                    loading ? "Waiting for reply..." : "Type your question..."
                  }
                  disabled={loading}
                  className="flex-1 px-4 py-2 rounded-lg border border-[#FFD580] focus:outline-none focus:ring-2 focus:ring-[#FFA500] bg-[#FFF8E7] text-gray-900 placeholder:text-gray-400 shadow-sm transition-all duration-200"
                  autoFocus
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="bg-[#FFA500] hover:bg-[#ffb733] text-[#070432] shadow-md"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <div className="border-t border-gray-100 bg-gradient-to-r from-[#FFF8E7] to-[#FFD580] px-6 py-2 text-xs text-gray-600 rounded-b-3xl">
                <div className="mb-1 font-semibold text-[#FFA500]">
                  Quick FAQs:
                </div>
                <div className="flex flex-wrap gap-2">
                  {FAQS.map((faq, i) => (
                    <button
                      key={i}
                      className="px-3 py-1 rounded-lg bg-[#FFD580] text-[#070432] hover:bg-[#ffb733] transition text-xs font-medium shadow-sm border border-[#FFD580]"
                      onClick={() => setInput(faq.q)}
                    >
                      {faq.q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default Chatbot;


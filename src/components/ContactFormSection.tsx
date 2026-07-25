"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Status = "idle" | "sending" | "sent" | "error";

function FormFields({
  name,
  email,
  message,
  setName,
  setEmail,
  setMessage,
  compact = false,
}: {
  name: string;
  email: string;
  message: string;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  setMessage: (v: string) => void;
  compact?: boolean;
}) {
  const fieldClass = compact
    ? "bg-transparent border-b border-lineStrong outline-none py-1 text-[10px] placeholder:text-ivoryFaint w-full"
    : "bg-transparent border-b border-lineStrong outline-none py-2 text-sm placeholder:text-ivoryFaint w-full focus:border-cyanBright transition-colors";

  return (
    <div className={compact ? "flex flex-col gap-3" : "flex flex-col gap-6"}>
      <div className={compact ? "flex flex-col gap-3" : "grid grid-cols-2 gap-6"}>
        <div>
          <label className={compact ? "text-[8px] text-ivoryFaint" : "font-mono text-[10px] uppercase tracking-wider text-ivoryFaint"}>
            Name
          </label>
          <input value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
        </div>
        <div>
          <label className={compact ? "text-[8px] text-ivoryFaint" : "font-mono text-[10px] uppercase tracking-wider text-ivoryFaint"}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label className={compact ? "text-[8px] text-ivoryFaint" : "font-mono text-[10px] uppercase tracking-wider text-ivoryFaint"}>
          Message
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={compact ? 2 : 3}
          className={fieldClass + " resize-none"}
        />
      </div>
    </div>
  );
}

export default function ContactFormSection({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />

          <motion.div
            className="relative w-full max-w-3xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background layer — swap this gradient div for a real photo:
                replace with <img src="/assets/contact-bg-photo.jpg" ... /> */}
            <div
              className="absolute -inset-10 -z-10 rounded-3xl opacity-40 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, var(--accentBright), transparent 60%), radial-gradient(circle at 80% 80%, var(--accent), transparent 55%)",
              }}
            />

            {/* Floating phone mockup, mirroring the same form at small scale */}
            <div className="hidden md:block absolute -left-16 -top-10 w-[180px] h-[360px] bg-panel border-[6px] border-ink rounded-[2rem] shadow-2xl p-4 rotate-[-8deg]">
              <div className="font-display italic text-sm mb-1 text-cyanBright">Let&rsquo;s</div>
              <div className="font-display text-lg mb-4">Connect</div>
              <FormFields
                compact
                name={name}
                email={email}
                message={message}
                setName={setName}
                setEmail={setEmail}
                setMessage={setMessage}
              />
              <div className="mt-4 border border-lineStrong rounded-full text-center py-1.5 text-[9px] uppercase tracking-wider">
                Submit
              </div>
            </div>

            <div className="relative bg-panel border border-line rounded-2xl p-8 md:p-12">
              <button
                onClick={() => onOpenChange(false)}
                className="absolute top-5 right-5 hover:text-cyanBright hover:rotate-90 transition-all duration-300"
                aria-label="Close form"
              >
                <svg width="20" height="20" viewBox="0 0 26 26" fill="none">
                  <path d="M2 2L24 24M24 2L2 24" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>

              <h3 className="font-display text-3xl md:text-4xl mb-2">
                Let&rsquo;s <span className="italic text-cyanBright">get</span> in touch
              </h3>
              <p className="text-sm text-ivoryDim mb-8 max-w-[45ch]">
                Have a project, an idea, or just want to say hi? Fill out the form and
                I&rsquo;ll get back to you.
              </p>

              {status === "sent" ? (
                <p className="text-cyanBright font-display text-xl py-8">
                  Thanks — your message is on its way. I&rsquo;ll reply soon.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <FormFields
                    name={name}
                    email={email}
                    message={message}
                    setName={setName}
                    setEmail={setEmail}
                    setMessage={setMessage}
                  />
                  <div className="flex items-center gap-4 mt-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 border border-lineStrong rounded-full px-7 py-3 font-mono text-xs uppercase tracking-widest hover:bg-cyanBright hover:text-ink hover:border-cyanBright transition-colors disabled:opacity-50"
                    >
                      {status === "sending" ? "Sending…" : "Submit"}
                    </button>
                    {status === "error" && (
                      <span className="text-xs text-red-400">
                        Couldn&rsquo;t send — try emailing directly instead.
                      </span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

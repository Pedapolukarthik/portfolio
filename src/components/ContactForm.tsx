export default function ContactForm() {
  return (
    <form className="glass grid gap-4 rounded-3xl p-6">
      <input
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-accent focus:outline-none"
        placeholder="Your name"
        type="text"
      />
      <input
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-accent focus:outline-none"
        placeholder="Your email"
        type="email"
      />
      <textarea
        className="min-h-[130px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-accent focus:outline-none"
        placeholder="Tell me about your opportunity..."
      />
      <button className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:shadow-[0_0_40px_rgba(124,92,255,0.6)]">
        Send Message
      </button>
    </form>
  );
}


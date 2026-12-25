import React, { useEffect, useState } from 'react';
import { Calendar, Check, Minus, Plus } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [slTime, setSlTime] = useState('10:20');
  const [people, setPeople] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    topic: 'Help me choose a safari',
    date: '',
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });

  useEffect(() => {
    const tick = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setSlTime(fmt.format(new Date()));
      } catch {
        setSlTime('10:20');
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-16 min-h-screen grid lg:grid-cols-12">
      {/* Left Dramatic Leopard Portrait */}
      <section className="lg:col-span-6 relative min-h-[420px] lg:min-h-[calc(100vh-4rem)] bg-obsidian flex items-end overflow-hidden">
        <img
          src="/images/hero-face.jpg"
          alt="Close-up portrait of a Sri Lankan leopard"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/28 to-obsidian/25" />

        <div className="relative z-10 p-8 sm:p-12 lg:p-14 space-y-3 text-white max-w-lg">
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl leading-[0.98]">
            Ask us first.
          </h1>
          <p className="text-sm sm:text-base text-white/85">
            It is {slTime} in Sri Lanka. We are at our desks and answer today.
          </p>
          <div className="flex flex-wrap gap-5 pt-2 text-sm font-semibold underline decoration-white/40 underline-offset-4">
            <a href="tel:+94470000000" className="hover:text-amber-diviya transition-colors">
              +94 47 000 0000
            </a>
            <a
              href="mailto:hello@diviya.example"
              className="hover:text-amber-diviya transition-colors"
            >
              hello@diviya.example
            </a>
          </div>
        </div>
      </section>

      {/* Right Clean Inquiry Form */}
      <section className="lg:col-span-6 bg-cream text-obsidian px-6 sm:px-10 lg:px-14 py-12 sm:py-16 flex items-center">
        <div className="w-full max-w-xl mx-auto">
          {submitted ? (
            <div className="bg-white p-8 sm:p-10 rounded-md border border-obsidian/10 space-y-4 shadow-sm">
              <div className="w-11 h-11 rounded-full bg-jungle-dark text-white flex items-center justify-center">
                <Check size={20} />
              </div>
              <h2 className="font-display font-extrabold text-3xl">Message received.</h2>
              <p className="text-sm sm:text-base text-obsidian/70 leading-relaxed">
                Thanks, <strong>{form.name}</strong>. For a group of {people} asking about{' '}
                <em>{form.topic.toLowerCase()}</em>, our tracker desk typically responds within
                a few hours.
              </p>
              <p className="text-xs text-obsidian/50">
                Demo site notice: no actual email was transmitted.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-sm bg-obsidian text-white font-semibold text-sm hover:bg-obsidian/85"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold mb-1.5">What is it about?</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                >
                  <option>Help me choose a safari</option>
                  <option>Private multi-park itinerary</option>
                  <option>Photography-focused jeep</option>
                  <option>Existing booking question</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    When <span className="font-normal text-obsidian/50">(optional)</span>
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                    />
                    <Calendar
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-obsidian/35 hidden"
                    />
                  </div>
                  <p className="text-[11px] text-obsidian/50 mt-1">
                    Leave it empty if you do not know yet.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">How many are you</label>
                  <div className="flex items-center justify-between px-3 py-1.5 bg-white border border-obsidian/15 rounded-sm">
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      className="w-8 h-8 rounded-full hover:bg-sand flex items-center justify-center"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-sm tabular-nums">{people}</span>
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.min(12, p + 1))}
                      className="w-8 h-8 rounded-full hover:bg-sand flex items-center justify-center"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Full name *</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Email *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">Country</label>
                  <input
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1.5">Your message</label>
                <textarea
                  rows={4}
                  placeholder="Dates, children, cameras, bad knees. Tell us everything."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm focus:outline-none focus:border-obsidian resize-y"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-bold text-sm transition-colors"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
};

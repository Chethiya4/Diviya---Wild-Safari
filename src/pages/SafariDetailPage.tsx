import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { FULL_MONTHS, MONTHS, PARKS, SAFARIS } from '../data/safariData';
import { TrackIcon } from '../components/TrackIcon';
import { ClosingCTA } from '../components/ClosingCTA';

const TONE_BG: Record<string, string> = {
  night: 'linear-gradient(90deg, #161F31 0%, #1F2B42 100%)',
  dawn: 'linear-gradient(90deg, #39394C 0%, #8C6D6B 100%)',
  sunrise: 'linear-gradient(90deg, #8E6E64 0%, #D99F78 100%)',
  morning: 'linear-gradient(90deg, #D3AF8E 0%, #C6D5DF 100%)',
  midday: 'linear-gradient(90deg, #DCE6ED 0%, #F0ECE3 100%)',
  afternoon: 'linear-gradient(90deg, #E2E5E2 0%, #E7D2B1 100%)',
  sunset: 'linear-gradient(90deg, #C78C61 0%, #4E4554 100%)',
};

const TONE_LIGHT_TEXT = new Set(['night', 'dawn', 'sunrise', 'sunset']);

function daysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function firstDayMon(year: number, month: number) {
  const d = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  return (d + 6) % 7; // 0=Mon..6=Sun
}

export const SafariDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const safari = SAFARIS.find((s) => s.slug === slug) ?? SAFARIS[0];
  const park = PARKS.find((p) => p.id === safari.parkId) ?? PARKS[0];

  const initialPeople = Math.min(6, Math.max(1, Number(searchParams.get('people')) || 4));
  const [people, setPeople] = useState(initialPeople);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Booking widget state
  const [calOpen, setCalOpen] = useState(false);
  const [calYear, setCalYear] = useState(2027);
  const [calMonth, setCalMonth] = useState(1); // Feb 2027
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [payOption, setPayOption] = useState<'full' | 'advance'>('full');
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '' });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(1);
  }, [slug]);

  const calendarCells = useMemo(() => {
    const lead = firstDayMon(calYear, calMonth);
    const total = daysInMonth(calYear, calMonth);
    const cells: (number | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= total; d++) cells.push(d);
    return cells;
  }, [calYear, calMonth]);

  const dateLabel = selectedDate
    ? selectedDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Select a date';

  const dueNow = payOption === 'full' ? safari.jeepPrice : safari.jeepPrice / 2;

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  return (
    <main className="pt-16 bg-cream text-obsidian">
      {/* Full-Width Hero Photograph */}
      <section className="relative h-[52vh] min-h-[340px] max-h-[540px] w-full overflow-hidden bg-obsidian">
        <img
          src={safari.image}
          alt={safari.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-16 grid gap-12 lg:grid-cols-12 items-start">
        {/* Left Editorial Column */}
        <div className="lg:col-span-8 space-y-14">
          <div className="space-y-4">
            <Link
              to="/safaris"
              className="text-xs font-semibold uppercase tracking-wider text-obsidian/55 hover:text-obsidian"
            >
              ← All seven safaris
            </Link>
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl leading-[0.98]">
              {safari.title}
            </h1>
            <p className="text-base sm:text-lg text-obsidian/80 leading-relaxed max-w-2xl">
              {safari.heroSummary}
            </p>
            <p className="text-sm font-semibold text-obsidian/65">
              {safari.wildlife}
            </p>
          </div>

          {/* Hour by Hour Color-Graded Timeline */}
          <div className="space-y-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Hour by hour
            </h2>
            <div className="overflow-hidden shadow-sm">
              {safari.timeline.map((item) => {
                const lightText = TONE_LIGHT_TEXT.has(item.tone);
                return (
                  <div
                    key={item.time}
                    className={`px-6 sm:px-8 py-6 sm:py-7 grid sm:grid-cols-12 gap-3 sm:gap-6 items-start ${
                      lightText ? 'text-white' : 'text-obsidian'
                    }`}
                    style={{ background: TONE_BG[item.tone] }}
                  >
                    <div className="sm:col-span-3 font-display font-extrabold text-3xl sm:text-4xl tabular-nums leading-none">
                      {item.time}
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <h3 className="font-display font-bold text-lg sm:text-xl leading-snug">
                        {item.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed ${
                          lightText ? 'text-white/80' : 'text-obsidian/75'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* In the price / Not in the price */}
          <div className="grid sm:grid-cols-2 gap-10 pt-2">
            <div>
              <h2 className="font-display font-extrabold text-2xl mb-4">In the price</h2>
              <ul className="divide-y divide-obsidian/10 border-t border-obsidian/10 text-sm">
                {safari.included.map((item) => (
                  <li key={item} className="py-3 flex items-start gap-2.5">
                    <Check size={16} className="text-jungle-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display font-extrabold text-2xl mb-4">Not in the price</h2>
              <ul className="divide-y divide-obsidian/10 border-t border-obsidian/10 text-sm text-obsidian/75">
                {safari.excluded.map((item) => (
                  <li key={item} className="py-3 flex items-start gap-2.5">
                    <X size={16} className="text-obsidian/45 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* When it is good */}
          <div className="space-y-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              When it is good
            </h2>
            <div className="bg-amber-diviya text-obsidian px-4 sm:px-6 py-5 rounded-sm overflow-x-auto">
              <div className="grid grid-cols-12 gap-2 min-w-[520px] text-center">
                {MONTHS.map((m, idx) => {
                  const rating = park.months[idx];
                  const size =
                    rating >= 5 ? 24 : rating === 4 ? 19 : rating === 3 ? 14 : rating === 2 ? 10 : 0;
                  return (
                    <div key={m} className="flex flex-col items-center gap-2">
                      <span className="text-xs font-bold">{m}</span>
                      <div className="h-7 flex items-center justify-center">
                        {size === 0 ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-obsidian/70" />
                        ) : (
                          <TrackIcon kind={park.trackKind} size={size} color="#141410" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="text-sm text-obsidian/65">
              All year best seasons depend on rainfall. Check the{' '}
              <Link to="/when-to-go" className="underline hover:text-obsidian">
                monsoon map
              </Link>{' '}
              for exact monthly conditions.
            </p>
          </div>

          {/* Before you ask (FAQ Accordions) */}
          <div className="space-y-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Before you ask
            </h2>
            <div className="divide-y divide-obsidian/15 border-t border-b border-obsidian/15">
              {safari.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      onClick={() => setOpenFaq(open ? null : idx)}
                      className="w-full py-5 flex items-center justify-between text-left gap-4"
                    >
                      <span className="font-display font-bold text-base sm:text-lg">
                        {faq.q}
                      </span>
                      <Plus
                        size={18}
                        className={`shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-45 text-amber-deep' : 'text-obsidian/60'
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm sm:text-base text-obsidian/75 leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky Booking Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="bg-sand p-6 sm:p-7 rounded-md shadow-sm space-y-5">
            <div>
              <h2 className="font-display font-extrabold text-2xl">Book this jeep</h2>
              <p className="text-xs text-obsidian/60 mt-1">
                ${safari.jeepPrice} for the whole jeep, up to 6 people.
              </p>
            </div>

            {step === 1 && (
              <div className="space-y-5">
                {/* Travel Date Picker */}
                <div className="relative">
                  <label className="block text-xs font-semibold text-obsidian/75 mb-1.5">
                    Travel date
                  </label>
                  <button
                    type="button"
                    onClick={() => setCalOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-obsidian/15 rounded-sm text-sm font-medium hover:border-obsidian/40 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Calendar size={16} className="text-obsidian/55" />
                      {dateLabel}
                    </span>
                    <ChevronDown size={16} className="text-obsidian/55" />
                  </button>

                  {calOpen && (
                    <div className="mt-2 p-4 bg-white border border-obsidian/15 rounded-md shadow-xl z-30">
                      <div className="flex items-center justify-between mb-3">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-1 hover:bg-sand rounded"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <span className="font-display font-bold text-sm">
                          {FULL_MONTHS[calMonth]} {calYear}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="p-1 hover:bg-sand rounded"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-obsidian/50 mb-1.5">
                        {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-xs">
                        {calendarCells.map((day, idx) => {
                          if (!day) return <div key={idx} />;
                          const isSelected =
                            selectedDate &&
                            selectedDate.getFullYear() === calYear &&
                            selectedDate.getMonth() === calMonth &&
                            selectedDate.getDate() === day;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setSelectedDate(new Date(calYear, calMonth, day));
                                setCalOpen(false);
                              }}
                              className={`h-8 w-full rounded-sm font-medium transition-colors ${
                                isSelected
                                  ? 'bg-amber-diviya text-obsidian font-bold'
                                  : 'hover:bg-sand text-obsidian'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Travellers */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-sm font-bold">Travellers</div>
                    <div className="text-xs text-obsidian/55">Up to 6 people</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      disabled={people <= 1}
                      className="w-8 h-8 rounded-full border border-obsidian/25 bg-white flex items-center justify-center hover:bg-obsidian/5 disabled:opacity-30"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold text-base w-5 text-center tabular-nums">
                      {people}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPeople((p) => Math.min(6, p + 1))}
                      disabled={people >= 6}
                      className="w-8 h-8 rounded-full border border-obsidian/25 bg-white flex items-center justify-center hover:bg-obsidian/5 disabled:opacity-30"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                {/* Totals */}
                <div className="pt-4 border-t border-obsidian/15 space-y-2 text-sm">
                  <div className="flex justify-between text-obsidian/70">
                    <span>Group price</span>
                    <span className="tabular-nums">${safari.jeepPrice}.00</span>
                  </div>
                  <div className="flex justify-between font-display font-extrabold text-xl pt-1">
                    <span>Total</span>
                    <span className="tabular-nums">${safari.jeepPrice}.00</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (!selectedDate) {
                      setSelectedDate(new Date(calYear, calMonth, 24));
                    }
                    setStep(2);
                  }}
                  className="w-full py-3 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  Continue
                  <ArrowRight size={16} />
                </button>
                <p className="text-center text-[11px] text-obsidian/50">
                  Demo site: no money is taken.
                </p>
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="flex items-center justify-between text-xs bg-white/70 border border-obsidian/10 px-3 py-2.5 rounded-sm">
                  <div>
                    <div className="font-bold">{dateLabel}</div>
                    <div className="text-obsidian/60">
                      {people} {people === 1 ? 'traveller' : 'travellers'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-semibold underline text-obsidian/75 hover:text-obsidian"
                  >
                    Edit
                  </button>
                </div>

                {/* Payment choice */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-obsidian/75">
                    How much do you want to pay now?
                  </div>
                  <label
                    className={`flex items-center justify-between p-3 rounded-sm border cursor-pointer transition-colors ${
                      payOption === 'full'
                        ? 'bg-white border-obsidian'
                        : 'bg-white/60 border-obsidian/15'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        checked={payOption === 'full'}
                        onChange={() => setPayOption('full')}
                        className="accent-obsidian"
                      />
                      <div>
                        <div className="text-xs font-bold">Full amount</div>
                        <div className="text-[11px] text-obsidian/55">
                          Nothing left to pay later
                        </div>
                      </div>
                    </div>
                    <span className="font-bold text-sm tabular-nums">
                      ${safari.jeepPrice}.00
                    </span>
                  </label>

                  <label
                    className={`flex items-center justify-between p-3 rounded-sm border cursor-pointer transition-colors ${
                      payOption === 'advance'
                        ? 'bg-white border-obsidian'
                        : 'bg-white/60 border-obsidian/15'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        checked={payOption === 'advance'}
                        onChange={() => setPayOption('advance')}
                        className="accent-obsidian"
                      />
                      <div>
                        <div className="text-xs font-bold">50% advance</div>
                        <div className="text-[11px] text-obsidian/55">
                          Pay the balance before your trip
                        </div>
                      </div>
                    </div>
                    <span className="font-bold text-sm tabular-nums">
                      ${(safari.jeepPrice / 2).toFixed(2)}
                    </span>
                  </label>
                </div>

                {/* Guest Details */}
                <div className="space-y-3 pt-1">
                  <div className="text-xs font-bold text-obsidian/80">Your details</div>
                  <input
                    required
                    type="text"
                    placeholder="Full name *"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-obsidian/15 rounded-sm focus:outline-none focus:border-obsidian"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-white border border-obsidian/15 rounded-sm focus:outline-none focus:border-obsidian"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Phone / WhatsApp"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-obsidian/15 rounded-sm focus:outline-none focus:border-obsidian"
                    />
                    <input
                      type="text"
                      placeholder="Country"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-white border border-obsidian/15 rounded-sm focus:outline-none focus:border-obsidian"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-sm bg-amber-diviya hover:bg-amber-deep text-obsidian font-bold text-sm transition-colors"
                >
                  Confirm request (${dueNow.toFixed(2)} demo)
                </button>
                <p className="text-center text-[11px] text-obsidian/50">
                  Demo site: no card is charged.
                </p>
              </form>
            )}

            {step === 3 && (
              <div className="bg-white p-5 rounded-sm border border-obsidian/10 space-y-3 text-sm">
                <div className="w-9 h-9 rounded-full bg-jungle-dark text-white flex items-center justify-center">
                  <Check size={18} />
                </div>
                <h3 className="font-display font-extrabold text-xl">
                  Request noted.
                </h3>
                <p className="text-obsidian/70 leading-relaxed">
                  Thank you, <strong>{form.name || 'traveller'}</strong>. A tracker would reply
                  same-day to confirm <strong>{safari.title}</strong> on{' '}
                  <strong>{dateLabel}</strong> for {people}.
                </p>
                <p className="text-xs text-obsidian/50 pt-1">
                  This is a static demo booking — no payment or email was sent.
                </p>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold underline hover:text-amber-deep pt-1"
                >
                  Make another selection
                </button>
              </div>
            )}
          </div>
        </aside>
      </section>

      <ClosingCTA />
    </main>
  );
};

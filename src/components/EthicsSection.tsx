import React from 'react';
import { Link } from 'react-router-dom';

const RULES = [
  {
    title: 'We drive at 20 km an hour.',
    body: 'Slow enough to hear a deer bark its alarm over the sound of the engine.',
  },
  {
    title: 'We stop 30 metres away.',
    body: 'If an animal changes what it is doing because of us, we were too close.',
  },
  {
    title: 'We do not race to radio calls.',
    body: 'When a sighting goes out on the radio, we turn the opposite way.',
  },
];

export const EthicsSection: React.FC<{ showLink?: boolean }> = ({ showLink = true }) => {
  return (
    <section className="bg-jungle-dark text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-8 lg:px-12">
      <div className="max-w-[1440px] mx-auto grid gap-14 lg:grid-cols-12 items-end">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[4.25rem] leading-[0.98] tracking-[-0.04em]">
            We will not
            <br />
            promise you
            <br />a leopard.
          </h2>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-white/80">
            Nobody honest can. It lives here, it knows we are coming, and it decides. What we
            can promise is how we behave while we wait for it.
          </p>
          {showLink && (
            <div className="pt-2">
              <Link
                to="/how-we-drive"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-diviya hover:underline"
              >
                See how we keep 30 metres →
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 lg:pl-8 divide-y divide-white/20 border-t border-white/20">
          {RULES.map((rule) => (
            <div key={rule.title} className="py-7 sm:py-8">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
                {rule.title}
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">{rule.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

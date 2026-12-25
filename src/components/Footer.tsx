import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const [slTime, setSlTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        });
        setSlTime(fmt.format(new Date()));
      } catch {
        setSlTime('06:15');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="bg-obsidian text-white/75 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5 space-y-3">
          <Link
            to="/"
            className="font-display font-extrabold text-3xl text-white tracking-[-0.04em]"
          >
            Diviya
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-white/60">
            Private open-jeep safaris across Sri Lanka’s six national parks, guided by local
            trackers who read the bush quietly and without racing radio calls.
          </p>
          <p className="text-xs text-white/45 pt-1">
            Now in Sri Lanka: <span className="text-amber-diviya font-medium">{slTime}</span> IST
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <h4 className="text-white font-semibold mb-3">Explore</h4>
          <Link to="/parks" className="block hover:text-amber-diviya transition-colors">
            Six national parks
          </Link>
          <Link to="/safaris" className="block hover:text-amber-diviya transition-colors">
            All seven safaris
          </Link>
          <Link to="/when-to-go" className="block hover:text-amber-diviya transition-colors">
            When to go
          </Link>
          <Link to="/how-we-drive" className="block hover:text-amber-diviya transition-colors">
            How we drive
          </Link>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <h4 className="text-white font-semibold mb-3">Desk</h4>
          <p className="text-white/85">+94 47 000 0000</p>
          <p className="text-white/85">hello@diviya.example</p>
          <p className="text-white/50 text-xs pt-2">
            Demo website inspired by Diviya Safaris. Sample rates and availability only — no
            bookings or payments are processed.
          </p>
        </div>
      </div>
    </footer>
  );
};

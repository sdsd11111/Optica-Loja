"use client";

import { useEffect, useState } from "react";

export function HeroSchedulePill() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const ec = new Date(now.toLocaleString("en-US", { timeZone: "America/Guayaquil" }));
      const day = ec.getDay();
      const mins = ec.getHours() * 60 + ec.getMinutes();
      if (day >= 1 && day <= 5) setIsOpen(mins >= 9 * 60 && mins < 19 * 60);
      else if (day === 6) setIsOpen(mins >= 9 * 60 && mins < 14 * 60);
      else setIsOpen(false);
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className={`hsp-pill ${isOpen ? "is-open" : "is-closed"}`}>
      <span className="hsp-dot" aria-hidden="true" />
      <strong className="hsp-status">{isOpen ? "ABIERTO" : "CERRADO"}</strong>
      <span className="hsp-hours">Lun–Vie 09:00–19:00 · Sáb 09:00–14:00</span>
      <style jsx>{`
        .hsp-pill {
          display: inline-flex;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.38rem;
          padding: 0.28rem 0.7rem;
          border-radius: 999px;
          font-size: 0.75rem;
          margin-top: 0.65rem;
          border: 1px solid rgba(16, 185, 129, 0.38);
          background: rgba(16, 185, 129, 0.1);
          color: #065f46;
        }
        .hsp-pill.is-closed {
          border-color: rgba(239, 68, 68, 0.35);
          background: rgba(239, 68, 68, 0.09);
          color: #991b1b;
        }
        .hsp-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #10b981;
          animation: hsp-blink 1.4s ease-in-out infinite;
        }
        .hsp-pill.is-closed .hsp-dot {
          background: #ef4444;
        }
        .hsp-status {
          font-weight: 800;
          letter-spacing: 0.03em;
        }
        .hsp-hours {
          font-weight: 600;
        }
        @keyframes hsp-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
    </div>
  );
}

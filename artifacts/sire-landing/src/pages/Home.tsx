import { useState, useEffect, useRef } from "react";

const DROP_DATE = new Date("2027-01-01T00:00:00Z");

function getTimeLeft() {
  const now = new Date();
  const diff = DROP_DATE.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

interface DigitUnitProps {
  value: number;
  label: string;
}

function DigitUnit({ value, label }: DigitUnitProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [animKey, setAnimKey] = useState(0);
  const prevRef = useRef(value);

  useEffect(() => {
    if (prevRef.current !== value) {
      prevRef.current = value;
      setAnimKey((k) => k + 1);
      setDisplayValue(value);
    }
  }, [value]);

  const isUrgent = label === "SEC" && value <= 10;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="digit-wrap" style={{ minWidth: "2.6rem" }}>
        <span
          key={animKey}
          className={`digit-enter${isUrgent ? " pulse-urgent" : ""}`}
          style={{
            color: "rgb(237, 184, 0)",
            fontFamily: '"Courier New", monospace',
            fontSize: "2.75rem",
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.02em",
          }}
        >
          {String(displayValue).padStart(2, "0")}
        </span>
      </div>
      <span
        style={{
          color: "rgb(64, 64, 64)",
          letterSpacing: "0.22em",
          fontSize: "0.6rem",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function Home() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-animated">
      <div className="grain-overlay" />
      <div
        className="flex flex-col items-center justify-center w-full px-6 gap-10"
        style={{ position: "relative", zIndex: 3 }}
      >
        {/* 1. LOGO */}
        <div className="fade-logo flex items-center justify-center">
          <img
            alt="SIRE Logo"
            className="logo-glow"
            src={`${import.meta.env.BASE_URL}sire-logo-clean.jpeg`}
            style={{ width: 240, height: 240, objectFit: "contain" }}
          />
        </div>

        {/* 2. COUNTDOWN */}
        <div className="fade-countdown flex gap-6">
          <DigitUnit value={time.days} label="DAYS" />
          <span
            style={{
              color: "rgb(237, 184, 0)",
              opacity: 0.4,
              fontSize: "2rem",
              fontWeight: 300,
              alignSelf: "flex-start",
              marginTop: "4px",
              lineHeight: 1,
            }}
          >
            :
          </span>
          <DigitUnit value={time.hours} label="HRS" />
          <span
            style={{
              color: "rgb(237, 184, 0)",
              opacity: 0.4,
              fontSize: "2rem",
              fontWeight: 300,
              alignSelf: "flex-start",
              marginTop: "4px",
              lineHeight: 1,
            }}
          >
            :
          </span>
          <DigitUnit value={time.minutes} label="MIN" />
          <span
            style={{
              color: "rgb(237, 184, 0)",
              opacity: 0.4,
              fontSize: "2rem",
              fontWeight: 300,
              alignSelf: "flex-start",
              marginTop: "4px",
              lineHeight: 1,
            }}
          >
            :
          </span>
          <DigitUnit value={time.seconds} label="SEC" />
        </div>

        {/* 3. TAGLINE + 4. DROP INFO */}
        <div className="fade-tagline flex flex-col items-center gap-3">
          <p
            style={{
              color: "rgb(136, 136, 136)",
              letterSpacing: "0.28em",
              fontSize: "0.75rem",
              fontWeight: 300,
            }}
          >
            R U L E &nbsp; T H E &nbsp; M O M E N T
          </p>
          <p
            style={{
              color: "rgb(72, 72, 72)",
              letterSpacing: "0.2em",
              fontSize: "0.65rem",
            }}
          >
            D R O P &nbsp; 0 0 1 &nbsp; — &nbsp; 2 0 2 7
          </p>
        </div>
      </div>
    </div>
  );
}

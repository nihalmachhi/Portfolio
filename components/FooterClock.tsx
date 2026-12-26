"use client";
import { useEffect, useState } from "react";
import { MapPin } from "@phosphor-icons/react";

export default function FooterClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return <footer className="col pb-12 pt-[70px] text-center text-[12px] leading-5 text-[#5f6775]">
    <p className="mb-4 text-[15px] font-medium leading-6 text-[#34373d]">Designed &amp; Developed by<br />Nihal</p>
    <p className="flex items-center justify-center gap-1"><MapPin aria-hidden size={14} />India, Earth <span aria-hidden>·</span> <time>{time || "Asia/Kolkata"}</time></p>
  </footer>;
}

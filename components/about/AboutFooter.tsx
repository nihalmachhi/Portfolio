"use client";
import { useEffect, useState } from "react";
import { MapPin } from "@phosphor-icons/react";
import { about } from "@/lib/about";
export default function AboutFooter() { const [time,setTime]=useState(""); useEffect(()=>{const f=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:true});const u=()=>setTime(f.format(new Date()));u();const id=setInterval(u,1000);return()=>clearInterval(id);},[]);return <footer className="col py-12 text-center text-[12px] text-[#5f6775]"><p className="mb-3 text-[13px]">Featured on</p><div className="flex justify-center gap-4">{about.featuredOn.length ? about.featuredOn.map(x=><a key={x.label} href={x.url} target="_blank" rel="noreferrer">{x.label}</a>) : <span>Coming soon</span>}</div><p className="mt-4 flex items-center justify-center gap-1"><MapPin size={14}/>India, Earth · {time || "Asia/Kolkata"}</p></footer>; }

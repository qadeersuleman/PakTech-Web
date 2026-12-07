 "use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigation } from "@/content/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <nav className="container nav-wrap">
      <Link href="/" className="brand" aria-label="PakTech Systems home"><Image src="/logos/paktech-horizontal-light.svg" alt="PakTech Systems" width={205} height={54} priority /></Link>
      <div className="desktop-nav">{navigation.map(item=><a key={item.label} href={item.href}>{item.label}</a>)}<a href="/brand">Brand kit</a><a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={16}/></a></div>
      <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </nav>
    <AnimatePresence>{open && <motion.div className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.25}}>{[...navigation,{label:"Brand kit",href:"/brand"},{label:"Start a project",href:"#contact"}].map(item=><a key={item.label} href={item.href} onClick={()=>setOpen(false)}>{item.label}<ArrowUpRight size={15}/></a>)}</motion.div>}</AnimatePresence>
  </header>;
}

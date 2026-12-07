import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

export default function SiteFooter() {
  return <footer className="site-footer"><div className="container"><div className="footer-main">
    <div className="footer-brand"><Image src="/logos/paktech-horizontal-light.svg" alt="PakTech Systems" width={205} height={54}/><p>Thoughtful technology.<br/>Meaningful progress.</p></div>
    <div><h4>Explore</h4><a href="#home">Home</a><a href="#services">Services</a><a href="#work">Our work</a><a href="/brand">Brand kit</a></div>
    <div><h4>Services</h4><a href="#services">Web development</a><a href="#services">Mobile apps</a><a href="#services">AI solutions</a><a href="#services">UI/UX design</a></div>
    <div className="footer-cta"><h4>Have an idea?</h4><p>Let&apos;s turn it into something useful.</p><a href="#contact">Start a conversation <ArrowUpRight size={16}/></a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}. Starter template.</span><span>{site.tagline}</span><span className="dummy-note">Replace demo content before launch.</span></div></div></footer>;
}

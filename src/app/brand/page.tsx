import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const variants = [
  { src: "/logos/paktech-horizontal-dark.svg", name: "Horizontal · Dark", note: "For light backgrounds" },
  { src: "/logos/paktech-horizontal-light.svg", name: "Horizontal · Light", note: "For dark backgrounds" },
  { src: "/logos/paktech-stacked-dark.svg", name: "Stacked · Dark", note: "Centered layouts" },
  { src: "/logos/paktech-stacked-light.svg", name: "Stacked · Light", note: "Dark centered layouts" },
  { src: "/logos/paktech-icon.svg", name: "Brand icon", note: "App icon and avatar" },
  { src: "/logos/paktech-monochrome-dark.svg", name: "Monochrome", note: "Single-colour applications" }
];

export default function BrandPage() {
  return <><SiteHeader /><main className="brand-page">
    <section className="brand-hero"><div className="container"><span className="eyebrow"><i className="pulse-dot" /> BRAND ASSETS</span><h1>One identity.<br /><em>Many expressions.</em></h1><p>PakTech Systems logo family and visual foundations.</p></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow dark-eyebrow">LOGO SYSTEM</div><h2>Logo <span>variations.</span></h2></div><p>Choose the version that gives the logo enough contrast and breathing room.</p></div>
      <div className="row g-4">{variants.map(v=><div className="col-md-6" key={v.src}><article className="logo-card"><div className={`logo-preview ${v.src.includes("light") ? "dark-preview" : ""}`}><Image src={v.src} alt={v.name} width={390} height={130} style={{objectFit:"contain",maxWidth:"90%",height:"auto"}} /></div><div className="logo-meta"><div><h3>{v.name}</h3><p>{v.note}</p></div><a href={v.src} download>Download SVG ↗</a></div></article></div>)}</div>
      <div className="palette-block"><h2>Core palette</h2><div className="palette-grid">{[{c:"#064E3B",n:"Forest"},{c:"#059669",n:"Emerald"},{c:"#A3E635",n:"Lime"},{c:"#F5F7F2",n:"Ivory"},{c:"#0B1F1A",n:"Deep" }].map(x=><div key={x.n}><span style={{background:x.c}}/><b>{x.n}</b><small>{x.c}</small></div>)}</div></div>
    </div></section>
  </main><SiteFooter /></>;
}

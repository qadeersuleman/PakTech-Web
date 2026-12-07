 "use client";
import { useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Code2, Smartphone, BrainCircuit, Palette, Check, Layers3, ShieldCheck, Zap, Globe2, Send, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site, services, projects, team } from "@/content/site";

const iconMap: Record<string, React.ReactNode> = { code:<Code2/>, smartphone:<Smartphone/>, brain:<BrainCircuit/>, palette:<Palette/> };

export default function HomePage() {
  const [filter,setFilter] = useState("All");
  const [sent,setSent] = useState(false);
  const visibleProjects = useMemo(()=>filter==="All"?projects:projects.filter(p=>p.category===filter),[filter]);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress,[0,1],["0%","100%"]);

  function handleSubmit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setSent(true);}

  return <>
    <motion.div className="scroll-progress" style={{width:progressWidth}} />
    <section className="hero-section" id="home">
      <div className="hero-grid-lines"/><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.1}}><span className="pulse-dot"/> SOFTWARE DEVELOPMENT STUDIO</motion.div>
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.18}}>We build digital solutions that move businesses <span>forward.</span></motion.h1>
          <motion.p className="hero-lead" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.32}}>From modern websites to intelligent applications, we turn ambitious ideas into useful digital products.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.48}}><a className="btn-primary-custom" href="#contact">Start your project <ArrowUpRight size={18}/></a><a className="text-link-light hero-watch" href="#work"><span><Play size={13} fill="currentColor"/></span> Watch our work</a></motion.div>
          <div className="hero-trust"><div className="avatar-stack"><span>W</span><span>M</span><span>A</span></div><p><strong>Built around your goals</strong><br/>A practical, collaborative approach to software.</p></div>
        </div>
        <div className="hero-visual">
          <motion.div className="globe-orbit orbit-one" animate={{rotate:360}} transition={{duration:36,repeat:Infinity,ease:"linear"}}/>
          <motion.div className="globe-orbit orbit-two" animate={{rotate:-360}} transition={{duration:52,repeat:Infinity,ease:"linear"}}/>
          <motion.div className="digital-globe" initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}} transition={{duration:1.1,delay:.2}}>
            <svg viewBox="0 0 360 360" role="img" aria-label="Digital globe">
              <defs>
                <radialGradient id="globeFill" cx="38%" cy="32%">
                  <stop offset="0" stopColor="#22d3a6" stopOpacity=".24"/>
                  <stop offset=".58" stopColor="#087b61" stopOpacity=".12"/>
                  <stop offset="1" stopColor="#03110e" stopOpacity=".86"/>
                </radialGradient>
                <clipPath id="globeClip"><circle cx="180" cy="180" r="142"/></clipPath>
              </defs>
              <circle cx="180" cy="180" r="142" fill="url(#globeFill)" stroke="#70e5bd" strokeWidth="2"/>
              <g clipPath="url(#globeClip)" fill="none" stroke="#65dcb8" strokeOpacity=".32" strokeWidth="1">
                <ellipse cx="180" cy="180" rx="55" ry="142"/>
                <ellipse cx="180" cy="180" rx="105" ry="142"/>
                <ellipse cx="180" cy="180" rx="142" ry="55"/>
                <ellipse cx="180" cy="180" rx="142" ry="105"/>
                <ellipse cx="180" cy="180" rx="142" ry="142"/>
              </g>
              <g fill="#74edc2" fillOpacity=".82">
                <path d="M89 125l18-21 31-10 23 10 9 19-10 15-21 5-8 16-22-4-14-15z"/>
                <path d="M144 170l24-8 21 13 8 24-13 27-15 38-18-13-8-31-17-24z"/>
                <path d="M191 105l21-17 37 8 22 20-8 17-25 4-14 17-26-10z"/>
                <path d="M224 151l25-7 24 18 8 20-18 13-25-8-14-17z"/>
                <path d="M248 207l20 9 9 18-15 19-24-5-7-17z"/>
              </g>
              <g fill="#b4f6d9" stroke="#082e25" strokeWidth="2">
                <circle cx="108" cy="126" r="4"/><circle cx="139" cy="164" r="4"/><circle cx="173" cy="191" r="4"/>
                <circle cx="220" cy="122" r="4"/><circle cx="252" cy="170" r="4"/><circle cx="257" cy="224" r="4"/>
              </g>
              <g fill="none" stroke="#a6f3d5" strokeOpacity=".55" strokeWidth="1">
                <path d="M108 126l31 38 34 27 47-69 32 48 5 54"/>
                <path d="M139 164l81-42"/>
              </g>
            </svg>
            <div className="globe-glow"/>
          </motion.div>
        </div>
      </div>
      <div className="container hero-bottom">
        <div className="hero-stat"><b>100+</b><span>Projects delivered</span></div>
        <div className="hero-stat"><b>50+</b><span>Happy clients</span></div>
        <div className="hero-stat"><b>5+</b><span>Years experience</span></div>
        <div className="hero-stat"><b>24/7</b><span>Support</span></div>
      </div>
    </section>

    <section className="section intro-section" id="about"><div className="container intro-grid"><Reveal><div className="eyebrow dark-eyebrow">WHO WE ARE</div><h2>Technology should make progress <span>feel simple.</span></h2></Reveal><Reveal delay={.12}><div className="intro-copy"><p>PakTech Systems is a software development brand focused on building thoughtful digital products for businesses, startups and growing teams.</p><p>We bring design, engineering and practical problem-solving together — so every product has a clear purpose and a solid foundation.</p><a className="underlined-link" href="#contact">Get to know our approach <ArrowUpRight size={17}/></a></div></Reveal></div></section>

    <section className="section services-section" id="services"><div className="container"><Reveal><div className="section-heading"><div><div className="eyebrow dark-eyebrow">WHAT WE DO</div><h2>Digital services for <span>real-world goals.</span></h2></div><p>From the first sketch to the final release, we help shape ideas into reliable digital experiences.</p></div></Reveal><div className="row g-3 service-grid">{services.map((s,i)=><div className="col-md-6 col-lg-3" key={s.title}><Reveal delay={i*.08}><article className="service-card"><div className="service-top"><div className="service-icon">{iconMap[s.icon]}</div><span>{s.number}</span></div><h3>{s.title}</h3><p>{s.description}</p><div className="service-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight size={19}/></a></article></Reveal></div>)}</div></div></section>

    <section className="dark-band"><div className="container dark-band-grid"><Reveal><div className="eyebrow"><span className="pulse-dot"/> WHY PAKTECH</div><h2>Good software is more than code. It&apos;s <span>momentum.</span></h2><p>We keep the process clear, collaborative and focused on the outcome that matters to your business.</p><a className="btn-primary-custom" href="#contact">Work with us <ArrowUpRight size={18}/></a></Reveal><div className="value-list">{[{icon:<Layers3/>,title:"Thoughtful by design",desc:"Clear user journeys and purposeful features."},{icon:<ShieldCheck/>,title:"Built with care",desc:"Maintainable foundations and quality-minded delivery."},{icon:<Zap/>,title:"Practical innovation",desc:"Modern tools chosen to solve real problems."},{icon:<Globe2/>,title:"Ready for growth",desc:"Digital experiences designed to evolve with you."}].map((v,i)=><Reveal key={v.title} delay={i*.08}><div><span>{v.icon}</span><section><h3>{v.title}</h3><p>{v.desc}</p></section></div></Reveal>)}</div></div></section>

    <section className="section work-section" id="work"><div className="container"><Reveal><div className="section-heading"><div><div className="eyebrow dark-eyebrow">SELECTED CONCEPTS</div><h2>Ideas made <span>tangible.</span></h2></div><p>A preview of the kind of digital experiences we can create. Sample concepts are clearly marked.</p></div></Reveal><div className="filter-row">{["All","Web","Mobile","AI"].map(f=><button className={filter===f?"active":""} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div><motion.div layout className="row g-4 project-grid">{visibleProjects.map(p=><motion.div layout key={p.number} className="col-md-6 col-lg-4" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.35}}><article className={`project-card ${p.tone}`}><div className="project-art"><div className="art-top"><span>PAKTECH / CONCEPT</span><span>{p.number}</span></div><div className="art-screen"><div className="art-sidebar"><i/><i/><i/><i/></div><div className="art-main"><div className="art-heading"/><div className="art-stats"><i/><i/><i/></div><div className="art-chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div><span className="concept-label">DEMO CONCEPT</span></div><div className="project-info"><div><span>{p.type}</span><h3>{p.title}</h3></div><ArrowUpRight size={21}/><p>{p.description}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></article></motion.div>)}</motion.div><p className="demo-note"><Check size={15}/> Portfolio entries are sample concepts for layout demonstration, not claims of completed client work.</p></div></section>

    <section className="section process-section"><div className="container"><Reveal><div className="section-heading"><div><div className="eyebrow dark-eyebrow">HOW WE WORK</div><h2>A clear path from idea <span>to launch.</span></h2></div><p>Simple communication, visible progress and a shared understanding at every stage.</p></div></Reveal><div className="process-grid">{[{n:"01",t:"Discover",d:"Understand your goals, users and the problem worth solving."},{n:"02",t:"Plan & design",d:"Shape the scope, user experience and delivery roadmap."},{n:"03",t:"Build",d:"Develop, review and refine the product with you."},{n:"04",t:"Launch & improve",d:"Release confidently and plan what comes next."}].map((x,i)=><Reveal key={x.n} delay={i*.08}><div className="process-step"><span>{x.n}</span><h3>{x.t}</h3><p>{x.d}</p></div></Reveal>)}</div></div></section>

    <section className="team-section section" id="team"><div className="container"><Reveal><div className="section-heading"><div><div className="eyebrow dark-eyebrow">THE PEOPLE</div><h2>A team built on <span>curiosity.</span></h2></div><p>Meet the people behind the work. Replace these starter profiles with confirmed team details.</p></div></Reveal><div className="row g-3">{team.map((person,i)=><div className="col-md-4" key={`${person.name}-${i}`}><Reveal delay={i*.08}><article className="team-card"><div className="team-avatar">{person.initials}</div><div><h3>{person.name}</h3><span>{person.role}</span><p>{person.bio}</p></div></article></Reveal></div>)}</div></div></section>

    <section className="contact-section section" id="contact"><div className="container contact-grid"><Reveal><div className="contact-copy"><div className="eyebrow"><span className="pulse-dot"/> HAVE A PROJECT IN MIND?</div><h2>Let&apos;s make your next idea <span>happen.</span></h2><p>Tell us a little about what you&apos;re planning. We&apos;ll take it from there.</p><div className="contact-detail"><span><Send size={18}/></span><div><small>EMAIL US</small><a href={`mailto:${site.email}`}>{site.email}</a></div></div><div className="contact-detail"><span><Globe2 size={18}/></span><div><small>LOCATION</small><b>{site.address}</b></div></div></div></Reveal>
      <Reveal delay={.12}><form className="contact-form" onSubmit={handleSubmit}><div className="form-head"><span>01 / START A CONVERSATION</span><span className="form-status">● {site.availability}</span></div>{sent?<div className="success-message"><div><Check size={25}/></div><h3>Thanks for reaching out!</h3><p>This is a front-end demo form. Connect an email service or backend before publishing to receive messages.</p><button type="button" onClick={()=>setSent(false)}>Send another message</button></div>:<div className="row g-3"><div className="col-sm-6"><label htmlFor="name">Your name</label><input id="name" required placeholder="Jane Smith"/></div><div className="col-sm-6"><label htmlFor="email">Email address</label><input id="email" type="email" required placeholder="you@company.com"/></div><div className="col-12"><label htmlFor="service">What do you need?</label><select id="service" defaultValue=""><option value="" disabled>Select a service</option><option>Website / Web application</option><option>Mobile application</option><option>AI integration / Automation</option><option>UI/UX Design</option><option>Something else</option></select></div><div className="col-12"><label htmlFor="message">Tell us about your project</label><textarea id="message" rows={4} required placeholder="A little context about your idea, goals and timeline..."/></div><div className="col-12 d-flex align-items-center justify-content-between flex-wrap gap-3"><button className="btn-primary-custom" type="submit">Send inquiry <ArrowUpRight size={18}/></button><small className="privacy-note">Demo only · No data is sent or stored</small></div></div>}</form></Reveal>
    </div></section>
  </>;
}

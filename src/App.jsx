import React, { useEffect, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Code2, Layers3, Smartphone, Gauge,
  Github, Linkedin, Mail, Menu, X, Check, ExternalLink, Sparkles,
  Globe2, Database, MonitorSmartphone, Workflow, Send, Phone
} from "lucide-react";

const taskflowUrl = "https://adma-taskflow.onrender.com";

const services = [
  {
    icon: MonitorSmartphone,
    number: "01",
    title: "Business websites",
    description: "Clear, responsive websites that help customers understand your business, explore your services and get in touch.",
    tags: ["Landing pages", "Company websites", "Responsive design"]
  },
  {
    icon: Layers3,
    number: "02",
    title: "Web applications",
    description: "Practical web apps with dashboards, authentication and role-based features built around the way your team works.",
    tags: ["React", "MERN stack", "Admin dashboards"]
  },
  {
    icon: Workflow,
    number: "03",
    title: "Website improvement",
    description: "Refresh an existing website, improve usability, fix bugs and make important user journeys easier.",
    tags: ["Redesign", "Bug fixing", "Performance"]
  },
  {
    icon: Gauge,
    number: "04",
    title: "Ongoing support",
    description: "Keep your website dependable with updates, small improvements and practical technical support.",
    tags: ["Maintenance", "Updates", "Technical support"]
  }
];

const projects = [
  {
    label: "Featured project · MERN application",
    title: "ADMA TaskFlow",
    description: "A role-based task and project management platform designed to help a creative team coordinate projects, assignments, files and progress in one place.",
    image: "/Screenshot.png",
    stack: ["React", "Node.js", "Express", "MongoDB", "Rest API"],
    href: taskflowUrl,
    githubUrl: "https://github.com/abduseek12-creator",
    linkText: "Explore live application",
    featured: true
  },
  {
    label: "Business website concept",
    title: "Digital presence for growing brands",
    description: "A clean website direction for a service business: clear messaging, mobile-first layouts and direct paths to contact.",
    image: "/business-preview.svg",
    stack: ["React", "CSS", "Responsive UI"],
    href: "#contact",
githubUrl: "https://github.com/abduseek12-creator",
    linkText: "Discuss a similar website",
    featured: false
  }
];

const skillGroups = [
  {
    category: "Frontend development",
    items: [
      ["HTML5", "Semantic markup", "html5"],
      ["CSS3", "Responsive styling", "css3"],
      ["JavaScript", "Modern ES6+", "javascript"],
      ["React", "Component-based UI", "react"],
      ["Vue.js", "Progressive framework", "vuejs"],
      ["Angular", "Structured web apps", "angularjs"]
    ]
  },
  {
    category: "Backend & programming",
    items: [
      ["Node.js", "JavaScript runtime", "nodejs"],
      ["Express.js", "Backend APIs", "express"],
      ["PHP", "Server-side development", "php"],
      ["Python", "General-purpose programming", "python"],
      ["MongoDB", "NoSQL database", "mongodb"],
      ["REST APIs", "Application integration", "rest"]
    ]
  },
  {
    category: "Tools & workflow",
    items: [
      ["Git", "Version control", "git"],
      ["GitHub", "Code hosting & collaboration", "github"],
      ["VS Code", "Development environment", "vscode"],
      ["Postman", "API testing", "postman"],
      ["npm", "Package management", "npm"],
      ["Figma", "UI design collaboration", "figma"]
    ]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "Business website", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [openFaq, setOpenFaq] = useState(0);

  const roles = ["Full-Stack Web Developer", "React Developer", "MERN Stack Developer", "Web Application Builder"];

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = ["home", "services", "work", "about", "contact"];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const moveGlow = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const trackHover = (event) => {
      const interactive = event.target.closest("a, button, input, textarea, select, [role='button'], .project-card, .service-card");
      document.body.classList.toggle("adma-cursor-hover", Boolean(interactive));
    };
    const resetHover = () => document.body.classList.remove("adma-cursor-hover");

    document.body.classList.add("adma-custom-cursor");
    window.addEventListener("pointermove", moveGlow, { passive: true });
    document.addEventListener("pointerover", trackHover, { passive: true });
    document.addEventListener("pointerout", trackHover, { passive: true });
    window.addEventListener("blur", resetHover);
    return () => {
      window.removeEventListener("pointermove", moveGlow);
      document.removeEventListener("pointerover", trackHover);
      document.removeEventListener("pointerout", trackHover);
      window.removeEventListener("blur", resetHover);
      document.body.classList.remove("adma-custom-cursor", "adma-cursor-hover");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // Send portfolio enquiries directly to your inbox through Formspree.
  const submit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const formElement = e.currentTarget;
    setIsSending(true);
    setFormStatus("");

    try {
      const formData = new FormData(formElement);
      formData.append("_subject", `New portfolio enquiry from ${form.name}`);

      const response = await fetch("https://formspree.io/f/xyejbjqw", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFormStatus("success");
      setForm({ name: "", email: "", service: "Business website", message: "" });
      formElement.reset();
    } catch (error) {
      setFormStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <div className="adma-cursor-dot" aria-hidden="true" />
      <div className="adma-cursor-ring" aria-hidden="true" />
      <div className="announcement"><span className="pulse" /> Available for selected projects <span className="announce-sep">/</span> Building useful digital experiences</div>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="ADMA home">
          <span className="brand-mark">A<span>.</span></span>
          <span className="brand-name">Abduseek<small>WEB DEVELOPER</small></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a className={activeSection === "services" ? "active" : ""} href="#services" onClick={closeMenu}>Services</a>
          <a className={activeSection === "work" ? "active" : ""} href="#work" onClick={closeMenu}>Selected work</a>
          <a className={activeSection === "about" ? "active" : ""} href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu} className="nav-cta">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> Independent web developer</div>
            <h1>Abdusemed<br /><em>Kedir.</em></h1><div className="hero-role"><span className="role-changing" key={roleIndex}>{roles[roleIndex]}</span><span className="role-dot">·</span> Abduseek</div>
            <p className="hero-lead">I help businesses turn ideas into clear, modern digital experiences — from polished websites to practical web applications.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#work">Explore my work <ArrowRight size={17} /></a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>A</span><span>W</span><span>D</span></div>
              <p><strong>Built with care,</strong><br />from first idea to live product.</p>
            </div>
          </div>
          <div className="hero-art" aria-label="Portrait of Abdusemed Kedir">
            <div className="portrait-glow" /><div className="portrait-orbit" />
            <img className="hero-portrait" src="/abdusemed-kedir.webp" alt="Abdusemed Kedir, also known as Abduseek" />
            <div className="portrait-label portrait-label-left">Full-Stack Developer</div>
            <div className="portrait-label portrait-label-right">Web Developer</div>
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>adma / build.js</span><span className="window-status">● LIVE</span></div>
              <div className="code-content">
                <div><b>01</b><span className="code-purple">const</span> <span className="code-blue">idea</span> = <span className="code-green">"your business"</span>;</div>
                <div><b>02</b><span className="code-purple">function</span> <span className="code-yellow">buildExperience</span>() {"{"}</div>
                <div><b>03</b>  <span className="code-purple">return</span> <span className="code-blue">solution</span>;</div>
                <div><b>04</b>{"}"}</div>
                <div className="code-space" />
                <div><b>05</b><span className="code-comment">// Designed for people.</span></div>
                <div><b>06</b><span className="code-comment">// Built for real work.</span></div>
              </div>
              <div className="code-bottom"><span><i /> responsive</span><span><i /> accessible</span><span><i /> production-ready</span></div>
            </div>
            <div className="floating-card card-top"><span className="float-icon"><Code2 size={17}/></span><div><strong>Clean code</strong><small>Built to grow</small></div></div>
            <div className="floating-card card-bottom"><span className="float-icon green"><Check size={17}/></span><div><strong>Ready to launch</strong><small>From concept to live</small></div></div>
            <div className="hero-stamp">IDEAS<br /><span>INTO</span><br />IMPACT<span className="stamp-star">✳</span></div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 04</span></div>
        </section>

        <section className="trust-strip">
          <div className="section-wrap trust-inner"><span>THE TOOLKIT</span><div>React</div><div>JavaScript</div><div>Node.js</div><div>Express</div><div>MongoDB</div><div>Cloudinary</div></div>
        </section>

        <section className="section-wrap section services-section reveal" id="services">
          <div className="section-heading"><div><div className="eyebrow">01 / What I do</div><h2>Digital solutions<br />made <em>useful.</em></h2></div><p className="section-intro">Good development is more than writing code. It is understanding a business goal and making the right experience work beautifully.</p></div>
          <div className="services-grid">
            {services.map((s) => { const Icon = s.icon; return <article className="service-card reveal" style={{ "--item-index": s.number }} key={s.number}><div className="service-top"><span>{s.number}</span><Icon size={22} strokeWidth={1.5}/></div><h3>{s.title}</h3><p>{s.description}</p><div className="tag-list">{s.tags.map(t => <span key={t}>{t}</span>)}</div></article>; })}
          </div>
        </section>

        <section className="work-section reveal" id="work">
          <div className="section-wrap section">
            <div className="section-heading"><div><div className="eyebrow">02 / Selected work</div><h2>Proof in the<br /><em>projects.</em></h2></div><p className="section-intro">A selection of work and concepts that show how I approach real problems with thoughtful design and reliable technology.</p></div>
            <div className="projects-list">
              {projects.map((p, i) => <article className={`project-card reveal ${p.featured ? "project-featured" : ""}`} style={{ "--item-index": i + 1 }} key={p.title}>
                <a className="project-image" href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><img src={p.image} alt={`${p.title} project preview`} /><span className="image-open"><ArrowUpRight size={20}/></span></a>
                <div className="project-info"><div className="eyebrow">{p.label}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tag-list">{p.stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-actions">
                  {p.href.startsWith("http") ? (
                    <a className="project-action project-action-primary" href={p.href} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>
                  ) : (
                    <a className="project-action project-action-primary" href={p.href}>{p.linkText} <ArrowUpRight size={16}/></a>
                  )}
                  {p.githubUrl ? (
                    <a className="project-action project-action-secondary" href={p.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> GitHub repository <ArrowUpRight size={15}/></a>
                  ) : (
                    <span className="project-action project-action-disabled" aria-disabled="true"><Github size={16}/> GitHub coming soon</span>
                  )}
                </div></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section about-section reveal" id="about">
          <div className="about-visual"><img className="about-portrait" src="/abdusemed-kedir.webp" alt="Portrait of Abdusemed Kedir" /><div className="about-caption"><span>ABDUSEMED KEDIR</span><span>ABDUSEEK</span></div><div className="about-grid-lines" /></div>
          <div className="about-copy"><div className="eyebrow">03 / A little about me</div><p className="identity-line"><strong>Abdusemed Kedir</strong> <span>— Abduseek</span></p><h2>Developer mindset.<br /><em>Business focus.</em></h2><p className="about-lead">I'm full-stack web developer who enjoys turning complex ideas into straightforward digital products.</p><p>I work across the frontend and backend, with hands-on experience building and deploying a MERN application. My approach is practical: understand the need, plan the solution, build carefully and test the details before launch.</p><div className="about-values"><div><strong>01</strong><span>Clear communication</span></div><div><strong>02</strong><span>Practical solutions</span></div><div><strong>03</strong><span>Reliable delivery</span></div></div><a className="text-link" href="#contact">Have a project in mind? Let's talk <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="skills-section reveal">
          <div className="section-wrap section"><div className="section-heading"><div><div className="eyebrow">04 / Tools & technologies</div><h2>The right tools<br />for the <em>job.</em></h2></div><p className="section-intro">A modern development toolkit for building responsive interfaces, dependable APIs and data-driven applications.</p></div>
            <div className="tool-groups">
              {skillGroups.map((group) => (
                <div className="tool-group reveal" key={group.category}>
                  <h3>{group.category}</h3>
                  <div className="skills-grid">
                    {group.items.map(([name, detail, mark], index) => (
                      <div className="skill-item tool-item" style={{ "--item-index": index + 1 }} key={name}>
                        <span className="tool-logo" aria-hidden="true"><img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${mark}/${mark}-original.svg`} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} /></span>
                        <div><strong>{name}</strong><span>{detail}</span></div>
                        <Check size={16} className="skill-check"/>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section className="faq-section section-wrap section reveal" id="faq">
          <div className="section-heading"><div><div className="eyebrow">06 / Questions & answers</div><h2>Good to know.<br /><em>Before we start.</em></h2></div><p className="section-intro">A few quick answers about working together, project planning and delivery.</p></div>
          <div className="faq-list">
            {[
              ["What kind of projects do you work on?", "I build business websites, responsive landing pages and custom web applications, including dashboards and role-based platforms."],
              ["Can you work with clients internationally?", "Yes. I am open to local and international projects and can communicate remotely throughout planning, development and delivery."],
              ["Will my website work on mobile devices?", "Yes. Responsive layouts are part of the build process, so the experience adapts to phones, tablets and desktop screens."],
              ["How do we get started?", "Send a short project enquiry with your goals and requirements. We can discuss the scope, timeline and next steps before work begins."]
            ].map(([question, answer], index) => <article className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={question}>
              <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{question}</span><span className="faq-plus">{openFaq === index ? "−" : "+"}</span></button>
              <div className="faq-answer"><p>{answer}</p></div>
            </article>)}
          </div>
        </section>

        <section className="contact-section reveal" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy"><div className="eyebrow">05 / Let's work together</div><h2>Have an idea?<br /><em>Let's build it.</em></h2><p>Tell me a little about what you're working on. I'll get back to you to discuss the next steps.</p><div className="contact-direct">
              <a href="mailto:abduseekwebdevelopment@gmail.com"><Mail size={18}/> Email me</a>
              <span><Globe2 size={18}/> Available for local & international projects</span>
            </div>
            <div className="social-contact-grid" aria-label="Contact and social links">
              <a className="social-contact" href="https://t.me/Sem1124" target="_blank" rel="noreferrer"><Send size={19}/><span><strong>Telegram</strong><small>Message me</small></span><ArrowUpRight size={16}/></a>
              <a className="social-contact" href="https://www.linkedin.com/in/abdusemed-k-a16232458/" target="_blank" rel="noreferrer"><Linkedin size={19}/><span><strong>LinkedIn</strong><small>Connect professionally</small></span><ArrowUpRight size={16}/></a>
              <a className="social-contact" href="https://x.com/abduseek09" target="_blank" rel="noreferrer"><span className="twitter-mark">𝕏</span><span><strong>Twitter / X</strong><small>Follow updates</small></span><ArrowUpRight size={16}/></a>
              <a className="social-contact" href="mailto:abduseekwebdevelopment@gmail.com"><Mail size={19}/><span><strong>Email</strong><small>Send an enquiry</small></span><ArrowUpRight size={16}/></a>
              <a className="social-contact" href="tel:+251937901581"><Phone size={19}/><span><strong>Phone</strong><small>+251 937 901 581</small><small>+251 908 838 736</small></span><ArrowUpRight size={16}/></a>
            </div></div>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-title">Start a conversation <Send size={18}/></div>
              <label>Your name<input required name="name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label>
              <label>Email address<input required type="email" name="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label>
              <label>What do you need?<select name="service" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option>Business website</option><option>Web application</option><option>Website redesign</option><option>Bug fixing</option><option>Ongoing maintenance</option><option>Something else</option></select></label>
              <label>Project details<textarea required name="message" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me about your idea, goals and timeline..."/></label>
              <button className="button button-primary form-submit" type="submit" disabled={isSending}>
                {isSending ? "Sending enquiry..." : "Send project enquiry"} <ArrowUpRight size={17}/>
              </button>
              {formStatus === "success" && (
                <small className="form-note" role="status" aria-live="polite">
                  Thank you! Your enquiry has been sent successfully. I'll get back to you soon.
                </small>
              )}
              {formStatus === "error" && (
                <small className="form-note" role="alert" aria-live="assertive">
                  Sorry, your enquiry couldn't be sent. Please try again or email abduseekwebdevelopment@gmail.com.
                </small>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span className="brand-name"><small>Web Developer</small></span></a><p>Making the web work for your business.</p><div className="socials"><a href="mailto:abduseekwebdevelopment@gmail.com" aria-label="Email"><Mail size={17}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a></div><span className="copyright">© {new Date().getFullYear()} Web Developer. All rights reserved.</span></div></footer>
    </>
  );
}

export default App;
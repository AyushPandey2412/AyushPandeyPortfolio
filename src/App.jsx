import { useState } from 'react'
import usePortfolioMotion from './usePortfolioMotion'
import ProfessionalExperience from './ProfessionalExperience'
import { WorkPreview, ProjectShowcase, SkillsShowcase } from './WorkShowcase'
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, Menu, X, Check, Copy } from 'lucide-react'

const email = 'ayushpandey5248@gmail.com'
function SectionHeading({ number, label, title, children }) { return <div className="section-heading"><div><p className="eyebrow">{number} / {label}</p><h2>{title}</h2></div>{children && <p className="section-intro">{children}</p>}</div> }
export default function App() {
  const activeSection = usePortfolioMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  async function copyEmail() { try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); setTimeout(() => setCopied(false), 2500) } catch { setCopyError(true) } }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header"><a href="#" className="wordmark" aria-label="Ayush Pandey home">ayush<span>.</span></a><button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button><nav id="navigation" className={menuOpen ? 'nav open' : 'nav'}>{[['Work', 'projects'], ['Experience', 'experience'], ['Skills', 'skills'], ['About', 'about']].map(([name, id]) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>{name}</a>)}<a className="nav-contact" href="/Ayush_Pandey_Resume.pdf" download onClick={() => setMenuOpen(false)}>Resume <ArrowUpRight size={16}/></a></nav></header>
    <main id="main">
      <section className="hero container">
        <div className="hero-layout"><div className="hero-copy"><p className="hello">Ayush Pandey <span> / Full-stack developer</span></p><h1>Building for<br/><span>the real world.</span></h1><p className="hero-description">Thoughtful web experiences. Reliable systems.<br/>From idea to production.</p><div className="hero-actions"><a className="button primary" href="#projects">View my work <ArrowDown size={17}/></a></div></div><WorkPreview/></div>
        <div className="hero-bottom"><span>MUMBAI, INDIA <span className="hero-meta-separator">/</span> CURRENTLY AT GROWVE</span><div><a href="https://github.com/AyushPandey2412" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/ayush-pandey-829752260" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={`mailto:${email}`}>Email <ArrowUpRight size={14}/></a></div></div>
      </section>
      <div className="stack-strip"><div className="container">NODE.JS <span>✳</span> TYPESCRIPT <span>✳</span> NEXT.JS <span>✳</span> POSTGRESQL <span>✳</span> REDIS <span>✳</span> REACT</div></div>
      <ProjectShowcase/>
      <ProfessionalExperience/>
      <SkillsShowcase/>
      <section id="about" className="section container"><SectionHeading number="04" label="A LITTLE ABOUT ME" title={<>A builder.<span> Always curious.</span></>}/><div className="about-grid"><div className="about-copy"><p className="large-copy">I like understanding how things work. And figuring out how they could work better.</p><p>I’m a Mumbai-based software developer building across the stack, from database design and background workers to the interfaces people use every day.</p><p>At Growve, I work on e-commerce automation and logistics systems. As a freelancer, I’ve built Mobronix, a production device-buyback platform. My personal projects give me space to explore real-time experiences.</p><div className="education"><span className="eyebrow">EDUCATION / 2022–2025</span><h3>B.Sc. Information Technology</h3><p>N.E.S. Ratnam College · Mumbai</p><span className="education-result">9.67 / 10 CGPA <span>·</span> Branch Topper</span></div></div><div className="about-practice"><p className="eyebrow">HOW I WORK</p><div><span>01</span><h3>Understand the problem</h3><p>Start with the workflow, the people using it and what needs to get better.</p></div><div><span>02</span><h3>Build across the stack</h3><p>Connect the interface, APIs and data into one coherent experience.</p></div><div><span>03</span><h3>Care about the details</h3><p>Keep improving the reliability, usability and maintainability of the work.</p></div></div></div></section>
      <section id="contact" className="contact"><div className="container"><p className="eyebrow">05 / WHAT’S NEXT?</p><div className="contact-layout"><h2>Have something<br/><span>in mind?</span></h2><div><p>Have a project in mind, an opportunity to share, or a technical challenge to talk through? Let’s connect.</p><a className="button primary" href={`mailto:${email}`}>Say hello <ArrowUpRight size={20}/></a></div></div><div className="email-row"><a href={`mailto:${email}`}>{email}</a><button onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={19}/> : <Copy size={19}/>}</button><span role="status">{copied ? 'Copied!' : copyError ? 'Please copy the email directly.' : ''}</span></div><footer><span>© {new Date().getFullYear()} Ayush Pandey</span><div><a href="https://github.com/AyushPandey2412" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={19}/></a><a href="https://www.linkedin.com/in/ayush-pandey-829752260" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={19}/></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={19}/></a><a href="#">Back to top ↑</a></div></footer></div></section>
    </main>
  </>
}

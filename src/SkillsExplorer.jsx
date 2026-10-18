import { ArrowUpRight, Braces, Cloud, Database, KeyRound, Network, Radio, Server, Workflow } from 'lucide-react'

const skills = [
  { name: 'TypeScript', icon: 'typescript', categories: ['Frontend', 'Backend'], core: true, detail: 'Typed JavaScript for application code and services.', context: 'Part of the production stack at Growve.', href: '#experience' },
  { name: 'Node.js', icon: 'nodejs', categories: ['Backend'], core: true, detail: 'Server-side services, API integrations and background processing.', context: 'Used at Growve and in my real-time projects.', href: '#experience' },
  { name: 'React', icon: 'react', categories: ['Frontend'], core: true, detail: 'Component-based interfaces and interactive web applications.', context: 'Used in Mobronix, Multiplayer Typing Test and Stream Sync.', href: '#projects' },
  { name: 'Next.js', icon: 'nextjs', categories: ['Frontend', 'Backend'], core: true, detail: 'Full-stack React applications and production interfaces.', context: 'Used in Growve Logistics and Mobronix.', href: '#projects' },
  { name: 'PostgreSQL', icon: 'postgresql', categories: ['Data'], core: true, detail: 'Relational data modelling and SQL-backed applications.', context: 'Part of the production stack at Growve.', href: '#experience' },
  { name: 'Redis', icon: 'redis', categories: ['Data', 'Backend'], core: true, detail: 'In-memory data infrastructure for background processing.', context: 'Used with BullMQ for multi-tenant pipelines at Growve.', href: '#experience' },
  { name: 'BullMQ', Icon: Workflow, categories: ['Backend', 'Data'], core: true, color: '#dc8d79', detail: 'Background queues, scheduled jobs, retries and batch processing.', context: 'Used in commerce and data pipelines at Growve.', href: '#experience' },
  { name: 'JavaScript', icon: 'javascript', categories: ['Frontend', 'Backend'] },
  { name: 'SQL', Icon: Database, categories: ['Data'], color: '#80b6e9' },
  { name: 'PHP', icon: 'php', categories: ['Backend'] },
  { name: 'Redux', icon: 'redux', categories: ['Frontend'] },
  { name: 'CSS', icon: 'css', categories: ['Frontend'] },
  { name: 'Tailwind CSS', icon: 'tailwind', categories: ['Frontend'] },
  { name: 'React Native', icon: 'react', categories: ['Frontend'] },
  { name: 'Express.js', icon: 'express', categories: ['Backend'], mono: true },
  { name: 'Fastify', icon: 'fastify', categories: ['Backend'], mono: true },
  { name: 'REST APIs', Icon: Network, categories: ['Backend'], color: '#87c5d7', context: 'API design and integrations at Growve.', href: '#experience' },
  { name: 'JWT', Icon: KeyRound, categories: ['Backend'], color: '#b7a4e6' },
  { name: 'OAuth 2.0', Icon: KeyRound, categories: ['Backend'], color: '#d9bc79', context: 'Authentication for Amazon integrations at Growve.', href: '#experience' },
  { name: 'Amazon SP-API', Icon: Server, categories: ['Backend'], color: '#e9ad6b', context: 'Seller, pricing, orders and shipment workflows at Growve.', href: '#experience' },
  { name: 'Blue Dart APIs', Icon: Network, categories: ['Backend'], color: '#77a8ed', context: 'Shipment creation, labels, manifests and tracking at Growve.', href: '#experience' },
  { name: 'MongoDB', icon: 'mongodb', categories: ['Data'], context: 'Used in Stream Sync.', href: '#projects' },
  { name: 'MySQL', icon: 'mysql', categories: ['Data'] },
  { name: 'AWS SQS', Icon: Cloud, categories: ['Backend', 'Data'], color: '#d89acc', context: 'Refund and RTO automation at Growve.', href: '#experience' },
  { name: 'Supabase', icon: 'supabase', categories: ['Data', 'Tools'], context: 'Authentication, Row Level Security and private storage in Mobronix.', href: '#projects' },
  { name: 'Socket.IO', Icon: Radio, categories: ['Backend'], color: '#e2eaf4', context: 'Multiplayer race progress and live viewer chat.', href: '#projects' },
  { name: 'WebRTC', Icon: Radio, categories: ['Frontend', 'Backend'], color: '#b7a8e4', context: 'Live broadcasting in Stream Sync.', href: '#projects' },
  { name: 'Git', icon: 'git', categories: ['Tools'] },
  { name: 'Docker', icon: 'docker', categories: ['Tools'] },
  { name: 'Kubernetes', icon: 'kubernetes', categories: ['Tools'] },
  { name: 'AWS', icon: 'aws', categories: ['Tools'] },
  { name: 'CI/CD', Icon: Workflow, categories: ['Tools'], color: '#81c6b6' },
  { name: 'Vercel', icon: 'vercel', categories: ['Tools'], mono: true, context: 'Production deployment for Mobronix.', href: '#projects' },
  { name: 'WordPress', icon: 'wordpress', categories: ['Tools'] },
]
function TechIcon({ skill, large = false }) {
  const Icon = skill.Icon || Braces
  return <span className={`tech-logo ${large ? 'tech-logo-large' : ''}`} style={{ '--tech-color': skill.color || '#a7c4df' }}>{skill.icon ? <img src={`/tech/${skill.icon}.svg`} alt="" className={skill.mono ? 'tech-mono' : undefined} width="28" height="28"/> : <Icon size={large ? 39 : 28}/>}</span>
}
export default function SkillsExplorer() {
  const core = skills.filter(skill => skill.core)
  const remaining = skills.filter(skill => !skill.core)
  return <section id="skills" className="section skill-studio"><div className="container">
    <div className="studio-heading"><div><p className="eyebrow">03 / THE TOOLKIT</p><h2>Built with<br/><span>the right tools.</span></h2></div><p>A focused stack for production work.<br/>A wider toolkit for everything around it.</p></div>
    <div className="signature-stack"><div className="studio-label"><span>THE CORE STACK</span><span>01 — 07</span></div><ul className="signature-logos">{core.map(skill => <li key={skill.name}><TechIcon skill={skill} large/><span>{skill.name}</span></li>)}</ul><div className="studio-proof"><span>In production at Growve & in my projects</span><a href="#experience">See the work behind the stack <ArrowUpRight size={14}/></a></div></div>
    <div className="supporting-toolkit">{[{name:'Frontend',title:'Interfaces & mobile'}, {name:'Backend',title:'Services & integrations'}, {name:'Data',title:'Data & storage'}, {name:'Tools',title:'Tools & deployment'}].map((category,index) => <div className="studio-group" key={category.name}><h3><span>0{index+1}</span>{category.title}</h3><ul>{remaining.filter(skill => skill.categories[0] === category.name).map(skill => <li key={skill.name}><TechIcon skill={skill}/><span>{skill.name}</span></li>)}</ul></div>)}</div>
  </div></section>
}

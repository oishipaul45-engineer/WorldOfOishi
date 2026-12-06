import ProjectEditorial from "./components/ProjectEditorial";
import MorphCursor from "./components/MorphCursor";
import FinalContact from "./components/FinalContact";
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDown, ExternalLink, Code2, FileText, BookOpen, GitCommit, Wrench, MoveUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import './App.css';

type Chapter = { name: string; eyebrow: string; title: string; description: string; stack: string[]; accent: string; github?: string; live?: string };
const base = 'https://github.com/oishipaul45-engineer/';
const chapters: Chapter[] = [
  { name:'INTRO', eyebrow:'A PERSONAL EXPERIMENT / 2026', title:'I build things that refuse to be ordinary.', description:'Oishi Paul  -  aspiring AI engineer, full-stack developer, and maker of expressive digital experiences. Scroll to explore nine things I brought to life.', stack:['DESIGN','ENGINEERING','CURIOSITY'], accent:'#ff5a1f' },
  { name:'AETHERA', eyebrow:'01 / IMMERSIVE STORYTELLING', title:'A library for the stories we carry.', description:'An explorable 3D library for memories, letters, stories, and moments worth keeping.', stack:['INTERACTIVE 3D','STORYTELLING','CREATIVE WEB'], accent:'#c895ff', github:base+'AETHERA', live:'https://aethera-library.vercel.app/' },
  { name:'CAMPVERSE', eyebrow:'02 / CAMPUS DISCOVERY', title:'Campus life, reimagined.', description:'A connected campus experience for discovering events, organizations, schedules, and places.', stack:['REACT','TYPESCRIPT','INTERACTIVE UI'], accent:'#ffbb4b', github:base+'Campverse', live:'https://campverse-d5016.web.app/' },
  { name:'SONORA', eyebrow:'03 / MUSIC & EXPERIENCE', title:'Your sound. Your space.', description:'An expressive music streaming application where sound, discovery, and visual design come together.', stack:['REACT','TYPESCRIPT','MUSIC'], accent:'#ff4eaa', github:base+'sonora', live:'https://sonora-two-psi.vercel.app/' },
  { name:'SKILLORBIT', eyebrow:'04 / LEARNING & COMMUNITY', title:'Everything we know connects.', description:'A peer-to-peer skill exchange platform for people who want to teach, learn, and grow together.', stack:['JAVASCRIPT','FIREBASE','COMMUNITY'], accent:'#c7ff39', github:base+'SkillOrbit', live:'https://oishipaul45-engineer.github.io/SkillOrbit/' },
  { name:'CREDORA', eyebrow:'05 / FULL-STACK PRODUCT', title:'Identity, built with intention.', description:'A professional workspace for skills, identity, career direction, and personal growth.', stack:['REACT','FASTAPI','POSTGRESQL'], accent:'#ff895a', github:base+'Credora', live:'https://credora-connect.vercel.app/' },
  { name:'FINOVA', eyebrow:'06 / FINANCIAL TECHNOLOGY', title:'Make sense of the numbers.', description:'A personal finance dashboard with budgets, expenses, analytics, savings goals, and cloud data.', stack:['JAVASCRIPT','FIREBASE','ANALYTICS'], accent:'#5edbff', github:base+'Finova-Financial-Dashboard', live:'https://finova-a6602.web.app/' },
  {
    name:'AUTOPSY',
    eyebrow:'07 / AI & PROMPT ENGINEERING',
    title:'Every failed prompt leaves a trace.',
    description:'An AI forensic laboratory that dissects prompts, runs controlled experiments, evaluates responses, and reconstructs instructions using evidence rather than guesswork.',
    stack:['REACT','FASTAPI','GEMINI','MACHINE LEARNING'],
    accent:'#ccff00',
    github:base+'AUTOPSY',
    live:'https://autopsy-psi.vercel.app/'
  },
  {
    name:'GLYPH',
    eyebrow:'08 / LANGUAGE ENGINEERING',
    title:'Human first. Computer second.',
    description:'An original experimental programming language with its own lexer, parser, AST, interpreter, multilingual syntax, browser-based Studio, and creative coding environment.',
    stack:['TYPESCRIPT','REACT','CUSTOM INTERPRETER','LANGUAGE DESIGN'],
    accent:'#ff542e',
    github:base+'GLYPH',
    live:'https://glyph-studio-ten.vercel.app/'
  },
  {
    name:'SECONDLIFE',
    eyebrow:'09 / SOCIAL IMPACT',
    title:'Good things deserve another story.',
    description:'A free community-powered platform that connects people through donations, item requests, local matching, and meaningful exchanges without monetary transactions.',
    stack:['REACT','FASTAPI','POSTGRESQL','THREE.JS'],
    accent:'#a8d68d',
    github:base+'SecondLife',
    live:'https://secondlife-web-iota.vercel.app/'
  },
  { name:'CONTACT', eyebrow:'10 / WHAT COMES NEXT', title:'The next idea starts here.', description:'Thanks for exploring. Let us make something ambitious, beautiful, and useful.', stack:['AVAILABLE TO CONNECT'], accent:'#ff5a1f' }
];

const toolGroups = [
  {label:'Frontend / Experiences', items:[{name:'React + TypeScript',used:'CampVerse Â· Sonora Â· Credora'},{name:'3D + Interaction',used:'Aethera Â· CampVerse'},{name:'JavaScript + CSS',used:'Finova Â· SkillOrbit'}]},
  {label:'Backend / Cloud',items:[{name:'FastAPI + Python',used:'Credora'},{name:'Firebase + Firestore',used:'Finova Â· SkillOrbit'},{name:'PostgreSQL + SQLAlchemy',used:'Credora'}]},
  {label:'Creative Practice',items:[{name:'Interface Design',used:'All nine projects'},{name:'Experimental Storytelling',used:'Aethera Â· Sonora'},{name:'Analytics & Data Visualisation',used:'Finova'}]}
];
const ideaNotes = [
  {label:'WHAT IF...',body:'The interface tells a story without asking the visitor to click through menus.',tone:'orange',rotate:-5},
  {label:'BUILD BETTER',body:'Beautiful is good. Functional, accessible and beautiful is better.',tone:'lime',rotate:4},
  {label:'NEXT EXPERIMENT',body:'Mix real interaction, surprising motion and useful software.',tone:'violet',rotate:-3},
  {label:'REMINDER',body:'Every project has its own personality. Let the work speak.',tone:'blue',rotate:5},
];

type PublicRepo = {name:string; html_url:string; pushed_at:string; description:string|null; fork:boolean};
type PublicEvent = {id:string;type:string;created_at:string;repo:{name:string}};
function Activity(){
 const [repos,setRepos] = useState<PublicRepo[]>([]);
 const [events,setEvents] = useState<PublicEvent[]>([]);
 const [loading,setLoading] = useState(true);
 const [error,setError] = useState(false);
 useEffect(()=>{
  const ctrl = new AbortController();
  Promise.all([
   fetch('https://api.github.com/users/oishipaul45-engineer/repos?per_page=100&sort=pushed', {signal:ctrl.signal}),
   fetch('https://api.github.com/users/oishipaul45-engineer/events/public?per_page=30', {signal:ctrl.signal})
  ]).then(async ([a,b])=>{
    if(!a.ok || !b.ok) throw Error('GitHub API unavailable');
    const [all,activity] = await Promise.all([a.json(), b.json()]);
    setRepos((all as PublicRepo[]).filter(r=>!r.fork).slice(0,4));
    setEvents((activity as PublicEvent[]).slice(0,5));
  }).catch(()=>{if(!ctrl.signal.aborted)setError(true)}).finally(()=>{if(!ctrl.signal.aborted)setLoading(false)});
  return ()=>ctrl.abort();
 },[]);
 const date=(iso:string)=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric'}).format(new Date(iso));
 return <section id="activity" className="extra-section activity-section">
   <div className="extra-heading"><span>08 / LIVE SIGNAL</span><h2>CODE IN <em>MOTION.</em></h2><p>A live snapshot from my public GitHub activity, not invented contribution counts.</p></div>
   {loading?<div className="api-state">Connecting to public GitHub activityâ€¦</div>:error?<div className="api-state">GitHub activity is unavailable right now. <a href="https://github.com/oishipaul45-engineer" target="_blank" rel="noreferrer">View my GitHub <ArrowUpRight size={14}/></a></div>:<div className="activity-grid">
     <div className="activity-panel"><div className="panel-kicker"><GitCommit size={18}/> RECENT PUBLIC EVENTS</div>{events.length?events.map(event=><div className="activity-line" key={event.id}><span className="event-dot"/><div><strong>{event.type.replace('Event','').replace(/([a-z])([A-Z])/g,'$1 $2')}</strong><small>{event.repo.name.split('/').pop()}</small></div><time>{date(event.created_at)}</time></div>):<p>No recent public events returned by GitHub.</p>}</div>
     <div className="activity-panel"><div className="panel-kicker"><Code2 size={18}/> RECENTLY UPDATED REPOSITORIES</div>{repos.map(repo=><a className="repo-line" key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer"><span>{repo.name}<small>Updated {date(repo.pushed_at)}</small></span><MoveUpRight size={18}/></a>)}</div>
   </div>}
   <p className="extra-footnote">Public API data may be delayed or rate-limited. Private repositories and private commits are not shown.</p>
 </section>;
}
function ExtendedSections(){
 const [tool,setTool] = useState<string|null>(null);
 const [mediumPosts,setMediumPosts] = useState<Array<{title:string;link:string;pubDate:string}>>([]);
 // Add a personal Medium username here only when supplied. Empty means no invented stories.
 const mediumHandle = '';
 useEffect(()=>{if(!mediumHandle)return; const c=new AbortController();fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent('https://medium.com/feed/@'+mediumHandle)}`,{signal:c.signal}).then(r=>r.json()).then(j=>{if(j.status==='ok')setMediumPosts((j.items||[]).slice(0,4))}).catch(()=>{});return()=>c.abort()},[]);
 return <div className="extras" id="beyond">
   <div className="extras-intro"><span>BEYOND THE NINE PROJECTS</span><h2>THE PERSON <em>BEHIND</em> THE PIXELS.</h2><p>The sculptures tell the project stories. These sections show my tools, activity, thoughts and next steps.</p></div>
   <section className="extra-section toolbox-section" id="toolbox"><div className="extra-heading"><span>07 / THE TOOLBOX</span><h2>WHAT I <em>BUILD WITH.</em></h2><p>Explore a technology to see where I've used it.</p></div><div className="tool-columns">{toolGroups.map(group=><div className="tool-group" key={group.label}><div className="panel-kicker"><Wrench size={17}/>{group.label}</div>{group.items.map(t=><button key={t.name} className={'tool-row '+(tool===t.name?'selected':'')} onClick={()=>setTool(tool===t.name?null:t.name)} aria-expanded={tool===t.name}><span>{t.name}</span><ArrowUpRight size={16}/>{tool===t.name&&<small>Used in: {t.used}</small>}</button>)}</div>)}</div></section>
   <Activity/>
   <section className="extra-section notes-section" id="notes"><div className="extra-heading"><span>09 / CREATIVE SCRAPS</span><h2>THE <em>PINBOARD.</em></h2><p>Little ideas from my creative process. Drag the notes around.</p></div><div className="notes-stage">{ideaNotes.map((note,i)=><motion.div key={note.label} className={'idea-note '+note.tone} drag dragMomentum={false} dragElastic={.12} initial={{rotate:note.rotate}} whileDrag={{scale:1.06,zIndex:5,cursor:'grabbing'}} style={{rotate:note.rotate}}><span>PINNED NOTE 0{i+1}</span><h3>{note.label}</h3><p>{note.body}</p><span className="note-pin"/></motion.div>)}</div></section>
   <section className="extra-section writing-section" id="writing"><div className="extra-heading"><span>10 / WRITING & DOCUMENTS</span><h2>WORDS, <em>TOO.</em></h2><p>A home for articles, technical stories and my rÃ©sumÃ©.</p></div><div className="writing-grid"><div className="writing-panel"><BookOpen size={30}/><h3>Writing / Articles</h3>{mediumPosts.length?mediumPosts.map(p=><a key={p.link} href={p.link} target="_blank" rel="noreferrer">{p.title} <ArrowUpRight size={14}/></a>):<p>Articles will appear here once I connect my own blog or Medium profile. No sample posts or someone else's writing.</p>}</div><div className="writing-panel">
  <FileText size={30}/>
  <h3>Beyond the Code.</h3>
  <p>
    A closer look at my journey, the skills I've developed,
    and the experiences shaping what I create.
  </p>
  <a
    href="/resume/Oishi_Paul_Resume_Updated%20(1).pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    EXPLORE MY STORY <ArrowUpRight size={16}/>
  </a>
</div></div></section>
   <div className="extra-end"><span>THAT'S MY CREATIVE PROCESS, SO FAR.</span><a href="#intro">BACK TO THE BEGINNING â†‘</a></div>
 </div>
}

export default function App(){
  const [index,setIndex]=useState(0);
  
  useEffect(()=>{
    let raf=0;
    const update=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
      const sections = Array.from(document.querySelectorAll<HTMLElement>(".chapter")); const marker = window.scrollY + window.innerHeight * 0.38; const p = Math.max(0, sections.reduce((active, section, i) => section.offsetTop <= marker ? i : active, 0));
      setIndex(Math.min(chapters.length-1,Math.floor(p+.38)));
      
    })};
    update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
    return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);cancelAnimationFrame(raf)};
  },[]);
  return <div className="app" style={{'--accent':chapters[index].accent} as React.CSSProperties}>
    <div className="glow"/>
    <MorphCursor />
<header className="nav"><a href="#intro" className="brand">OISHI<span> / </span>PAUL</a><span className="nav-center">THE SHAPE OF IDEAS</span><a href="#beyond">MORE ABOUT ME <ArrowUpRight size={15}/></a></header>
    <div className="scene editorial-scene" aria-hidden="true">
  <ProjectEditorial
    key={chapters[index].name}
    name={chapters[index].name}
    accent={chapters[index].accent}
  />
</div>
    <div className="progress"><span>{String(index).padStart(2,'0')} / {String(chapters.length-1).padStart(2,'0')}</span><div className="progress-track"><div style={{height:`${index/(chapters.length-1)*100}%`}}/></div><span>SCROLL TO EXPLORE</span></div>
    <main>{chapters.map((ch,i)=><section key={ch.name} id={i===0?'intro':ch.name==='CONTACT'?'contact':ch.name.toLowerCase()} className={`chapter ${i===index?'is-active':''}`}>
      <div className="content">
        <span className="eyebrow"><span className="indicator"/> {ch.eyebrow}</span>
        {i===0?<><h1>OISHI <em>PAUL.</em></h1><p className="intro-tag">NOT MADE TO BLEND IN.</p></>:<><span className="number">{String(i).padStart(2,'0')}</span><h2>{ch.name==='CONTACT'?"LET'S BUILD.":ch.name}</h2></>}
        <h3>{ch.title}</h3><p className="description">{ch.description}</p>
        <div className="tags">{ch.stack.map(t=><span key={t}>{t}</span>)}</div>
        {ch.github&&<div className="links"><a href={ch.live} target="_blank" rel="noreferrer">LIVE EXPERIENCE <ExternalLink size={16}/></a><a href={ch.github} target="_blank" rel="noreferrer">SOURCE CODE <Code2 size={16}/></a></div>}
        {ch.name==='CONTACT'&&<div className="links"><a href="https://github.com/oishipaul45-engineer" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/oishi-paul-328a37399" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={16}/></a></div>}
        {i===0&&<a className="discover" href="#aethera">SCROLL TO BEGIN <ArrowDown size={16}/></a>}
      </div>
      <div className="chapter-mark">{ch.name} <span> / EXPERIMENT {String(i).padStart(2,'0')}</span></div>
    </section>)}<ExtendedSections/></main>
    <FinalContact />
<footer>DESIGNED TO BE EXPLORED. BUILT BY OISHI PAUL. Â© 2026</footer>
  </div>
}


import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Code2, Sparkles, Send, UserRound, X, Layers3, Mail, ChevronRight } from 'lucide-react';

const projects = [
  { name: 'Minex Network', tag: 'Blockchain • Web3', description: 'A dark-themed blockchain and RWA tokenization web experience.', href: 'https://github.com/iGurpeetSingh/MinexNetwork' },
  { name: 'Crypto', tag: 'Crypto • Web Design', description: 'A cryptocurrency website project focused on a modern digital experience.', href: 'https://github.com/iGurpeetSingh/Crypto' },
  { name: 'Coaching Test Preparation', tag: 'Education • Web App', description: 'A coaching and test-preparation website project.', href: 'https://github.com/iGurpeetSingh/Coaching-test-preparation' },
  { name: 'GridNova', tag: 'Web Project', description: 'A web project from my GitHub workspace. Open the repository to explore the code.', href: 'https://github.com/iGurpeetSingh/GridNova' },
];

const skills = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'GSAP', 'Vite', 'Git', 'GitHub', 'Responsive Design'];

const responses = {
  about: {
    title: 'ABOUT ME',
    text: "Hey! I'm Gurpreet Singh — a Web Designer and Frontend Developer. I enjoy turning ideas into clean, modern and responsive digital experiences. I work with modern frontend tools and focus on interfaces that look great on mobile and desktop.",
    facts: ['Frontend Developer', 'Web Designing', 'Responsive UI', 'Creative interfaces']
  },
  skills: {
    title: 'MY SKILLS',
    text: 'Here are the technologies and tools I work with to build websites and interactive user interfaces.',
    skills: true
  },
  projects: {
    title: 'SELECTED PROJECTS',
    text: "Here are some projects from my GitHub workspace. Choose any project to explore its repository and see the work.",
    projects: true
  },
  clients: {
    title: 'COLLABORATION',
    text: "I'm open to collaborating on creative website ideas, frontend development and responsive web experiences. If you have a project in mind, let's connect.",
    facts: ['Website development', 'Frontend UI', 'Responsive design', 'Creative collaboration']
  },
  contact: {
    title: 'LET’S CONNECT',
    text: 'You can explore my work on GitHub or reach out to discuss a website, collaboration or project opportunity.',
    contact: true
  }
};

function getResponse(value) {
  const q = value.toLowerCase();
  if (/(about|who are|introduce|yourself|guri|gurpreet)/.test(q)) return responses.about;
  if (/(skill|stack|language|technology|tech)/.test(q)) return responses.skills;
  if (/(project|work|portfolio|github)/.test(q)) return responses.projects;
  if (/(client|collaborat|hire|freelance)/.test(q)) return responses.clients;
  if (/(contact|email|connect|reach)/.test(q)) return responses.contact;
  return { title: 'ASK ME ANYTHING', text: "I can help you explore Gurpreet's portfolio. Try one of these topics: About, Skills, Projects, Clients or Contact.", facts: ['About', 'Skills', 'Projects', 'Clients', 'Contact'] };
}

function App() {
  const [messages, setMessages] = useState([{ id: 1, role: 'assistant', text: "Hey there! I'm Gurpreet's portfolio assistant. Tap a topic below or ask me about my work.", done: true }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [activeTopic, setActiveTopic] = useState('');
  const scrollRef = useRef(null);
  const idRef = useRef(2);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = (value) => {
    const clean = value.trim();
    if (!clean || typing) return;
    const response = getResponse(clean);
    const userMessage = { id: idRef.current++, role: 'user', text: clean, done: true };
    const assistantMessage = { id: idRef.current++, role: 'assistant', text: response.text, title: response.title, extra: response, done: false, shown: 0 };
    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setInput('');
    setTyping(true);
    setActiveTopic(response.title);
    let count = 0;
    const timer = window.setInterval(() => {
      count += 2;
      setMessages(prev => prev.map(m => m.id === assistantMessage.id ? { ...m, shown: Math.min(count, response.text.length), done: count >= response.text.length } : m));
      if (count >= response.text.length) {
        window.clearInterval(timer);
        setTyping(false);
      }
    }, 18);
  };

  const quickTopics = [
    { label: 'About Me', key: 'about', icon: UserRound },
    { label: 'Skills', key: 'skills', icon: Code2 },
    { label: 'Projects', key: 'projects', icon: Layers3 },
    { label: 'Clients', key: 'clients', icon: Sparkles },
    { label: 'Contact', key: 'contact', icon: Mail },
  ];

  return (
    <main className="portfolio-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">G</span><span>GURPREET<span className="brand-dot">.</span></span></a>
        <div className="availability"><span className="pulse-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
        <a className="github-top" href="https://github.com/iGurpeetSingh" target="_blank" rel="noreferrer"><Github size={17}/> <span>GitHub</span><ArrowUpRight size={14}/></a>
      </header>

      <section className="hero" id="home">
        <div className="hello-pill"><span className="hello-spark">✦</span> HELLO, I'M</div>
        <h1>Gurpreet <span>Singh</span><br/><em>Web Developer</em></h1>
        <p className="hero-subtitle">I build modern, responsive and engaging digital experiences.</p>

        <div className="hero-stage">
          <div className="orbit orbit-large" />
          <div className="orbit orbit-small" />
          <div className="portrait-glow" />
          <div className="portrait-ring"><img src="/profile.jpg" alt="Gurpreet Singh" className="portrait" /></div>
          <div className="float-card float-left"><span className="float-icon"><Code2 size={16}/></span><span><b>Frontend</b><small>Development</small></span></div>
          <div className="float-card float-right"><span className="float-icon"><Sparkles size={16}/></span><span><b>Creative</b><small>Web Design</small></span></div>
        </div>

        <div className="hero-actions">
          <button className="primary-btn" onClick={() => sendMessage('About me')}>More About Me <ArrowUpRight size={17}/></button>
          <button className="outline-btn" onClick={() => sendMessage('Show my projects')}>See My Work <ChevronRight size={17}/></button>
        </div>
      </section>

      <section className="assistant-panel" aria-label="Interactive portfolio assistant">
        <div className="panel-topline"><div className="assistant-brand"><span className="assistant-avatar"><Sparkles size={16}/></span><span><b>GURPREET AI</b><small>PORTFOLIO ASSISTANT</small></span></div><span className="live-status"><i/> LIVE</span></div>
        <div className="chat-stream" ref={scrollRef}>
          {messages.map(message => (
            <div className={`message-row ${message.role}`} key={message.id}>
              {message.role === 'assistant' && <div className="bot-avatar"><Sparkles size={15}/></div>}
              <div className={`message-bubble ${message.role}`}>
                {message.title && <div className="response-kicker">{message.title}</div>}
                <p>{message.done ? message.text : message.text.slice(0, message.shown)}{!message.done && <span className="typing-cursor">▍</span>}</p>
                {message.done && message.extra?.facts && <div className="fact-grid">{message.extra.facts.map(f => <span key={f}>{f}</span>)}</div>}
                {message.done && message.extra?.skills && <div className="skill-cloud">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>}
                {message.done && message.extra?.projects && <div className="project-list">{projects.map((project, index) => <a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.name}><span className="project-index">0{index + 1}</span><span className="project-info"><b>{project.name}</b><small>{project.tag}</small><em>{project.description}</em></span><ArrowUpRight size={17}/></a>)}</div>}
                {message.done && message.extra?.contact && <a className="contact-link" href="https://github.com/iGurpeetSingh" target="_blank" rel="noreferrer"><Github size={16}/> github.com/iGurpeetSingh <ArrowUpRight size={14}/></a>}
              </div>
            </div>
          ))}
          {typing && <div className="typing-note"><span/><span/><span/> Gurpreet AI is typing</div>}
        </div>
        <div className="quick-topics">{quickTopics.map(({label,key,icon:Icon}) => <button className={activeTopic === responses[key].title ? 'topic-chip active' : 'topic-chip'} key={key} onClick={() => sendMessage(key)} disabled={typing}><Icon size={14}/>{label}</button>)}</div>
        <form className="chat-input-wrap" onSubmit={e => { e.preventDefault(); sendMessage(input); }}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Try about, skills, or projects..." aria-label="Ask about Gurpreet" />
          <button type="submit" disabled={!input.trim() || typing} aria-label="Send message"><Send size={17}/></button>
        </form>
        <div className="prompt-hint">YOU CAN ASK ABOUT: <span>ABOUT</span> · <span>SKILLS</span> · <span>PROJECTS</span> · <span>CLIENTS</span> · <span>CONTACT</span></div>
      </section>
      <footer className="footer"><span>© {new Date().getFullYear()} GURPREET SINGH</span><span>DESIGNED WITH <b>✦</b> & BUILT FOR THE WEB</span></footer>
    </main>
  );
}

export default App;

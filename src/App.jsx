import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Code2, Sparkles, Send, UserRound, Layers3, Mail, Users, Moon, Sun, Quote, MapPin, BriefcaseBusiness, X } from 'lucide-react';

const projects = [
  { name: 'Minex Network', tag: 'Blockchain · Web3', description: 'A dark-themed blockchain experience focused on RWA tokenization, MIRA-20 and community revenue sharing.', href: 'https://github.com/gaurisingh7878/MinexNetwork' },
  { name: 'Crypto Website', tag: 'Crypto · Frontend', description: 'A cryptocurrency website interface with modern dark styling and responsive sections.', href: 'https://github.com/iGurpeetSingh/Crypto' },
  { name: 'Coaching Test Preparation', tag: 'Education · Web', description: 'A website project for coaching and test-preparation content.', href: 'https://github.com/iGurpeetSingh/Coaching-test-preparation' },
  { name: 'Raindrop Events', tag: 'Events · Business Website', description: 'An event-management website with service, production and marketing sections.', href: 'https://github.com/iGurpeetSingh' },
];

const skills = [
  { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Vite'] },
  { group: 'UI & Motion', items: ['Responsive Design', 'Framer Motion', 'AOS', 'Swiper', 'Lottie'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
];

const topics = [
  { label: 'About Me', key: 'about', icon: UserRound },
  { label: 'Skills', key: 'skills', icon: Code2 },
  { label: 'Projects', key: 'projects', icon: Layers3 },
  { label: 'Clients', key: 'clients', icon: Users },
  { label: 'Contact', key: 'contact', icon: Mail },
];

const answerBank = {
  about: {
    title: 'ABOUT ME',
    text: "Hi! I'm Gurpreet Singh, a web developer who enjoys building modern, responsive websites and interactive user interfaces. I mainly work with React.js, JavaScript and Tailwind CSS, and I like turning ideas into polished digital experiences.",
    bullets: ['Web Developer', 'Frontend-focused', 'Responsive website design', 'Based in India']
  },
  skills: {
    title: 'SKILLS & TECHNOLOGIES',
    text: 'These are the tools and technologies I have worked with across my web projects.',
    kind: 'skills'
  },
  projects: {
    title: 'MY PROJECTS',
    text: "Here are selected projects from my work. Open a project to visit its GitHub repository.",
    kind: 'projects'
  },
  clients: {
    title: 'WORK & COLLABORATION',
    text: "I've worked on different kinds of web experiences, including business websites, event-management pages, education interfaces and blockchain/crypto projects. I'm interested in collaborating on thoughtful frontend and website projects.",
    bullets: ['Business websites', 'Event & marketing websites', 'Education interfaces', 'Blockchain & crypto interfaces']
  },
  contact: {
    title: 'CONTACT',
    text: "Want to discuss a website or a collaboration? You can reach me through GitHub. Send a message with a short description of your project.",
    kind: 'contact'
  }
};

function answerFor(query) {
  const q = query.toLowerCase();
  if (/about|who are|who is|introduc|yourself|gurpreet|gauri/.test(q)) return answerBank.about;
  if (/skill|stack|language|technology|tech|know/.test(q)) return answerBank.skills;
  if (/project|work|portfolio|github|website|built|made/.test(q)) return answerBank.projects;
  if (/client|collaborat|hire|freelance|experience/.test(q)) return answerBank.clients;
  if (/contact|email|phone|reach|connect/.test(q)) return answerBank.contact;
  return {
    title: 'LET ME HELP YOU',
    text: "You can ask me about Gurpreet's background, skills, projects, collaboration or contact details. Choose one of the topics below to explore the portfolio.",
    bullets: ['About Me', 'Skills', 'Projects', 'Clients', 'Contact']
  };
}

function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [dark, setDark] = useState(true);
  const [activeTopic, setActiveTopic] = useState('');
  const chatEndRef = useRef(null);
  const timerRef = useRef(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (chatOpen && chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, chatOpen]);

  useEffect(() => () => window.clearInterval(timerRef.current), []);

  const sendMessage = (value) => {
    const question = value.trim();
    if (!question || typing) return;
    setChatOpen(true);
    const response = answerFor(question);
    const userId = nextId.current++;
    const assistantId = nextId.current++;
    setMessages(prev => [...prev, { id: userId, role: 'user', text: question }, { id: assistantId, role: 'assistant', text: '', fullText: response.text, response, title: response.title }]);
    setInput('');
    setTyping(true);
    setActiveTopic(response.title);
    let cursor = 0;
    window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      cursor = Math.min(cursor + 2, response.text.length);
      setMessages(prev => prev.map(message => message.id === assistantId ? { ...message, text: response.text.slice(0, cursor), complete: cursor === response.text.length } : message));
      if (cursor >= response.text.length) {
        window.clearInterval(timerRef.current);
        setTyping(false);
      }
    }, 24);
  };

  const startChat = (topic) => sendMessage(topic);

  return (
    <main className={dark ? 'site dark' : 'site light'}>
      <div className="side-word side-left">GURPREET SINGH · WEB DEVELOPER</div>
      <div className="side-word side-right">WEB DEVELOPER · GURPREET SINGH</div>
      <div className="site-frame">
        <button className="theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle theme">{dark ? <Moon size={19}/> : <Sun size={19}/>}</button>

        {!chatOpen ? (
          <section className="landing">
            <div className="greeting-pill">Hello!<i>〃</i></div>
            <h1>I'm <span>Gurpreet,</span><br/>Web Developer</h1>
            <div className="landing-stage">
              <div className="testimonial">
                <Quote size={25} fill="currentColor"/>
                <p>Passionate about creating modern websites, thoughtful interfaces and digital experiences that make ideas feel real.</p>
                <strong>Gurpreet Singh · Web Developer</strong>
              </div>
              <div className="portrait-area">
                <div className="portrait-disc"/>
                <img className="hero-portrait" src="/profile.jpg" alt="Gurpreet Singh portrait"/>
              </div>
              <div className="hero-cta">
                <button className="hero-button filled" onClick={() => startChat('about')}>More About Me</button>
                <button className="hero-button bordered" onClick={() => startChat('projects')}>See My Work</button>
              </div>
            </div>
            <div className="chat-launcher">
              <form className="launcher-form" onSubmit={event => { event.preventDefault(); sendMessage(input); }}>
                <input value={input} onChange={event => setInput(event.target.value)} placeholder="Try about, skills, or projects..." aria-label="Ask about Gurpreet"/>
                <button type="submit" disabled={!input.trim()} aria-label="Start chat"><ArrowUpRight size={21}/></button>
              </form>
              <div className="launcher-topics">{topics.map(({label,key,icon:Icon}) => <button key={key} onClick={() => startChat(key)}><Icon size={14}/>{label}</button>)}</div>
            </div>
            <div className="landing-hint"><span>☏</span> You can ask me about : about · skills · projects · clients · contact</div>
          </section>
        ) : (
          <section className="chat-screen">
            <div className="chat-header">
              <div className="chat-heading"><span className="chat-avatar"><Sparkles size={17}/></span><span><b>GURPREET SINGH</b><small>PORTFOLIO ASSISTANT <i/> ONLINE</small></span></div>
              <button className="back-home" onClick={() => { setChatOpen(false); setMessages([]); setActiveTopic(''); }}><X size={16}/> Close chat</button>
            </div>
            <div className="conversation">
              <div className="welcome-copy">
                <p>Hi there! I'm <strong>Gurpreet Singh</strong>!</p>
                <p>Please use the following commands to learn more about my journey:</p>
                <strong>about, skills, projects, clients, contact.</strong>
              </div>
              {messages.map(message => (
                <div className={`chat-line ${message.role}`} key={message.id}>
                  {message.role === 'user' ? (
                    <div className="user-bubble">{message.text}</div>
                  ) : (
                    <>
                      <div className="mini-avatar"><img src="/profile.jpg" alt="Gurpreet"/></div>
                      <div className="assistant-answer">
                        <div className="answer-title">{message.title}</div>
                        <p>{message.text}{!message.complete && <span className="typing-caret">▋</span>}</p>
                        {message.complete && message.response.bullets && <ul className="answer-bullets">{message.response.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
                        {message.complete && message.response.kind === 'skills' && <div className="skill-groups">{skills.map(group => <div className="skill-group" key={group.group}><h4>{group.group}</h4><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>}
                        {message.complete && message.response.kind === 'projects' && <div className="chat-projects">{projects.map((project, index) => <a href={project.href} target="_blank" rel="noreferrer" className="chat-project" key={project.name}><span className="project-no">0{index + 1}</span><span><b>{project.name}</b><small>{project.tag}</small><em>{project.description}</em></span><ArrowUpRight size={17}/></a>)}</div>}
                        {message.complete && message.response.kind === 'contact' && <a className="github-contact" href="https://github.com/iGurpeetSingh" target="_blank" rel="noreferrer"><Github size={16}/> github.com/iGurpeetSingh <ArrowUpRight size={14}/></a>}
                      </div>
                    </>
                  )}
                </div>
              ))}
              {typing && <div className="typing-status"><span/><span/><span/> Gurpreet is typing...</div>}
              <div ref={chatEndRef}/>
            </div>
            <div className="chat-compose">
              <form className="compose-form" onSubmit={event => { event.preventDefault(); sendMessage(input); }}>
                <input value={input} onChange={event => setInput(event.target.value)} placeholder="Type your message here..." aria-label="Type your message"/>
                <button type="submit" disabled={!input.trim() || typing} aria-label="Send message"><Send size={18}/></button>
              </form>
              <div className="compose-topics">{topics.map(({label,key,icon:Icon}) => <button className={activeTopic === answerBank[key].title ? 'selected' : ''} key={key} onClick={() => sendMessage(key)} disabled={typing}><Icon size={14}/>{label}</button>)}</div>
            </div>
          </section>
        )}
      </div>
      <footer className="site-footer"><span>© {new Date().getFullYear()} GURPREET SINGH</span><span>DESIGNED WITH <b>✦</b> & BUILT FOR THE WEB</span></footer>
    </main>
  );
}

export default App;

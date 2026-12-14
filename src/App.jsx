import React, { useEffect, useRef, useState } from 'react';
import HalftoneReveal from './HalftoneReveal';
import Grainient from './Grainient';
import { ArrowUpRight, Github, Linkedin, Instagram, Code2, Sparkles, Send, UserRound, Layers3, Mail, Phone, Users, Moon, Sun, Quote, X } from 'lucide-react';

const projects = [
  { name: 'Minex Network', tag: 'Blockchain · Web3', description: 'A dark-themed blockchain experience focused on RWA tokenization, MIRA-20 and community revenue sharing.', href: 'https://github.com/gaurisingh7878/MinexNetwork' },
  { name: 'Crypto Website', tag: 'Crypto · Frontend', description: 'A cryptocurrency website interface with modern dark styling and responsive sections.', href: 'https://github.com/iGurpeetSingh/Crypto' },
  { name: 'Coaching Test Preparation', tag: 'Education · Web', description: 'A website project for coaching and test-preparation content.', href: 'https://github.com/iGurpeetSingh/Coaching-test-preparation' },
  { name: 'Raindrop Events', tag: 'Events · Business Website', description: 'An event-management website with service, production and marketing sections.', href: 'https://github.com/iGurpeetSingh' },
];

const skills = [
  { group: 'Frontend', items: [
    { name: 'HTML5', slug: 'html5', color: 'E34F26' },
    { name: 'CSS3', slug: 'css3', color: '1572B6' },
    { name: 'JavaScript', slug: 'javascript', color: 'F7DF1E' },
    { name: 'React.js', slug: 'react', color: '61DAFB' },
    { name: 'Tailwind CSS', slug: 'tailwindcss', color: '06B6D4' },
    { name: 'Vite', slug: 'vite', color: '646CFF' },
  ]},
  { group: 'UI & Motion', items: [
    { name: 'Responsive Design', short: 'UI', color: '#6C9EFF' },
    { name: 'Framer Motion', slug: 'framer', color: '0055FF' },
    { name: 'AOS', short: 'AOS', color: '#FF9F43' },
    { name: 'Swiper', slug: 'swiper', color: '6332F6' },
    { name: 'Lottie', slug: 'lottiefiles', color: '00DDB3' },
  ]},
  { group: 'Tools', items: [
    { name: 'Git', slug: 'git', color: 'F05032' },
    { name: 'GitHub', slug: 'github', color: 'F0F6FC' },
    { name: 'VS Code', slug: 'visualstudiocode', color: '007ACC' },
  ]},
];

const contactDetails = {
  email: 'your.email@example.com', // Replace with Gurpreet's real Gmail address.
  phone: '+91 XXXXX XXXXX', // Replace with Gurpreet's real mobile number.
};

const topics = [
  { label: 'About Me', key: 'about', icon: UserRound },
  { label: 'Skills', key: 'skills', icon: Code2 },
  { label: 'Projects', key: 'projects', icon: Layers3 },
  { label: 'Clients', key: 'clients', icon: Users },
  { label: 'Contact', key: 'contact', icon: Mail },
];

function getTopicPresentation(query) {
  const q = query.toLowerCase().trim();
  if (/^(about|about me|who are you|who is gurpreet|introduce yourself)$/.test(q) || /tell me about gurpreet|about gurpreet/.test(q)) {
    return { title: 'ABOUT ME', kind: 'about', bullets: ['Web Developer', 'Frontend-focused', 'Responsive website design', 'Based in India'] };
  }
  if (/^(skills?|my skills|tech stack|technologies)$/.test(q) || /what (are|is) (your|his) skills|which technologies/.test(q)) return { title: 'SKILLS & TECHNOLOGIES', kind: 'skills' };
  if (/^(projects?|my projects|show projects|show my work)$/.test(q) || /which projects|tell me about (your|his) projects/.test(q)) return { title: 'MY PROJECTS', kind: 'projects' };
  if (/^(clients?|collaboration)$/.test(q) || /hire|freelance|collaborat/.test(q)) return { title: 'WORK & COLLABORATION', kind: 'clients', bullets: ['Business websites', 'Event & marketing websites', 'Education interfaces', 'Blockchain & crypto interfaces'] };
  if (/^(contact|contact me)$/.test(q) || /email|phone|reach you|contact details/.test(q)) return { title: 'LET’S CONNECT', kind: 'contact' };
  return { title: 'GURPREET AI', kind: null };
}

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [activeTopic, setActiveTopic] = useState('');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactNotice, setContactNotice] = useState('');
  const timerRef = useRef(null);
  const nextId = useRef(1);
  const conversationRef = useRef(null);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (!conversation) return;
    // Scroll only the conversation viewport; the page and composer stay in place.
    conversation.scrollTop = conversation.scrollHeight;
  }, [messages]);

  useEffect(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    let restingHeight = viewport?.height || window.innerHeight;

    const syncViewport = () => {
      const currentViewport = window.visualViewport;
      const height = currentViewport?.height || window.innerHeight;
      const offset = currentViewport?.offsetTop || 0;
      root.style.setProperty('--chat-visual-height', `${Math.round(height)}px`);
      root.style.setProperty('--chat-visual-offset', `${Math.round(offset)}px`);

      const inputFocused = document.activeElement?.matches('.compose-form input') || false;
      const isKeyboardOpen = inputFocused && restingHeight - height > 110;
      if (!inputFocused) restingHeight = height;
      setKeyboardOpen(previous => previous === isKeyboardOpen ? previous : isKeyboardOpen);
    };

    const onFocusChange = () => window.requestAnimationFrame(syncViewport);
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    viewport?.addEventListener('resize', syncViewport, { passive: true });
    viewport?.addEventListener('scroll', syncViewport, { passive: true });
    document.addEventListener('focusin', onFocusChange);
    document.addEventListener('focusout', onFocusChange);

    return () => {
      window.removeEventListener('resize', syncViewport);
      viewport?.removeEventListener('resize', syncViewport);
      viewport?.removeEventListener('scroll', syncViewport);
      document.removeEventListener('focusin', onFocusChange);
      document.removeEventListener('focusout', onFocusChange);
      root.style.removeProperty('--chat-visual-height');
      root.style.removeProperty('--chat-visual-offset');
    };
  }, []);

  useEffect(() => () => window.clearInterval(timerRef.current), []);

  const sendMessage = async (value) => {
    const question = value.trim();
    if (!question || typing) return;
    const presentation = getTopicPresentation(question);
    const userId = nextId.current++;
    const assistantId = nextId.current++;
    const previousHistory = messages
      .filter(message => (message.role === 'user' || message.role === 'assistant') && message.text)
      .slice(-12)
      .map(message => ({ role: message.role, content: message.text }));

    setMessages(prev => [...prev,
      { id: userId, role: 'user', text: question, complete: true },
      { id: assistantId, role: 'assistant', text: '', title: presentation.title, response: presentation, complete: false }
    ]);
    setInput('');
    setTyping(true);
    setActiveTopic(presentation.title);

    let reply = '';
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...previousHistory, { role: 'user', content: question }]
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || 'The AI service could not answer right now. Please try again.');
      }
      reply = typeof payload.reply === 'string' ? payload.reply.trim() : '';
      if (!reply) throw new Error('The AI returned an empty reply. Please try again.');
    } catch (error) {
      reply = error.message || 'I could not connect to the AI service. Please try again in a moment.';
    }

    let cursor = 0;
    window.clearInterval(timerRef.current);
    await new Promise(resolve => {
      timerRef.current = window.setInterval(() => {
        cursor = Math.min(cursor + 2, reply.length);
        setMessages(prev => prev.map(message => message.id === assistantId
          ? { ...message, text: reply.slice(0, cursor), complete: cursor === reply.length }
          : message
        ));
        if (cursor >= reply.length) {
          window.clearInterval(timerRef.current);
          setTyping(false);
          resolve();
        }
      }, 16);
    });
  };

  const renderComposer = (compact = false) => (
    <div className={compact ? 'chat-compose' : 'chat-launcher'}>
      <form className={compact ? 'compose-form' : 'launcher-form'} onSubmit={event => { event.preventDefault(); sendMessage(input); }}>
        <input value={input} onChange={event => setInput(event.target.value)} placeholder={compact ? 'Type your message here...' : 'Try about, skills, or projects...'} aria-label="Ask about Gurpreet" />
        <button type="submit" disabled={!input.trim() || typing} aria-label="Send message">{compact ? <Send size={18}/> : <ArrowUpRight size={21}/>}</button>
      </form>
      <div className={compact ? 'compose-topics' : 'launcher-topics'}>
        {topics.map(({ label, key, icon: Icon }) => <button className={compact && activeTopic === getTopicPresentation(key).title ? 'selected' : ''} key={key} onClick={() => sendMessage(key)} disabled={typing}><Icon size={14}/>{label}</button>)}
      </div>
    </div>
  );

  return (
    <main className={dark ? `site dark ${messages.length ? 'chat-mode' : ''} ${keyboardOpen ? 'keyboard-open' : ''}` : `site light ${messages.length ? 'chat-mode' : ''} ${keyboardOpen ? 'keyboard-open' : ''}`}>
      <Grainient className="site-grainient" colors={['#120f17', '#2a0f0a', '#9a3412', '#f97316', '#fed7aa']} lightMode={!dark} speed={0.55} flow={0.7} scale={1.15} grainAmount={0.09} interactive={false} intro />
      <div className="side-word side-left">GURPREET SINGH · WEB DEVELOPER</div>
      <div className="side-word side-right">WEB DEVELOPER · GURPREET SINGH</div>
      <div className="site-frame">
        {messages.length === 0 ? (
          <>
        <div className="corner-loader" aria-hidden="true">
          <div className="loader">
            <div className="loader-inner">
              <div className="blob b1"/>
              <div className="blob b2"/>
              <div className="blob b3"/>
              <div className="blob b4"/>
              <div className="blob b5"/>
            </div>
          </div>
        </div>
            <button className="theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle theme" aria-pressed={!dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}><span className="back" aria-hidden="true"/>
              <span className="front">{dark ? <Moon size={15}/> : <Sun size={15}/>}</span></button>
          </>
        ) : (
          <header className="chat-topbar">
            <div className="chat-topbar-brand">
              <div className="corner-loader" aria-hidden="true">
                <div className="loader">
                  <div className="loader-inner">
                    <div className="blob b1"/>
                    <div className="blob b2"/>
                    <div className="blob b3"/>
                    <div className="blob b4"/>
                    <div className="blob b5"/>
                  </div>
                </div>
              </div>
              <span className="chat-topbar-copy">
                <b>GURPREET AI</b>
                <small>PORTFOLIO ASSISTANT <i/> ONLINE</small>
              </span>
            </div>
            <button className="theme-toggle" onClick={() => setDark(value => !value)} aria-label="Toggle theme" aria-pressed={!dark} title={dark ? "Switch to light mode" : "Switch to dark mode"}><span className="back" aria-hidden="true"/>
              <span className="front">{dark ? <Moon size={15}/> : <Sun size={15}/>}</span></button>
          </header>
        )}

        {messages.length === 0 && (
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
              <HalftoneReveal className="hero-portrait" src="/portfolio-character.avif" alt="Anime character portrait" fit="contain" mode="color" shape="dot" cellSize={5} paperColor={dark ? "#171717" : "#f4f1e9"} />
            </div>
            <div className="hero-cta">
              <button className="hero-button filled" onClick={() => sendMessage('about')}>More About Me</button>
              <button className="hero-button bordered" onClick={() => sendMessage('projects')}>See My Work</button>
            </div>
          </div>
          {renderComposer(false)}
          <div className="landing-hint"><span>☏</span> You can ask me about : about · skills · projects · clients · contact</div>
        </section>
        )}

        {messages.length > 0 && (
          <section className="chat-section">
            <div className="conversation" ref={conversationRef}>
              <div className="welcome-copy">
                <p>Hi there! I'm <strong>Gurpreet Singh</strong>!</p>
                <p>Ask me about my journey, skills, projects or how we can work together.</p>
              </div>
              {messages.map(message => (
                <div className={`chat-line ${message.role}`} key={message.id}>
                  {message.role === 'user' ? (
                    <div className="user-bubble">{message.text}</div>
                  ) : (
                    <>
                      <div className="mini-avatar"><img src="/chat-avatar-agent-v2.webp" alt="Gurpreet AI" loading="eager" decoding="async" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = "/chat-avatar.jpg"; }}/></div>
                      <div className="assistant-answer">
                        <div className="answer-title">{message.title}</div>
                        <p>{message.text}{!message.complete && <span className="typing-caret">▋</span>}</p>
                        {message.complete && message.response.bullets && <ul className="answer-bullets">{message.response.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
                        {message.complete && message.response.kind === 'skills' && <div className="skill-groups">{skills.map(group => <div className="skill-group" key={group.group}><h4>{group.group}</h4><div>{group.items.map(item => <span className="skill-chip" key={item.name}>{item.slug ? <img src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`} alt="" loading="lazy" onError={event => { event.currentTarget.style.display = 'none'; }} /> : <span className="skill-fallback" style={{ backgroundColor: item.color }}>{item.short}</span>}<span>{item.name}</span></span>)}</div></div>)}</div>}
                        {message.complete && message.response.kind === 'projects' && <div className="chat-projects">{projects.map((project, index) => <a href={project.href} target="_blank" rel="noreferrer" className="chat-project" key={project.name}><span className="project-no">0{index + 1}</span><span><b>{project.name}</b><small>{project.tag}</small><em>{project.description}</em></span><ArrowUpRight size={17}/></a>)}</div>}
                        {message.complete && message.response.kind === 'contact' && (
                          <div className="contact-card">
                            <div className="contact-details">
                              <div className="contact-detail-row">
                                <Mail size={17}/>
                                <span><small>EMAIL</small><b>{contactDetails.email}</b></span>
                              </div>
                              <div className="contact-detail-row">
                                <Phone size={17}/>
                                <span><small>PHONE</small><b>{contactDetails.phone}</b></span>
                              </div>
                            </div>
                            <div className="contact-socials" aria-label="Social profiles">
                              <a className="contact-social-button" href="https://github.com/iGurpeetSingh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
                              <span className="contact-social-button" title="Add LinkedIn profile" aria-label="LinkedIn profile not set"><Linkedin size={17}/></span>
                              <span className="contact-social-button" title="Add Instagram profile" aria-label="Instagram profile not set"><Instagram size={17}/></span>
                            </div>
                            <div className="contact-actions">
                              <button type="button" className="contact-action primary" onClick={() => { setContactNotice(''); setContactModalOpen(true); }}>
                                <Mail size={16}/> Send Me a Message
                              </button>
                              <button type="button" className="contact-action secondary" onClick={() => sendMessage('projects')}>
                                View Projects <ArrowUpRight size={15}/>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              ))}
              {typing && <div className="typing-status"><span/><span/><span/> Gurpreet is typing...</div>}
            </div>
            {renderComposer(true)}
          </section>
        )}

        {contactModalOpen && (
          <div className="contact-modal-overlay" onMouseDown={event => { if (event.target === event.currentTarget) setContactModalOpen(false); }}>
            <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
              <div className="contact-modal-glow" aria-hidden="true"/>
              <div className="contact-modal-heading">
                <div>
                  <span className="modal-eyebrow">GURPREET SINGH · CONTACT</span>
                  <h2 id="contact-modal-title">Feel free to drop me a message</h2>
                  <p>Fill in the details, then copy your message draft to send it.</p>
                </div>
                <button type="button" className="modal-close" aria-label="Close contact form" onClick={() => setContactModalOpen(false)}><X size={19}/></button>
              </div>
              <form className="contact-modal-form" onSubmit={async event => {
                event.preventDefault();
                const draft = `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`;
                try {
                  await navigator.clipboard.writeText(draft);
                  setContactNotice('Message draft copied. Paste it into Gmail or your preferred messaging app to send it.');
                } catch {
                  setContactNotice('Your draft is ready. Select and copy the details above, then paste them into Gmail or your preferred messaging app.');
                }
              }}>
                <label>
                  <span>Name</span>
                  <input required name="name" autoComplete="name" placeholder="Your name" value={contactForm.name} onChange={event => setContactForm(prev => ({ ...prev, name: event.target.value }))}/>
                </label>
                <label>
                  <span>Email</span>
                  <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" value={contactForm.email} onChange={event => setContactForm(prev => ({ ...prev, email: event.target.value }))}/>
                </label>
                <label>
                  <span>Message</span>
                  <textarea required name="message" rows="5" placeholder="Tell me about your project..." value={contactForm.message} onChange={event => setContactForm(prev => ({ ...prev, message: event.target.value }))}/>
                </label>
                {contactNotice && <p className="contact-form-notice" role="status">{contactNotice}</p>}
                <div className="contact-modal-footer">
                  <span><i/> YOUR MESSAGE STARTS HERE</span>
                  <button type="submit" className="modal-submit"><Send size={16}/> Send Message</button>
                </div>
              </form>
            </section>
          </div>
        )}
      </div>
      <footer className="site-footer"><span>© {new Date().getFullYear()} GURPREET SINGH</span><span>DESIGNED WITH <b>✦</b> & BUILT FOR THE WEB</span></footer>
    </main>
  );
}

export default App;

import React from 'react';
import {useEffect,useMemo,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUp,Check,CheckCircle2,ChevronDown,Flower2,Heart,Leaf,Menu,RotateCcw,Search,ShieldCheck,Sparkles,TriangleAlert,Users,X} from 'lucide-react';
import {articles,quizQuestions,scenarios,sourceLinks} from './content.js';

const nav=[['home','Home'],['family','Family awareness'],['learn','Health library'],['ask','Ask HERSeason']];
const cats=['All topics','Menopause','Bladder & Bowel','Pelvic Health','Emotional Well-being'];
const marquee=['Women navigating midlife changes','Families learning how to support','Communities growing awareness','Privacy, choice and kindness','Plain-language, evidence-aware learning'];
const quoteWords='She has spent years caring for everyone else. Let’s make room to care for her, too.'.split(' ');
const TOTAL_LEARN=scenarios.length+quizQuestions.length;

const stockPhotos={
 family:{src:'https://images.unsplash.com/photo-1761335750023-12b002bd1e2e?auto=format&fit=crop&fm=jpg&q=85&w=1400',alt:'Two older women talking together on a park bench',credit:'Rabia Khaoula Chadli / Unsplash',url:'https://unsplash.com/photos/two-elderly-women-talking-on-a-park-bench-kiXH4N-l2dY'},
 familyGroup:{src:'https://images.unsplash.com/photo-1758691031213-116dedd71c0f?auto=format&fit=crop&fm=jpg&q=85&w=1400',alt:'Older friends sharing a relaxed moment over tea',credit:'Vitaly Gariev / Unsplash',url:'https://unsplash.com/photos/seniors-sharing-a-photograph-while-having-tea-whvFwZfcfNM'},
 library:{src:'https://images.unsplash.com/photo-1751977103188-22033f5f98cf?auto=format&fit=crop&fm=jpg&q=85&w=1400',alt:'Older women chatting together indoors',credit:'Age Cymru / Unsplash',url:'https://unsplash.com/photos/elderly-women-sit-and-chat-together-indoors-KOwtOUBF-MU'},
 ask:{src:'https://images.unsplash.com/photo-1724093702042-7ad3d60d797a?auto=format&fit=crop&fm=jpg&q=85&w=1200',alt:'An older woman talking on the phone',credit:'Susanna Marsiglia / Unsplash',url:'https://unsplash.com/photos/an-older-woman-talking-on-a-cell-phone-7yBW8FFbK0U'},
 topic:[
  {src:'https://images.unsplash.com/photo-1751977103188-22033f5f98cf?auto=format&fit=crop&fm=jpg&q=80&w=1200',alt:'Older women talking together',credit:'Age Cymru / Unsplash',url:'https://unsplash.com/photos/elderly-women-sit-and-chat-together-indoors-KOwtOUBF-MU'},
  {src:'https://images.unsplash.com/photo-1761335750023-12b002bd1e2e?auto=format&fit=crop&fm=jpg&q=80&w=1200',alt:'Two older women having a conversation outdoors',credit:'Rabia Khaoula Chadli / Unsplash',url:'https://unsplash.com/photos/two-elderly-women-talking-on-a-park-bench-kiXH4N-l2dY'},
  {src:'https://images.unsplash.com/photo-1724093702042-7ad3d60d797a?auto=format&fit=crop&fm=jpg&q=80&w=1200',alt:'An older woman talking on the phone',credit:'Susanna Marsiglia / Unsplash',url:'https://unsplash.com/photos/an-older-woman-talking-on-a-cell-phone-7yBW8FFbK0U'},
  {src:'https://images.unsplash.com/photo-1758691031213-116dedd71c0f?auto=format&fit=crop&fm=jpg&q=80&w=1200',alt:'Older friends sharing tea and conversation',credit:'Vitaly Gariev / Unsplash',url:'https://unsplash.com/photos/seniors-sharing-a-photograph-while-having-tea-whvFwZfcfNM'},
  {src:'https://images.unsplash.com/photo-1751977103188-22033f5f98cf?auto=format&fit=crop&fm=jpg&q=80&w=1200',alt:'Older women sharing a conversation',credit:'Age Cymru / Unsplash',url:'https://unsplash.com/photos/elderly-women-sit-and-chat-together-indoors-KOwtOUBF-MU'}
 ]
};

const emptyProgress={scenarios:[],quiz:false,quizAnswered:[],saved:[]};
function getProgress(){
 try{return {...emptyProgress,...JSON.parse(localStorage.getItem('herseason-progress')||'{}')}}
 catch{return emptyProgress}
}

/* ---------- scroll effects: progress bar, parallax, scrubbed text, reveal-on-scroll ---------- */
function useScrollFx(key){
 useEffect(()=>{
  const root=document.documentElement;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking=false;
  const update=()=>{
   ticking=false;
   const y=window.scrollY,max=root.scrollHeight-window.innerHeight,vh=window.innerHeight;
   root.style.setProperty('--scroll',max>0?(y/max).toFixed(4):'0');
   root.classList.toggle('scrolled',y>24);
   root.classList.toggle('show-top',y>800);
   if(reduce)return;
   document.querySelectorAll('[data-speed]').forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.bottom<-300||r.top>vh+300)return;
    el.style.setProperty('--py',((r.top+r.height/2-vh/2)*parseFloat(el.dataset.speed)).toFixed(1)+'px');
   });
  };
  const scrub=()=>{
   const vh=window.innerHeight;
   document.querySelectorAll('[data-scrub]').forEach(el=>{
    const r=el.getBoundingClientRect();
    const p=reduce?1:Math.min(1,Math.max(0,(vh*.78-r.top)/(r.height*.9)));
    el.style.setProperty('--p',p.toFixed(3));
   });
  };
  const onScroll=()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{update();scrub()})}};
  update();scrub();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  const t=setTimeout(onScroll,350);
  return()=>{clearTimeout(t);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll)};
 },[key]);
}
function useReveal(){
 useEffect(()=>{
  const els=[...document.querySelectorAll('.rv:not(.in)')];
  if(!els.length)return;
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(e=>io.observe(e));
  return()=>io.disconnect();
 });
}
const d=i=>({'--d':`${i*90}ms`});
const glow=e=>{
 const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
 el.style.setProperty('--rx',((.5-y)*5).toFixed(2)+'deg');el.style.setProperty('--ry',((x-.5)*7).toFixed(2)+'deg');
};
const unglow=e=>{e.currentTarget.style.setProperty('--rx','0deg');e.currentTarget.style.setProperty('--ry','0deg')};

export default function App(){
 const [page,setPage]=useState('home'),[role,setRole]=useState('Family & public'),[menu,setMenu]=useState(false),[big,setBig]=useState(false),[progress,setProgress]=useState(getProgress),[query,setQuery]=useState(''),[cat,setCat]=useState(cats[0]),[article,setArticle]=useState(null),[si,setSi]=useState(0),[choice,setChoice]=useState(null),[quiz,setQuiz]=useState(null),[quizIndex,setQuizIndex]=useState(0),[input,setInput]=useState(''),[toast,setToast]=useState(''),[msgs,setMsgs]=useState([{from:'bot',text:'Hello, I’m the HERSeason learning guide. I can point you to general information in this prototype’s small library. What would you like to understand?'}]);
 const [apiStatus,setApiStatus]=useState('checking'),[busy,setBusy]=useState(false),[consent,setConsent]=useState(false);
 const pageKey=page+(article?':'+article.id:'');
 useScrollFx(pageKey);useReveal();
 useEffect(()=>localStorage.setItem('herseason-progress',JSON.stringify(progress)),[progress]);
 useEffect(()=>{document.documentElement.classList.toggle('big',big)},[big]);
 useEffect(()=>{let active=true;fetch('/api/status').then(r=>r.json()).then(x=>{if(active)setApiStatus(x.configured?'ready':'missing')}).catch(()=>{if(active)setApiStatus('offline')});return()=>{active=false}},[]);
 useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(''),2200);return()=>clearTimeout(t)}},[toast]);
 const audience=role==='Women 50+'?'women':'family';
 const shown=useMemo(()=>articles.filter(a=>(a.audience==='both'||a.audience===audience)&&(cat===cats[0]||a.category===cat)&&`${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(query.toLowerCase())),[cat,query,audience]);
 const currentQuiz=quizQuestions[quizIndex];
 const learned=progress.scenarios.length+progress.quizAnswered.length;
 const go=id=>{setPage(id);setMenu(false);setArticle(null);window.scrollTo({top:0,behavior:'smooth'})};
 const choose=i=>{if(choice!==null)return;setChoice(i);if(scenarios[si].answers[i].good&&!progress.scenarios.includes(scenarios[si].id))setProgress(p=>({...p,scenarios:[...p.scenarios,scenarios[si].id]}))};
 const pickQuiz=v=>{if(quiz)return;setQuiz(v);setProgress(p=>p.quizAnswered.includes(quizIndex)?p:{...p,quiz:true,quizAnswered:[...p.quizAnswered,quizIndex]})};
 const save=id=>{setProgress(p=>({...p,saved:p.saved.includes(id)?p.saved.filter(x=>x!==id):[...p.saved,id]}));setToast(progress.saved.includes(id)?'Removed saved topic':'Topic saved for later')};
 const heroMove=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--hx',(((e.clientX-r.left)/r.width-.5)*2).toFixed(3));e.currentTarget.style.setProperty('--hy',(((e.clientY-r.top)/r.height-.5)*2).toFixed(3))};

 async function ask(text=input){
  const q=text.trim();if(!q||busy)return;
  if(apiStatus!=='ready'){setMsgs(m=>[...m,{from:'bot',text:apiStatus==='missing'?'The live guide is not connected yet. Add your API key to the local .env file, restart the app, then try again. No question was sent.':'The guide server is unavailable. Restart the app with npm run dev, then try again. No question was sent.'}]);return}
  if(!consent){setToast('Please confirm the privacy note before sending');return}
  setInput('');setMsgs(m=>[...m,{from:'you',text:q}]);setBusy(true);
  try{
   const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q,role})});
   const data=await r.json();
   if(!r.ok)throw new Error(data.error||'The guide could not answer just now.');
   setMsgs(m=>[...m,{from:'bot',text:data.answer,refs:data.sources||[]}]);
  }catch(error){setMsgs(m=>[...m,{from:'bot',text:error.message||'The guide could not connect. Please try again.'}])}
  finally{setBusy(false)}
 }

 const quizCorrect=quiz&&quiz===currentQuiz.answer;
 const sc=scenarios[si];

 return <div className="app">
  <div className="progress-bar" aria-hidden="true"/>
  <header className="header">
   <button className="brand" onClick={()=>go('home')}><span className="logo"><Leaf/></span><span>HER<span className="sage">Season</span><small>CARE GROWS WHEN WE UNDERSTAND</small></span></button>
   <nav className={menu?'nav open':'nav'}>{nav.map(([id,label])=><button className={page===id?'on':''} key={id} onClick={()=>go(id)}>{label}</button>)}</nav>
   <div className="head-right">
    <label className="role"><Users size={16}/><select value={role} onChange={e=>setRole(e.target.value)} aria-label="Browsing as"><option>Family & public</option><option>Women 50+</option><option>Caregiver</option></select><ChevronDown size={13}/></label>
    <button className="font" onClick={()=>setBig(!big)} aria-pressed={big} aria-label="Larger text">A<span>+</span></button>
    <button className="hamb" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button>
   </div>
  </header>

  <main key={pageKey} className="page">
  {page==='home'&&<>
   <section className="hero" onMouseMove={heroMove}>
    <i className="blob b1" data-speed="-.1"/><i className="blob b2" data-speed=".08"/><i className="blob b3" data-speed="-.05"/>
    <div className="hero-text">
     <span className="eyebrow hero-in" style={{'--d':'0s'}}><i/>A gentler space for midlife health</span>
     <h1><span className="hl"><span style={{'--d':'.1s'}}>Care grows when</span></span><span className="hl"><span style={{'--d':'.25s'}}><em>we understand.</em></span></span></h1>
     <p className="hero-in" style={{'--d':'.45s'}}>A warm place for women and the people who love them to learn about midlife body changes, find words for hard conversations, and discover caring next steps.</p>
     <div className="actions hero-in" style={{'--d':'.6s'}}><button className="primary" onClick={()=>go(role==='Women 50+'?'learn':'family')}>Explore HERSeason <ArrowRight/></button><button className="quiet" onClick={()=>go('learn')}>Visit the health library</button></div>
     <div className="trust hero-in" style={{'--d':'.75s'}}><ShieldCheck/>Respectful, evidence-aware learning. Your experience matters.</div>
    </div>
    <div className="hero-visual">
     <span className="orbit"/>
     <div className="hero-photo" data-speed="-.04"><img src="https://images.unsplash.com/photo-1751977103188-22033f5f98cf?auto=format&fit=crop&fm=jpg&q=85&w=1600" alt="Older women sharing a thoughtful conversation in a community setting" fetchPriority="high"/><a className="photo-credit" href="https://unsplash.com/photos/elderly-women-sit-and-chat-together-indoors-KOwtOUBF-MU" target="_blank" rel="noreferrer">Photo: Age Cymru / Unsplash</a></div>
     <div className="chip c1"><Heart/><span><b>Listening without judgement</b><small>Care begins with a conversation.</small></span></div>
     <div className="chip c2"><Flower2/><span><b>{learned}</b><small>moments learned</small></span></div>
    </div>
    <a className="scroll-cue" href="#start" onClick={e=>{e.preventDefault();document.getElementById('start')?.scrollIntoView({behavior:'smooth'})}} aria-label="Scroll to explore"><span/></a>
   </section>

   <div className="marquee" aria-label="A learning space for women navigating midlife, families and communities"><div className="track">{[0,1].map(k=><div className="set" key={k} aria-hidden={k===1}>{marquee.map(t=><span key={t}><Flower2/>{t}</span>)}</div>)}</div></div>

   <section className="section intro" id="start">
    <div className="center rv"><span className="eyebrow">Start where you are</span><h2>Understanding is a kind<br/>first step.</h2><p>You might be here for yourself, your mum, a loved one, or simply to learn. Find a path that feels right for you.</p></div>
    <div className="cards">{[['01','Learn to support her','Explore real-life family moments and practise responding with empathy and respect.','Visit Family Awareness','family',<Users/>],['02','Understand body changes','Browse plain-language learning on menopause, bladder and bowel health, and wellbeing.','Open the health library','learn',<Leaf/>],['03','Ask a learning guide','Try a demo assistant that points back to information in our small learning library.','Ask HERSeason','ask',<Sparkles/>]].map(([n,title,desc,action,id,icon],i)=>
     <article className={'path rv p'+i} style={d(i+1)} key={id} onMouseMove={glow} onMouseLeave={unglow}><div className="path-top"><span>{icon}</span><small>{n}</small></div><h3>{title}</h3><p>{desc}</p><button className="link" onClick={()=>go(id)}>{action} <ArrowRight/></button></article>)}</div>
   </section>

   <section className="quote" data-scrub style={{'--n':quoteWords.length}}>
    <Flower2 className="petal pt1" data-speed="-.18"/><Flower2 className="petal pt2" data-speed=".14"/><Flower2 className="petal pt3" data-speed="-.1"/>
    <b className="qmark" aria-hidden="true">“</b>
    <blockquote>{quoteWords.map((w,i)=><span key={i} className={i>=quoteWords.length-8?'em':''} style={{'--i':i}}>{w} </span>)}</blockquote>
    <small className="rv">HERSEASON · UNDERSTANDING HER. SUPPORTING HER. CARING FOR HER.</small>
   </section>

   <section className="section continue">
    <div className="continue-card rv">
     <div className="continue-text"><span className="eyebrow">Your learning, at your pace</span><h2>Pick up wherever you left off.</h2><p>You’ve completed <b>{progress.scenarios.length}</b> family scenarios, answered <b>{progress.quizAnswered.length}</b> quiz questions and saved <b>{progress.saved.length}</b> topics. Progress stays in this browser.</p><button className="primary" onClick={()=>go('family')}>Continue exploring <ArrowRight/></button></div>
     <div className="rings"><Ring value={progress.scenarios.length} max={scenarios.length} label="scenarios"/><Ring value={progress.quizAnswered.length} max={quizQuestions.length} label="quiz"/><Ring value={progress.saved.length} max={articles.length} label="saved" tone="clay"/></div>
    </div>
   </section>
  </>}

  {page==='family'&&<>
   <Intro kicker="Family Awareness Hub" title={<>Understand her.<br/><em>Show up with care.</em></>} text="Small moments of understanding can make a big difference. Explore what women may experience, practise a supportive response, and learn how to be there without taking over." photo={stockPhotos.family}/>
   <section className="section family-intro">
    <div>
     <span className="eyebrow rv">A note for families</span>
     <h2 className="rv" style={d(1)}>Listen first.<br/><em>Support follows.</em></h2>
     <p className="rv" style={d(2)}>Menopause and bladder or bowel changes can be difficult to discuss. There is no one right response for every person. Privacy, choice and kindness are a good place to begin.</p>
     <ol className="steps" data-scrub><span className="steps-line" aria-hidden="true"/>
      {[['Make space.','Find a private moment and listen without rushing.'],['Ask, don’t assume.','“Would you like to talk about it?” leaves room for choice.'],['Offer, don’t take over.','Ask before helping find information or care.']].map(([b,t],i)=><li className="rv" style={d(i+2)} key={b}><b>{b}</b> {t}</li>)}
     </ol>
    </div>
    <figure className="family-photo rv" style={d(2)}><div data-speed="-.05"><img src={stockPhotos.familyGroup.src} alt={stockPhotos.familyGroup.alt}/></div><figcaption>Photo: {stockPhotos.familyGroup.credit}</figcaption></figure>
   </section>

   <section className="scenario-section">
    <div className="center rv"><span className="eyebrow">Try a family moment</span><h2>What would you say?</h2><p>Choose a response and see why it might help. You can try any scenario again.</p></div>
    <div className="scenario rv" style={d(1)}>
     <div className="scenario-head"><span>SCENARIO {String(si+1).padStart(2,'0')} <em>/ {scenarios.length}</em></span><div className="dots">{scenarios.map((s,i)=><i key={s.id} className={(i===si?'cur ':'')+(progress.scenarios.includes(s.id)?'done':'')}/>)}</div><b><Check/> {progress.scenarios.length} learned</b></div>
     <div className="scenario-body">
      <div className="scenario-pic"><img src={stockPhotos.family.src} alt={stockPhotos.family.alt}/><a href={stockPhotos.family.url} target="_blank" rel="noreferrer">Photo: {stockPhotos.family.credit}</a></div>
      <div className="scenario-copy" key={si}>
       <small>A MOMENT AT HOME</small><h3>{sc.title}</h3><p>{sc.context}</p><b>{sc.question}</b>
       <div className="answers">{sc.answers.map((a,i)=><button disabled={choice!==null} className={choice===i?(a.good?'good':'bad'):''} key={a.label} onClick={()=>choose(i)}><i>{choice===i?(a.good?<Check/>:'•'):String.fromCharCode(65+i)}</i>{a.label}</button>)}</div>
       {choice!==null&&<div className={'feedback '+(sc.answers[choice].good?'ok':'no')} role="status"><CheckCircle2/><p><b>{sc.answers[choice].good?'A thoughtful response':'Pause and try another angle'}</b>{sc.answers[choice].note}</p></div>}
       <button className="primary next" onClick={()=>{setSi((si+1)%scenarios.length);setChoice(null)}}>{choice===null?'Skip for now':'Next scenario'} <ArrowRight/></button>
      </div>
     </div>
    </div>
   </section>

   <section className="section quiz-area">
    <div className="quiz-intro rv"><span className="eyebrow">A quick check-in</span><h2>Myth, <em>or fact?</em></h2><p>Explore {quizQuestions.length} short questions about midlife health, support and privacy. Choose an answer to reveal a learning note.</p></div>
    <div className="quiz-wrap">
     <div className={'quiz-card rv'+(quiz?(quizCorrect?' is-ok':' is-no'):'')} style={d(1)}>
      <div className="quiz-top"><span className="quiz-flower"><Flower2/></span><small>QUESTION {String(quizIndex+1).padStart(2,'0')} / {quizQuestions.length}</small><div className="dots">{quizQuestions.map((q,i)=><i key={i} className={(i===quizIndex?'cur ':'')+(progress.quizAnswered.includes(i)?'done':'')}/>)}</div></div>
      <div key={quizIndex} className="quiz-body">
       <h3>“{currentQuiz.statement}”</h3>
       <div className="pills">{['myth','fact'].map(v=><button key={v} disabled={!!quiz&&quiz!==v&&currentQuiz.answer!==v} aria-pressed={quiz===v} className={'pill'+(quiz===v?' picked':'')+(quiz&&currentQuiz.answer===v?' right':'')} onClick={()=>pickQuiz(v)}>{quiz&&currentQuiz.answer===v&&<Check size={16}/>}{v==='myth'?'Myth':'Fact'}</button>)}</div>
       {quiz&&<div className="quiz-note" role="status"><p><b>{quizCorrect?'That’s right.':'Not quite.'}</b> {currentQuiz.explanation}</p></div>}
       {quiz&&<div className="quiz-foot">
        {currentQuiz.url?<a className="source-pill" href={currentQuiz.url} target="_blank" rel="noreferrer">Source: {currentQuiz.source} <span aria-hidden="true">↗</span></a>:<span className="source-pill plain">Source: {currentQuiz.source}</span>}
        <button className="next-pill" onClick={()=>{setQuizIndex((quizIndex+1)%quizQuestions.length);setQuiz(null)}}>Next question <ArrowRight size={18}/></button>
       </div>}
      </div>
     </div>
     <div className="score rv" style={d(2)}>
      <Ring value={learned} max={TOTAL_LEARN} size={150} label="learned"/>
      <h3>Every kinder response counts.</h3>
      <p>Try a scenario and quiz to build your awareness progress on this device.</p>
      {learned>0&&<button className="reset" onClick={()=>{setProgress(emptyProgress);setToast('Progress reset on this device')}}><RotateCcw size={14}/> Reset progress</button>}
     </div>
    </div>
   </section>
  </>}

  {page==='learn'&&<>
   <Intro kicker={role==='Women 50+'?'A learning space for women 50+':'A learning space for family & caregivers'} title={role==='Women 50+'?<>Understand your body.<br/><em>In your own time.</em></>:<>Learn how to support her.<br/><em>With care and respect.</em></>} text={role==='Women 50+'?'Explore common midlife changes, prepare for a health appointment and choose what support feels right for you.':'Learn how to listen, protect her privacy, offer practical help and support her choices around care.'} photo={stockPhotos.library}/>
   {article?<Article item={article} back={()=>setArticle(null)} saved={progress.saved.includes(article.id)} save={()=>save(article.id)}/>:<>
    <section className="section library">
     <div className="lib-bar">
      <label className="search"><Search/><input aria-label="Search health topics" placeholder="Search topics, like hot flushes…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X/></button>}</label>
      <div className="filters">{cats.map(c=><button className={cat===c?'active':''} key={c} onClick={()=>setCat(c)}>{c}</button>)}</div>
     </div>
     <p className="lib-note"><ShieldCheck/>Showing learning for {role==='Women 50+'?'women 50+':'families and caregivers'}, alongside shared health information. Sources are provided; articles do not replace professional assessment.</p>
     <div className="article-grid">{shown.map((a,i)=>{const ph=stockPhotos.topic[i%stockPhotos.topic.length];return <article className="article-card rv" style={d(i%3)} key={a.id}><div className="article-art"><img src={ph.src} alt={ph.alt} loading="lazy"/><a className="stock-credit" href={ph.url} target="_blank" rel="noreferrer">Photo: {ph.credit}</a><button className={progress.saved.includes(a.id)?'saved':''} onClick={()=>save(a.id)} aria-label="Save topic"><Heart fill={progress.saved.includes(a.id)?'currentColor':'none'}/></button></div><div className="article-content"><small>{a.category} · {a.read}</small><h3>{a.title}</h3><p>{a.summary}</p><button className="link" onClick={()=>setArticle(a)}>Read this topic <ArrowRight/></button></div></article>})}{shown.length===0&&<div className="empty"><Search/><h3>No topics found</h3><p>Try a different search or category.</p></div>}</div>
    </section>
    <section className="claim-wrap"><div className="claim rv"><ShieldCheck/><div><span className="eyebrow">Pause before a promise</span><h2>Be curious about health claims.</h2><p>Claims that promise guaranteed results deserve careful questions. Ask what evidence supports a treatment, who is qualified, and what the risks and alternatives are.</p></div><a className="pill-link" href="https://www.nhs.uk/conditions/urinary-incontinence/" target="_blank" rel="noreferrer">Read trusted information ↗</a></div></section>
   </>}
  </>}

  {page==='ask'&&<>
   <Intro kicker="Ask HERSeason" title={<>A learning guide,<br/><em>here to help you explore.</em></>} text="A warm, source-grounded guide for questions about midlife health and how to support someone you love. It uses the role you select to shape its guidance, but it does not diagnose or replace a clinician." photo={stockPhotos.ask}/>
   <section className="section assistant">
    <aside className="rv"><span className="guide-icon"><Sparkles/></span><span className="eyebrow">A guide designed around women 50+</span><h2>Clear information. Care with dignity.</h2><p>HERSeason retrieves relevant information from its small health library, then uses AI to explain it in plain, respectful language. The guide can tailor its tone for women, family members or caregivers.</p><div className="promise"><ShieldCheck/>Answers are grounded in the selected library sources, include links, and say when the library cannot support an answer.</div><small>PUBLIC HEALTH REFERENCES IN THIS PROTOTYPE</small>{sourceLinks.slice(0,3).map(s=><a key={s.name} href={s.url} target="_blank" rel="noreferrer">{s.name} ↗</a>)}</aside>
    <div className="chat rv" style={d(1)}>
     <div className="chat-head"><span><Sparkles/></span><div><b>HERSeason learning guide</b><small>● {apiStatus==='ready'?'API key configured · access checked when you ask':apiStatus==='checking'?'Checking connection':apiStatus==='missing'?'API key needed':'Guide server unavailable'}</small></div></div>
     <div className={'api-status '+(apiStatus==='ready'?'ready':'offline')}>{apiStatus==='ready'?'API key detected · the first request checks account access and available credits':apiStatus==='missing'?'To connect: add GEMINI_API_KEY to .env, then restart npm run dev.':apiStatus==='checking'?'Checking the local guide server…':'Start the app with npm run dev to connect the guide.'}</div>
     <div className="messages" aria-live="polite">{msgs.map((m,i)=><div className={'message '+m.from} key={i}><span>{m.from==='bot'?<Leaf/>:'Y'}</span><div>{m.text}{m.refs?.length>0&&<nav><small>REFERENCES</small>{m.refs.map((source,j)=>source.url?<a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>:<span key={j}>{source.title}</span>)}</nav>}</div></div>)}{busy&&<div className="message bot"><span><Leaf/></span><div className="typing">Looking through the HERSeason library and preparing a clear answer<i>.</i><i>.</i><i>.</i></div></div>}</div>
     {msgs.length===1&&<div className="suggestions">{['How can I support my mum if she feels embarrassed?','Can menopause affect bladder symptoms?','When should bowel changes be checked?'].map(s=><button key={s} onClick={()=>setInput(s)}>{s}</button>)}</div>}
     <div className="chat-consent"><label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>I understand that my question is sent to the AI service to generate an educational response. I will not include names or identifying details.</label></div>
     <form onSubmit={e=>{e.preventDefault();ask()}}><input maxLength={700} value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask a general learning question…" aria-label="Ask HERSeason a question"/><button disabled={!input.trim()||busy||apiStatus!=='ready'||!consent} aria-label="Send question"><ArrowRight/></button></form>
     <small className="chat-note">General education only. No diagnosis or treatment advice. Your chat is not saved by HERSeason.</small>
    </div>
   </section>
  </>}
  </main>

  <CareNotice key={'care-'+pageKey}/>

  <footer>
   <div className="foot-top"><button className="brand" onClick={()=>go('home')}><span className="logo"><Leaf/></span><span>HER<span className="sage">Season</span><small>CARE GROWS WHEN WE UNDERSTAND</small></span></button><p>A kinder, clearer conversation about women's midlife health.</p><div>{nav.slice(1).map(([id,label])=><button key={id} onClick={()=>go(id)}>{label}</button>)}</div></div>
   <small>© 2026 HERSeason · Hackathon prototype <span>General education only · Not a diagnosis or substitute for care</span></small>
  </footer>
  <button className="to-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}><ArrowUp/></button>
  {toast&&<div className="toast" role="status">✓ &nbsp;{toast}</div>}
 </div>
}

function Ring({value,max,size=108,label,tone}){
 const s=size,r=s/2-9,c=2*Math.PI*r,pct=max?Math.min(1,value/max):0;
 return <div className={'ring'+(tone?' '+tone:'')} style={{width:s,height:s}}><svg viewBox={`0 0 ${s} ${s}`} aria-hidden="true"><circle className="ring-bg" cx={s/2} cy={s/2} r={r}/><circle className="ring-fg" cx={s/2} cy={s/2} r={r} strokeDasharray={c} strokeDashoffset={c*(1-pct)} transform={`rotate(-90 ${s/2} ${s/2})`}/></svg><div><b>{value}</b><small>{label}</small></div></div>;
}
function Intro({kicker,title,text,photo}){
 return <section className="page-intro"><i className="blob b1" data-speed="-.12"/><i className="blob b2" data-speed=".1"/>
  <div className="intro-text"><span className="eyebrow hero-in" style={{'--d':'0s'}}>{kicker}</span><h1 className="hero-in" style={{'--d':'.12s'}}>{title}</h1><p className="hero-in" style={{'--d':'.3s'}}>{text}</p></div>
  <div className="intro-photo hero-in" style={{'--d':'.25s'}}><div className="ip-inner" data-speed="-.05"><img src={photo.src} alt={photo.alt}/></div><a href={photo.url} target="_blank" rel="noreferrer">Photo: {photo.credit}</a></div>
 </section>;
}
function Article({item,back,saved,save}){
 const idx=articles.findIndex(a=>a.id===item.id),ph=stockPhotos.topic[idx%stockPhotos.topic.length];
 return <section className="section article-detail"><button className="back" onClick={back}><ArrowLeft/> Back to the health library</button><div className="article-inner"><div className="article-meta"><span className="eyebrow">{item.category} · {item.read}</span><button className={saved?'on':''} onClick={save}><Heart fill={saved?'currentColor':'none'}/>{saved?'Saved':'Save topic'}</button></div><h1>{item.title}</h1><p className="lead">{item.summary}</p><div className="article-hero"><img src={ph.src} alt={ph.alt} loading="lazy"/><a href={ph.url} target="_blank" rel="noreferrer">Photo: {ph.credit}</a></div><p>{item.body}</p><div className="takeaway rv"><Sparkles/><p><b>A kind reminder</b>{item.takeaway}</p></div><a className="source" href={item.url} target="_blank" rel="noreferrer">{item.source} ↗</a><small>Prototype learning content. Have it reviewed by a qualified health professional before public release.</small></div></section>;
}
/* Shown once, on every page, directly above the footer. */
function CareNotice(){
 return <aside className="care" aria-labelledby="care-title">
  <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 44C240 94 480 0 720 36s480 38 720 4V80H0Z" fill="currentColor"/></svg>
  <div className="care-in rv">
   <div className="care-icon"><ShieldCheck/></div>
   <div className="care-body">
    <span className="eyebrow">Please remember</span>
    <h2 id="care-title">Your health deserves qualified care.</h2>
    <p>This website provides general education, not diagnosis or treatment. Discuss new, persistent or worrying symptoms with a qualified healthcare professional.</p>
    <div className="urgent"><TriangleAlert/><p><b>Needs emergency medical care:</b> sudden loss of bladder or bowel control with back pain, leg weakness or numbness around the groin or bottom.</p></div>
    <a className="pill-link" href="https://www.nhs.uk/conditions/sciatica/" target="_blank" rel="noreferrer">NHS urgent warning signs ↗</a>
   </div>
  </div>
 </aside>;
}

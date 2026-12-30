"use client";
import { useRef, useState } from "react";
import type { PostData } from "@/lib/content";
import s from "./recap.module.css";
import Link from "next/link";

type Shot = [number,string,string?];
const galleries: Record<string,Shot[]> = {
 collapse: [
 [687,"A crowd lines the blue-lit dance floor beneath the mirror ball at Collapse."],
 [702,"Ableton Meetup at Collapse, Tuesday, December 29 at 9 pm. Electronic music by local Ableton producers. Contact us to play a short set. The pink flyer shows a woman labeled “me” weighing “grateful to be here” against “what the actual fork.”"],
 [669,"A clipboard holds the December 29 artist signup sheet. Thirteen handwritten entries run down the left side beside empty checkboxes. Personal names are redacted."],
 [683,"At the decks, a performer in white works the controls beside a tall speaker.","9:14 pm"],[689,"From the listening station, a lamp lights the foreground as people move past the speakers.","10:19 pm"],[692,"Across the room, people gather between the speakers and the brightly lit listening station.","10:55 pm"],[697,"Behind the table, people bend over the controls beneath the mirror ball.","11:34 pm"],[699,"Under the mirror ball, a group gathers at the equipment beyond a table lamp.","11:46 pm"],
 [670,"Before the music, under the mirror ball"],[675,"Blue light on the empty floor"],[672,"A handwritten sign reads “Live 13 Listening Station” beside a lamp and controller."],[673,"Trying the controller from the couch"],[678,"Leaning over the listening station"],[680,"Four people talking on the blue-lit dance floor"],[682,"A set under blue lights"],[684,"Headphones and a laptop under a desk lamp"],[686,"At the microphone with a laptop"],[688,"Looking out from the performance table"],[690,"Hood up over a laptop and controller"],[691,"A performer leaning into the microphone"],[693,"Gathered by the couch"],[694,"A guitar leans against the table between two speakers."],[695,"Two people at the performance table seen past a glowing screen"],[698,"Two people at the controls late in the night"]]
};
export default function Recap({post,html}:{post:PostData,html:string}) {
 const items = galleries[post.gallery!];
 const [i,set] = useState(0);
 const modal = useRef<HTMLDialogElement>(null);
 const touch = useRef<number | null>(null);
 const opener = useRef<HTMLAnchorElement>(null);
 const root = `/${post.gallery}/`;
 const [id,caption,time] = items[i];
 const move = (n:number) => set(current => (current+n+items.length)%items.length);
 const label = `${time ? `Video at ${time}` : "Photo"} ${i+1} of ${items.length}. ${caption}`;
 function tile([num,alt,clock]:Shot,k:number){
  return <a key={num} href={root+num+(clock?".mp4":".jpg")} aria-haspopup="dialog"
   aria-label={`${clock ? `Open video, ${clock}` : "Enlarge image"}. ${alt}`}
   onClick={e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();opener.current=e.currentTarget;set(k);modal.current?.showModal();
   }}>
   <img src={root+num+(k?"-s":"")+".jpg"} alt={alt} loading={k<3?"eager":"lazy"}/>
   {clock && <span aria-hidden="true">▶ {clock}</span>}
  </a>
 }
 return <article className={`container ${s.story}`}>
 <header><Link href="/blog">← Blog</Link><span><time dateTime={post.date}>{post.date}</time> // {post.author}</span></header>
 <h1>{post.title}</h1>
 <div className={s.cover}>{tile(items[0],0)}</div>
 <div className={s.lead}><div className="post-content" dangerouslySetInnerHTML={{__html:html}}/>
 <figure aria-label="Flyer and artist signup sheet"><div>{tile(items[1],1)}{tile(items[2],2)}</div></figure></div>
 <h2>Clips from the night</h2>
 <div className={s.clips}>{items.map((v,k)=>v[2]?tile(v,k):null)}</div>
 <h2>Inside Collapse</h2>
 <div className={s.photos}>{items.map((v,k)=>k>2&&!v[2]?tile(v,k):null)}</div>
 <footer><Link href="/contact">Join PAUG →</Link><small>Recap based on James Dishman’s notes, with AI assistance.</small></footer>
 <dialog ref={modal} aria-label="Meetup gallery" aria-describedby="current-shot"
   onClose={()=>{modal.current?.querySelector("video")?.pause();set(0);opener.current?.focus({preventScroll:true})}}
   onKeyDown={e=>{
    if(e.target instanceof HTMLVideoElement || e.altKey || e.ctrlKey || e.metaKey)return;
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}
   }} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
  <div className={s.sr} id="current-shot" role="status" aria-atomic="true">{label}</div>
  <nav aria-label="Gallery controls">
   <button aria-label="Previous item" onClick={()=>move(-1)}>← Prev</button>
   <span aria-hidden="true">{i+1} / {items.length}</span>
   <button aria-label="Next item" onClick={()=>move(1)}>Next →</button>
   <a href={root+id+(time?".mp4":".jpg")} target="_blank" rel="noopener" aria-label="Open file in a new tab">Open ↗</a>
   <button aria-label="Close gallery" onClick={()=>modal.current?.close()}>Close ×</button>
  </nav>
  {time ? <video key={id} src={root+id+".mp4"} controls playsInline preload="metadata" poster={root+id+".jpg"} aria-label={`Video at ${time}. ${caption}`}>
    <track kind="captions" src={root+id+".vtt"} srcLang="en" label="English" />
  </video> : <img src={root+id+".jpg"} alt={caption}
    onTouchStart={e=>touch.current=e.touches.length===1?e.touches[0].clientX:null}
    onTouchEnd={e=>{if(touch.current===null||e.touches.length)return;const dx=touch.current-e.changedTouches[0].clientX;if(Math.abs(dx)>55)move(Math.sign(dx));touch.current=null}}/>}
 </dialog></article>
}

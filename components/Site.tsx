"use client";
import {createContext,useContext,useMemo,useEffect,useRef,useState,type ReactNode} from "react";
import {getSupabaseClient} from "@/lib/supabaseClient";
import {useAcademy} from "@/components/academy/AcademyProvider";
import {mount} from "./board";

export const defaultBooking="https://bookmehtt.com/#/b/evsdrivingacademyltd";
type Settings={about_heading?:string|null;about_body?:string|null;booking:string;photo:string;items:{title:string;body:string;video:string;label?:string;hidden?:boolean;summary?:boolean;seconds?:number}[]};
const initial:Settings={booking:defaultBooking,photo:"",items:[
  {title:"Book your next lesson online",body:"Use Bookings to check lesson times on BookMe.",video:""},
  {title:"Before your first lesson",body:"Check your booking confirmation for your lesson time and meeting point.",video:""}
]};
const Context=createContext({original:[] as string[],data:initial,issue:"",ready:false,save:async(data:Partial<Settings>,file?:File)=>{}});
export const useSite=()=>useContext(Context).data;
export function Site({children,original}:{children:ReactNode;original:string[]}){
  const [data,set]=useState(initial);
  const [issue,setIssue]=useState("");
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    const db=getSupabaseClient();
    if(!db){setIssue("Supabase is not configured.");return;}
    db.from("academy_public_site").select("*").eq("id",1).single().then(({data,error})=>{
      if(!error && data){set(data as Settings);setReady(true)}
      else setIssue(error?.code==="PGRST205" ? "Carousel setup required. Ask the Supabase project administrator to run 20261229_academy_public_site.sql in the SQL Editor, then reload this page." : "Could not load carousel settings. Check the connection and reload.")
    });
  },[]);
  async function save(next:Partial<Settings>,file?:File){
    const db=getSupabaseClient();
    if(!db||!ready)throw Error("Settings unavailable");
    if(file){
      const bucket=db.storage.from("academy-hero");
      const path=crypto.randomUUID();
      const {error}=await bucket.upload(path,file,{contentType:file.type});
      if(error)throw error;
      next.photo=bucket.getPublicUrl(path).data.publicUrl;
    }
    const {data:updated,error}=await db.from("academy_public_site").update(next).eq("id",1).select("*").single();
    if(error)throw error;
    set(updated as Settings);
  }
  return <Context.Provider value={{original,data,ready,save,issue}}>{children}</Context.Provider>
}
export function Board(){return <CarouselSurface editor={false}/>}

export function CarouselEditor(){return <CarouselSurface editor/>}

export function BackgroundEditor(){return <CarouselSurface editor background/>}

export function AboutEditor(){return <CarouselSurface editor about/>}

function CarouselSurface({editor,background=false,about=false}:{editor:boolean;background?:boolean;about?:boolean}){
  const {currentUser}=useAcademy();
  const {data,ready,save,issue}=useContext(Context);
  const [verifiedId,setVerifiedId]=useState<string|null>(null);
  const [failed,setFailed]=useState(false);
  const [saved,setSaved]=useState(false);
  const id=currentUser?.id;
  const eligible=currentUser?.role==="admin" || currentUser?.role==="owner";
  useEffect(()=>{
    setVerifiedId(null);
    setFailed(false);
    const db=getSupabaseClient();
    if(!ready || !db || !id || !eligible)return;
    let active=true;
    db.rpc("is_admin").then(({data,error})=>{
      if(!active)return;
      if(!error && data===true)setVerifiedId(id);
      else setFailed(true);
    });
    return ()=>{active=false};
  },[ready,id,eligible]);
  const admin=ready && eligible && !!id && verifiedId===id;
  const ref=useRef<HTMLDivElement>(null);
  const persist=useRef(save);
  persist.current=save;
  useEffect(()=>{
    if(background || !ref.current || (editor && !admin))return;
    return mount(ref.current,data,admin,async(next:Settings,file?:File)=>{
      await persist.current(next,file);
      if(editor)setSaved(true);
    },editor);
  },[data,admin,editor,background]);
  if(!editor)return <div ref={ref} style={{position:"absolute",inset:0,zIndex:24,pointerEvents:"none"}}/>;
  if(!eligible)return null;
  return <section style={{background:"#0b1c30",color:"#eff6ff",padding:"1rem",borderRadius:16}}>
    <h2>{about ? "About section" : background ? "Landing page background" : "Homepage carousel"}</h2>
    {!admin ? <p role="status">{issue || (failed ? "Unable to verify editor access. Sign in again." : "Checking editor access…")}</p> : about ? <AboutForm key={id}/> : background ? <PhotoForm key={id}/> :
      <>
        {saved && <p role="status">Changes saved. <a href="/" style={{textDecoration:"underline"}}>View homepage</a></p>}
        <div ref={ref} onInput={()=>setSaved(false)} onClick={()=>setSaved(false)}/>
      </>}
  </section>
}

function PhotoForm(){
  const {data,save}=useContext(Context);
  const [file,setFile]=useState<File>();
  const [preview,setPreview]=useState("");
  const [restore,setRestore]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const input=useRef<HTMLInputElement>(null);
  const original="/images/landing-page/full_image.png";
  const src=preview || (restore ? original : data.photo || original);

  useEffect(()=>{
    if(preview)return ()=>URL.revokeObjectURL(preview);
  },[preview]);

  function reset(){
    setFile(undefined);
    setPreview("");
    setRestore(false);
    setMessage("");
    if(input.current)input.current.value="";
  }

  async function choose(image?:File){
    if(!image)return;
    reset();
    if(!["image/jpeg","image/png","image/webp"].includes(image.type)||image.size>5242880){
      setMessage("Choose a JPEG, PNG or WebP up to 5 MB.");
      return;
    }
    setBusy(true);
    const url=URL.createObjectURL(image);
    try{
      const img=new Image();
      img.src=url;
      await img.decode();
      setFile(image);
      setPreview(url);
      setMessage(img.naturalWidth+" × "+img.naturalHeight+" px selected. Review both crops before saving.");
    }catch{
      URL.revokeObjectURL(url);
      reset();
      setMessage("This photo could not be opened. Choose another image.");
    }finally{setBusy(false)}
  }

  async function publish(){
    if(busy || (!file && !restore))return;
    setBusy(true);
    setMessage("Saving photo…");
    try{
      await save({photo:""},file);
      reset();
      setMessage("Background saved.");
    }catch{
      setMessage("Could not save the photo. Your existing background is unchanged. Try again.");
    }finally{setBusy(false)}
  }

  return <div style={{display:"grid",gap:16}}>
    <p>Use a landscape photo around 2560 × 1440 px. Keep faces and the car near the centre so they stay visible on phones. The original photo stays in place until you save a replacement.</p>
    <div style={{display:"flex",alignItems:"start",gap:16,flexWrap:"wrap"}}>
      {["Desktop","Phone"].map((label,i)=>
        <figure key={label} style={{margin:0,width:i?"min(100%, 145px)":"min(100%, 460px)"}}>
          <figcaption>{label} preview</figcaption>
          <img src={src} alt="" style={{width:"100%",aspectRatio:i?"9/16":"16/9",objectFit:"cover",objectPosition:"56% center",borderRadius:12}}/>
        </figure>)}
    </div>
    <label>Choose photo · JPEG, PNG or WebP · 5 MB maximum
      <input type="file" ref={input} disabled={busy} accept="image/jpeg,image/png,image/webp"
        style={{display:"block",maxWidth:"100%",marginTop:8}} onChange={e=>void choose(e.target.files?.[0])}/>
    </label>
    <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
      <button type="button" disabled={busy||(!file&&!restore)} onClick={publish}
        style={{background:"#f6c15b",color:"#0b1c30",borderRadius:24,padding:"10px 18px",opacity:busy||(!file&&!restore)?.55:1}}>Save background</button>
      {data.photo && <button type="button" disabled={busy} onClick={()=>{reset();setRestore(true);setMessage("Original photo selected. Save to restore it.")}}>Restore original photo</button>}
      {(file||restore) && <button type="button" disabled={busy} onClick={reset}>Cancel</button>}
      <a href="/" style={{alignSelf:"center",textDecoration:"underline"}}>View homepage</a>
    </div>
    <p role="status">{message || (data.photo?"Using your saved photo.":"Using the original academy photo.")}</p>
  </div>
}

const originalHeading = "About EVs Driving Academy";

export function useAbout() {
  const {data, original} = useContext(Context);
  const paragraphs = useMemo(() => data.about_body?.trim()
    ? data.about_body.trim().split(/\n\s*\n/).map(text => text.trim())
    : original, [data.about_body, original]);
  return {heading: data.about_heading?.trim() || originalHeading, paragraphs};
}

function AboutForm() {
  const {data, original, save} = useContext(Context);
  const {heading, paragraphs} = useAbout();
  const body = paragraphs.join("\n\n");
  const [title, setTitle] = useState(heading);
  const [text, setText] = useState(body);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const originalBody = original.join("\n\n");
  const changed = title.trim() !== heading || text.trim() !== body;
  const field = {width:"100%", padding:12, borderRadius:8, color:"#eff6ff", background:"#152c43", border:"1px solid #51657a", display:"block", marginTop:6};
  if (data.about_heading === undefined || data.about_body === undefined) {
    return <p role="status">Run 20261230_about_copy.sql in the Supabase SQL Editor, then refresh to enable editing. The original text is still displayed.</p>;
  }
  return <form style={{display:"grid",gap:16}} onSubmit={async event=>{
    event.preventDefault();
    if (busy || !changed || !title.trim() || !text.trim()) return;
    setBusy(true);
    setMessage("Saving…");
    try {
      await save({
        about_heading: title.trim() === originalHeading ? null : title.trim(),
        about_body: text.trim() === originalBody ? null : text.trim()
      });
      setMessage("About section saved.");
    } catch {
      setMessage("Could not save. Your edits are still here. Please retry.");
    } finally {setBusy(false)}
  }}>
    <label>Heading<input required disabled={busy} style={field} value={title}
      onChange={e=>{setTitle(e.target.value);setMessage("")}}/></label>
    <label>About text · Leave a blank line between paragraphs.
      <textarea required disabled={busy} style={{...field,lineHeight:1.6,resize:"vertical"}} rows={14}
        value={text} onChange={e=>{setText(e.target.value);setMessage("")}}/>
    </label>
    <div style={{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"}}>
      <button disabled={busy || !changed || !title.trim() || !text.trim()}
        style={{background:"#f6c15b",color:"#0b1c30",padding:"10px 18px",borderRadius:24}}>Save About section</button>
      <button type="button" disabled={busy} onClick={()=>{
        setTitle(originalHeading);setText(originalBody);setMessage("Original text loaded. Save to apply changes.");
      }}>Restore original text</button>
      {changed && <button type="button" disabled={busy} onClick={()=>{setTitle(heading);setText(body);setMessage("")}}>Cancel</button>}
      <a href="/#about" style={{textDecoration:"underline"}}>View About section</a>
    </div>
    <p role="status">{message}</p>
  </form>;
}

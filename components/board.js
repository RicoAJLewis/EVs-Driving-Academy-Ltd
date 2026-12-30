export function mount(host,data,admin,save,editor=false){
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 *{box-sizing:border-box}button,input,textarea{font:inherit;color:inherit}
 button{background:none;border:none;padding:8px 12px;cursor:pointer}
 button:hover{background:#ffffff20}button:focus-visible{outline:2px solid #ffce71}
 section{position:absolute;inset:15% 0 26%;display:flex;align-items:center;font:15px/1.45 system-ui;color:#f5faff;pointer-events:none}
 article{pointer-events:auto;background:#081727eb;border-left:4px solid #ffc660;width:min(285px,78%);padding:12px 14px 8px 8px;border-radius:0 12px 12px 0;overflow:auto;max-height:100%}
 small{color:#ffce71;text-transform:uppercase;letter-spacing:.14em;font-weight:650}
 strong{display:block;font-size:21px;line-height:1.2;margin:8px 0;overflow-wrap:anywhere}
 aside{pointer-events:auto;position:absolute;inset:0;display:grid;place-items:center;background:#06122050;backdrop-filter:blur(10px)}
 main{background:#0b1c30;width:min(620px,94%);max-height:96%;overflow:auto;padding:clamp(12px,3vw,32px);border-radius:10px;overflow-wrap:anywhere}
 @media(prefers-reduced-motion:no-preference){main{animation:open .36s cubic-bezier(.18,.86,.33,1.15)}}
 @keyframes open{from{transform:translateX(-35vw) scale(.35);border-radius:80px;opacity:.3}}
 input,textarea{display:block;width:100%;background:#152c43;border:1px solid #51657a;padding:9px;margin:5px 0 12px}
 fieldset{margin:14px 0;border:1px solid #51657a;min-width:0}
 section.editor, .editor aside,.editor main{position:static;display:block;width:100%;max-height:none;animation:none;background:none;padding:0;pointer-events:auto}
 input[type=checkbox]{display:inline;width:auto;margin-right:8px}
 textarea{min-height:100px} .editor fieldset{border-radius:12px;padding:16px} .editor button{border:1px solid #51657a;border-radius:8px;margin:4px}
 video{width:100%;max-height:28vh}p{white-space:pre-wrap}
 </style><section aria-label="Academy updates"></section>`;
 const section=root.querySelector('section');
 const slides=data.items.filter(item=>!item.hidden);
 const delay=Number(data.items[0]?.seconds)||0;
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let timer;
 let i=0;
 function el(parent,tag,text=''){
   const node=document.createElement(tag);node.textContent=text;parent.append(node);return node;
 }
 function button(parent,text,fn){
   const b=el(parent,'button',text);b.type='button';b.onclick=fn;return b;
 }
 function show(){
   section.replaceChildren();
   const n=slides.length;
   if(!admin&&!n)return;
   const card=el(section,'article');
   if(n){
     const open=button(card,'',()=>expand(false));open.style.textAlign='left';
     el(open,'small',(slides[i].label||'Academy updates')+'   /   '+(i+1)+' of '+n);
     el(open,'strong',slides[i].title);
     if(slides[i].summary)el(open,'p',slides[i].body);
     el(open,'span',slides[i].video?'Watch video ↗':'Read update ↗');
     if(n>1)for(const step of [-1,1]){
       const arrow=button(card,step<0?'←':'→',()=>{i=(i+n+step)%n;show();section.querySelectorAll('button')[step<0?1:2].focus()});
       arrow.setAttribute('aria-label',step<0?'Previous update':'Next update');
     }
   }
   if(n>1 && delay>0){
     const toggle=button(card,paused?'Play':'Pause',()=>{
       paused=!paused;toggle.textContent=paused?'Play':'Pause';
     });
   }
   if(admin)button(card,'Edit carousel',()=>expand(true));
 }
 function expand(edit){
   const before=root.activeElement;
   const aside=el(section,'aside'),panel=el(aside,'main');
   panel.setAttribute('role','dialog');panel.setAttribute('aria-label',edit?'Edit homepage':slides[i].title);
   function close(){if(editor)return;aside.remove();before?.focus()}
   aside.onclick=e=>{if(e.target===aside)close()};
   aside.onkeydown=e=>{if(e.key==='Escape')close()};
   if(!editor){const exit=button(panel,'Close ×',close);exit.style.float='right';exit.focus();}
   if(!edit){
     const item=slides[i];
     el(panel,'small',item.label||'Academy update');el(panel,'h2',item.title);el(panel,'p',item.body);
     if(item.video && /^https:\/\//.test(item.video)){
       const video=el(panel,'video');video.controls=true;video.src=item.video;
     }
     return;
   }
   if(!editor)el(panel,'h2','Edit carousel');
   const form=el(panel,'form');
   function field(parent,label,value,type='text'){
     const input=el(el(parent,'label',label),type==='area'?'textarea':'input');
     if(type!=='area')input.type=type;
     if(type==='url')input.pattern='https://.+';
     input.value=value;return input;
   }
   const seconds=field(form,'Seconds per slide (0 for manual navigation, or 3 to 60)',delay,'number');
   seconds.min='0';seconds.max='60';seconds.required=true;
   el(form,'p','Add upcoming events or announcements. Hidden slides stay in public data, so only enter public information.');
   function check(parent,label,value){
     const wrap=el(parent,'label');wrap.style.display='block';
     const input=el(wrap,'input');input.type='checkbox';input.checked=!!value;wrap.append(label);return input;
   }
   const list=el(form,'div');
   function add(item){
     const row=el(list,'fieldset');
     el(row,'legend','Event or announcement');
     field(row,'Heading or event date',item.label||'Academy updates');
     const title=field(row,'Title',item.title);title.required=true;
     field(row,'Details',item.body,'area');
     field(row,'Video URL (direct HTTPS MP4)',item.video,'url');
     check(row,'Show details on the card before opening',item.summary);
     check(row,'Hide from carousel',item.hidden);
     button(row,'Move up',()=>{if(row.previousElementSibling)list.insertBefore(row,row.previousElementSibling)});
     button(row,'Move down',()=>{if(row.nextElementSibling)list.insertBefore(row.nextElementSibling,row)});
     button(row,'Remove',()=>row.remove());
   }
   data.items.forEach(add);
   button(form,'+ Add event or announcement',()=>{add({title:'',body:'',video:''});list.lastChild.querySelector('input').focus()});
   const extra=el(form,'details');el(extra,'summary','Booking link');
   const booking=field(extra,'Bookings destination',data.booking,'url');booking.required=true;
   button(extra,'Restore BookMe',()=>booking.value='https://bookmehtt.com/#/b/evsdrivingacademyltd');
   const submit=el(form,'button','Save changes');submit.style.color='#ffce71';
   const status=el(form,'p');status.setAttribute('role','status');
   form.onsubmit=async e=>{
     e.preventDefault();
     if(+seconds.value>0 && +seconds.value<3){status.textContent='Choose 0 or at least 3 seconds.';return}
     const items=Array.from(list.children,row=>{
       const [label,title,body,video,summary,hidden]=row.querySelectorAll('input,textarea');
       return {label:label.value.trim(),title:title.value.trim(),body:body.value,video:video.value,
         summary:summary.checked,hidden:hidden.checked,seconds:+seconds.value};
     });
     if(items.some(x=>!x.title)){status.textContent='Add a title for each update.';return}
     submit.disabled=true;status.textContent='Saving…';
     try{await save({items,booking:booking.value});if(!editor)close()}
     catch{status.textContent='Could not save. Check your access and try again.';submit.disabled=false}
   };
 }
 if(editor){
   if(!admin)return ()=>root.replaceChildren();
   section.className='editor';expand(true);
 }else{
   show();
   if(slides.length>1 && delay>=3 && delay<=60)timer=setInterval(()=>{
     if(paused || document.hidden || root.activeElement || section.querySelector('aside,article:hover'))return;
     i=(i+1)%slides.length;show();
   },delay*1000);
 }
 return ()=>{clearInterval(timer);root.replaceChildren()};
}

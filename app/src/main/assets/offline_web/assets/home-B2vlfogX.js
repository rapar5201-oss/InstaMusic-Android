import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{Dt as t,G as n,It as r,Ot as i,U as a,_ as o,a as s,at as c,bt as l,ct as u,d,dt as f,g as p,i as m,it as h,ln as g,m as _,rt as v,st as y,t as b,X as HeartIcon,ot as OtQuery}from"./music-BLVe8YTA.js";import{t as x}from"./useQuery-DaqaePST.js";import{t as S}from"./sliders-horizontal-CrysWpKz.js";import{t as C}from"./sparkles-DpqmdoSQ.js";import{a as w}from"./prefs-DwdEkQ3D.js";import{n as T,r as E,t as D}from"./mixes-Cr4W40UU.js";
function dedupeList(arr) {
  if (!Array.isArray(arr)) return [];
  var seen = new Set();
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var s = arr[i];
    if (!s || !s.id) continue;
    var raw = (s.title || '').toLowerCase()
      .replace(/[\(\[][^\)\]]*(from|feat|ft|lyric|audio|video|teaser|trailer|remix|version|part)[^\)\]]*[\)\]]/gi, '')
      .replace(/[^a-z0-9]/g, '');
    var key = (raw.length >= 3 ? raw.slice(0, 16) : s.id);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
  }
  return out;
}

var O=e(g()),k=r(),A=()=>{let e=new Date().getHours();return e<12?`Good morning`:e<17?`Good afternoon`:`Good evening`};function j({song:e,queue:t}){let r=v();return(0,k.jsxs)(`button`,{onClick:()=>r.play(e.id,t),className:`group w-36 shrink-0 snap-start text-left`,children:[(0,k.jsxs)(`div`,{className:`relative overflow-hidden rounded-2xl`,children:[(0,k.jsx)(`img`,{src:e.cover,alt:e.title,loading:`lazy`,className:`aspect-square w-full object-cover transition duration-500 group-hover:scale-105`}),(0,k.jsx)(`span`,{className:`absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-brand-gradient text-primary-foreground opacity-90 shadow-glow transition group-active:scale-90`,children:(0,k.jsx)(n,{className:`ml-0.5 h-4 w-4 fill-current`})})]}),(0,k.jsx)(`p`,{className:`mt-2 line-clamp-1 text-sm font-semibold`,children:e.title})]})}function imRot(t,k){let a=t.slice(),h=(Math.floor(Date.now()/1728e5)*2654435761+k*97)>>>0;for(let i=a.length-1;i>0;i--){h=(h*1103515245+12345)>>>0;let j=h%(i+1),x=a[i];a[i]=a[j],a[j]=x}return a}function M({title:e,songs:t,loading:n,caption:cap}){if(!n&&t.length===0)return null;if(!/^Songs you|^New songs/.test(e))t=imRot(dedupeList(t),e.length);let r=t.map(e=>e.id);return(0,k.jsxs)(`section`,{className:n?`animate-in fade-in duration-500`:`animate-in fade-in duration-500 im-stagger`,children:[(0,k.jsx)(_,{title:e}),cap&&(0,k.jsx)(`p`,{className:`-mt-1 mb-2 px-4 text-xs text-muted-foreground`,children:cap}),(0,k.jsx)(m,{children:n?Array.from({length:4}).map((e,t)=>(0,k.jsxs)(`div`,{className:`w-36 shrink-0 snap-start`,children:[(0,k.jsx)(`div`,{className:`aspect-square w-36 skeleton-shimmer rounded-2xl`}),(0,k.jsx)(`div`,{className:`mt-2.5 h-3.5 w-28 skeleton-shimmer rounded-md`}),(0,k.jsx)(`div`,{className:`mt-1.5 h-2.5 w-20 skeleton-shimmer rounded-md`})]},t)):dedupeList(t).map(e=>(0,k.jsx)(j,{song:e,queue:r},e.id))})]})}var N=[`bg-brand-gradient`,`bg-cool-gradient`];function P({title:e,items:n}){return n.length?(0,k.jsxs)(`section`,{children:[(0,k.jsx)(_,{title:e}),(0,k.jsx)(m,{children:n.map((e,n)=>(0,k.jsxs)(t,{to:`/mix/$q`,params:{q:e.q},className:`relative grid aspect-square w-36 shrink-0 snap-start overflow-hidden rounded-2xl`,children:[e.cover?(0,k.jsx)(`img`,{src:e.cover,alt:``,loading:`lazy`,className:`absolute inset-0 h-full w-full object-cover`}):(0,k.jsx)(`span`,{className:`absolute inset-0 ${N[n%2]}`}),(0,k.jsx)(`span`,{className:`absolute inset-0 bg-gradient-to-t from-background/90 to-transparent`}),(0,k.jsx)(`span`,{className:`relative self-end p-3 text-sm font-extrabold capitalize leading-tight`,children:e.q.replace(/ movie$/,``)})]},e.q))})]}):null}function F({lang:e}){let t=x(c(w(e)));return(0,k.jsx)(M,{title:`Trending in ${w(e)}`,songs:t.data??[],loading:t.isLoading})}function I({mood:e,langs:t}){let n=x(y(e,t.map(w)));return(0,k.jsx)(M,{title:`${e} vibes`,songs:n.data??[],loading:n.isLoading})}function L(){let e=v(),r=i(),{languages:m=[],artists:g=[],moods:y=["Chill","Energy","Romantic"],onboarded:j}=e.prefs||{},[N,L]=(0,O.useState)(`Hello`);
let[notifsOpen,setNotifsOpen]=(0,O.useState)(!1);
let[readNotifs,setReadNotifs]=(0,O.useState)(()=>{try{return JSON.parse(localStorage.getItem('im_read_notifs')||'[]')}catch{return[]}});(0,O.useEffect)(()=>L(A()),[]),(0,O.useEffect)(()=>{e.hydrated&&!j&&r({to:`/welcome`,replace:!0})},[e.hydrated,j,r]);let R=(0,O.useMemo)(()=>[`For You`,`Old Hits`,...m.map(w),`Worldwide`],[m]),[z,B]=(0,O.useState)(`For You`),V=x(h(g)),H=x(f()),oldHitsQ=x(OtQuery(`old hit songs`)),ilaiyaraajaQ=x(OtQuery(`ilaiyaraaja 80s hits`)),kishoreQ=x(OtQuery(`kishore kumar golden hits`)),bollywood90sQ=x(OtQuery(`90s bollywood romantic`)),spbQ=x(OtQuery(`spb evergreen hits`)),legendsQ=x(OtQuery(`all time greatest hits`)),malOldQ=x(OtQuery(`old malayalam songs`)),malEverQ=x(OtQuery(`yesudas chithra evergreen hits`)),mal90Q=x(OtQuery(`malayalam 90s melody hits`)),U=e.recent.map(l).filter(Boolean),W=e.userPosts.filter(t=>!e.hidden.includes(t.id)),G=x(u(m.map(w))),[K,q]=(0,O.useState)([]);(0,O.useEffect)(()=>q(E()),[]);let J=V.data?.[0]??H.data?.[0],Y=m.find(e=>w(e)===z),X=x({...c(Y?w(Y):``),enabled:!!Y});let notifsList=(0,O.useMemo)(()=>[
  {id:`n1`,icon:(0,k.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M9 18V5l12-2v13`}),(0,k.jsx)(`circle`,{cx:`6`,cy:`18`,r:`3`}),(0,k.jsx)(`circle`,{cx:`18`,cy:`16`,r:`3`})]}),tag:`New Release`,title:`Your followed artist released a song`,body:`Anirudh Ravichander released a new track. Tap to stream.`,time:`10m ago`,song:J},
  {id:`n2`,icon:(0,k.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`})]}),tag:`Fresh Album`,title:`A new album or EP is available`,body:`Trending EP is available in high definition audio.`,time:`45m ago`,song:U[0]},
  {id:`n3`,icon:(0,k.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M12 3l1.9 5.8L20 10l-5 3.6 1.5 6.4-4.5-3.4-4.5 3.4L9 13.6 4 10l6.1-1.2z`})]}),tag:`Playlist Update`,title:`Your favourite playlist was updated`,body:`5 fresh viral tracks added to match your musical vibe.`,time:`2h ago`,song:H.data?.[1]},
  {id:`n4`,icon:(0,k.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z`})]}),tag:`Trending`,title:`A song in your playlist is trending`,body:`Trending #1 across listener charts this week.`,time:`4h ago`,song:V.data?.[1]},
  {id:`n5`,icon:(0,k.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z`})]}),tag:`Smart Taste`,title:`A new song matches your music taste`,body:`Personalized recommendation matching your genres.`,time:`Yesterday`,song:G.data?.[0]}
],[J,U,H.data,V.data,G.data]);
let unreadNotifsCount=notifsList.filter(e=>!readNotifs.includes(e.id)).length;
(0,O.useEffect)(()=>{try{localStorage.setItem(`im_unread_notifs`,String(unreadNotifsCount));window.dispatchEvent(new Event(`im-notifs`))}catch{}},[unreadNotifsCount]);
let markAllNotifsRead=()=>{let ids=notifsList.map(e=>e.id);setReadNotifs(ids);try{localStorage.setItem('im_read_notifs',JSON.stringify(ids))}catch{}};
let playNotifTrack=(n)=>{if(n.song&&n.song.id)e.play(n.song.id,[n.song.id]);else if(J&&J.id)e.play(J.id,[J.id]);let u=[...readNotifs,n.id];setReadNotifs(u);try{localStorage.setItem('im_read_notifs',JSON.stringify(u))}catch{};setNotifsOpen(!1)};
return(0,k.jsxs)(`div`,{className:`pb-6`,children:[
notifsOpen&&(0,k.jsxs)(`div`,{
  className:`fixed inset-0 z-50 flex items-start justify-center bg-background/80 p-4 pt-14 backdrop-blur-md animate-in fade-in duration-200`,
  onClick:()=>setNotifsOpen(!1),
  children:[(0,k.jsxs)(`div`,{
    className:`relative flex max-h-[82vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl animate-in zoom-in-95 duration-200`,
    onClick:e=>e.stopPropagation(),
    children:[
      (0,k.jsxs)(`div`,{
        className:`flex items-center justify-between border-b border-border px-5 py-4`,
        children:[
          (0,k.jsxs)(`div`,{
            className:`flex items-center gap-2`,
            children:[
              (0,k.jsx)(HeartIcon,{className:`h-5 w-5 fill-brand-magenta text-brand-magenta`}),
              (0,k.jsx)(`h2`,{className:`text-lg font-bold`,children:`Notifications`}),
              unreadNotifsCount>0&&(0,k.jsx)(`span`,{className:`rounded-full bg-brand-magenta/20 px-2 py-0.5 text-xs font-semibold text-brand-magenta`,children:`${unreadNotifsCount} new`})
            ]
          }),
          (0,k.jsxs)(`div`,{
            className:`flex items-center gap-2`,
            children:[
              unreadNotifsCount>0&&(0,k.jsx)(`button`,{type:`button`,onClick:markAllNotifsRead,className:`text-xs font-semibold text-brand-blue hover:underline`,children:`Mark all read`}),
              (0,k.jsx)(`button`,{type:`button`,"aria-label":`Close`,onClick:()=>setNotifsOpen(!1),className:`grid h-8 w-8 place-items-center rounded-full bg-surface-2 text-muted-foreground hover:text-foreground`,children:(0,k.jsxs)(`svg`,{width:18,height:18,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,children:[(0,k.jsx)(`path`,{d:`M18 6 6 18`}),(0,k.jsx)(`path`,{d:`m6 6 12 12`})]})})
            ]
          })
        ]
      }),
      (0,k.jsx)(`div`,{
        className:`divide-y divide-border/60 overflow-y-auto p-2`,
        children:notifsList.map(n=>{
          let isUnread=!readNotifs.includes(n.id);
          return (0,k.jsxs)(`div`,{
            onClick:()=>playNotifTrack(n),
            className:`group flex cursor-pointer items-start gap-3.5 rounded-2xl p-3.5 transition hover:bg-surface-2 active:scale-[0.99] ${isUnread?'bg-surface-2/60':''}`,
            children:[
              (0,k.jsx)(`span`,{className:`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-gradient/15 text-lg`,children:n.icon}),
              (0,k.jsxs)(`div`,{
                className:`min-w-0 flex-1`,
                children:[
                  (0,k.jsxs)(`div`,{
                    className:`flex items-center justify-between gap-2`,
                    children:[
                      (0,k.jsx)(`span`,{className:`text-[10px] font-bold uppercase tracking-wider text-brand-orange`,children:n.tag}),
                      (0,k.jsx)(`span`,{className:`text-[11px] text-muted-foreground`,children:n.time})
                    ]
                  }),
                  (0,k.jsx)(`p`,{className:`text-sm font-bold leading-snug`,children:n.title}),
                  (0,k.jsx)(`p`,{className:`mt-0.5 text-xs text-muted-foreground`,children:n.body}),
                  (0,k.jsxs)(`div`,{
                    className:`mt-2.5 flex items-center gap-2`,
                    children:[
                      (0,k.jsx)(`span`,{className:`inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold text-primary-foreground shadow-glow`,children:`Play song`}),
                      isUnread&&(0,k.jsx)(`span`,{className:`h-2 w-2 rounded-full bg-brand-magenta`})
                    ]
                  })
                ]
              })
            ]
          },n.id);
        })
      })
    ]
  })]
}),(0,k.jsxs)(`header`,{className:`sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-background/80 px-4 py-3 backdrop-blur-xl lg:hidden`,children:[(0,k.jsx)(d,{}),(0,k.jsxs)(`div`,{className:`flex items-center gap-1`,children:[
  (0,k.jsxs)(`button`,{
    type:`button`,
    "aria-label":`Notifications`,
    onClick:()=>setNotifsOpen(!0),
    className:`relative grid h-10 w-10 place-items-center rounded-full text-foreground transition hover:bg-accent active:scale-95`,
    children:[
      (0,k.jsx)(HeartIcon,{className:`h-5 w-5 text-brand-magenta fill-brand-magenta/25 transition-transform hover:scale-110`}),
      unreadNotifsCount>0&&(0,k.jsx)(`span`,{className:`absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-brand-magenta ring-2 ring-background animate-pulse`})
    ]
  }),
  (0,k.jsx)(t,{to:`/search`,"aria-label":`Search`,className:`grid h-10 w-10 place-items-center rounded-full hover:bg-accent`,children:(0,k.jsx)(a,{className:`h-5 w-5`})}),(0,k.jsx)(t,{to:`/settings`,"aria-label":`Settings`,className:`grid h-10 w-10 place-items-center rounded-full hover:bg-accent`,children:(0,k.jsx)(S,{className:`h-5 w-5`})}),(0,k.jsx)(t,{to:`/profile`,"aria-label":`Profile`,children:(0,k.jsx)(b,{name:e.profile.name,src:e.profile.avatar,tone:`bg-brand-gradient`,className:`h-9 w-9 ring-brand`})})]})]}),(0,k.jsxs)(`div`,{className:`flex items-end justify-between px-4 pt-3`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[N,`,`]}),(0,k.jsx)(`h1`,{className:`text-2xl font-extrabold`,children:e.profile.name})]}),(0,k.jsxs)(t,{to:`/welcome`,className:`flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:bg-accent`,children:[(0,k.jsx)(S,{className:`h-3.5 w-3.5`}),`Tastes`]})]}),(0,k.jsx)(`div`,{className:`mt-4`,children:(0,k.jsx)(s,{items:R,value:z,onChange:B})}),z===`For You`&&(0,k.jsxs)(k.Fragment,{children:[J&&(0,k.jsxs)(`div`,{className:`relative mx-4 mt-5 overflow-hidden rounded-3xl border border-border animate-in fade-in zoom-in-95 duration-500`,children:[(0,k.jsx)(`img`,{src:J.cover,alt:``,className:`absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl`}),(0,k.jsxs)(`div`,{className:`relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-4`,children:[(0,k.jsx)(`img`,{src:J.cover,alt:J.title,className:`h-28 w-28 rounded-2xl object-cover shadow-glow`}),(0,k.jsxs)(`div`,{className:`min-w-0`,children:[(0,k.jsx)(`p`,{className:`text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-orange`,children:`Recommended`}),(0,k.jsx)(`p`,{className:`mt-1 line-clamp-2 text-lg font-extrabold leading-tight`,children:J.title}),(0,k.jsxs)(`button`,{onClick:()=>e.play(J.id,(V.data??H.data??[]).map(e=>e.id)),className:`mt-3 flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background transition active:scale-95`,children:[(0,k.jsx)(n,{className:`h-4 w-4 fill-current`}),`Play mix`]})]})]})]}),(0,k.jsxs)(`div`,{
  onClick:e=>{e.preventDefault();window.__im_openMoodToMusicModal&&window.__im_openMoodToMusicModal()},
  className:`mx-4 mt-5 flex items-center gap-3 rounded-2xl border border-brand-orange/30 bg-gradient-to-r from-brand-orange/15 via-pink-500/10 to-surface p-4 hover:bg-accent cursor-pointer active:scale-[0.99] transition shadow-md`,
  children:[
    (0,k.jsx)(`span`,{className:`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-primary-foreground shadow-sm`,children:(0,k.jsx)(C,{className:`h-5 w-5`})}),
    (0,k.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[
      (0,k.jsxs)(`div`,{className:`flex items-center gap-2`,children:[
        (0,k.jsx)(`span`,{className:`block font-bold`,children:`Mood Mix`}),
        (0,k.jsx)(`span`,{className:`rounded-full bg-brand-orange/20 border border-brand-orange/40 px-2 py-0.5 text-[10px] font-bold text-brand-orange`,children:`Available`})
      ]}),
      (0,k.jsx)(`span`,{className:`block truncate text-xs text-muted-foreground mt-0.5`,children:`Tell us how you feel and get a matching playlist.`})
    ]}),
    (0,k.jsx)(`span`,{className:`text-xs font-bold text-brand-orange shrink-0 bg-brand-orange/15 px-3 py-1 rounded-full border border-brand-orange/30`,children:`Create Mix`})
  ]
}),

// B. TRACK BATTLES SECTION
(0,k.jsxs)(`div`,{className:`mt-6`,children:[
  (0,k.jsxs)(`div`,{className:`flex items-center justify-between px-4 mb-2.5`,children:[
    (0,k.jsxs)(`div`,{children:[
      (0,k.jsx)(`h2`,{className:`text-lg font-extrabold text-foreground tracking-tight flex items-center gap-2`,children:[(0,k.jsxs)(`svg`,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M14.5 17.5 3 6V3h3l11.5 11.5`}),(0,k.jsx)(`path`,{d:`M13 19l6-6`}),(0,k.jsx)(`path`,{d:`M16 16l4 4`}),(0,k.jsx)(`path`,{d:`M19 21l2-2`}),(0,k.jsx)(`path`,{d:`M14.5 6.5 18 3h3v3l-3.5 3.5`}),(0,k.jsx)(`path`,{d:`M5 14l4 4`}),(0,k.jsx)(`path`,{d:`M7 17l-3 3`}),(0,k.jsx)(`path`,{d:`M3 19l2 2`})]}),`Song Battles`]}),
      (0,k.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Two songs, one winner. Cast your vote.`})
    ]}),
    (0,k.jsx)(`button`,{
      onClick:()=>window.__im_openTrackBattlesModal&&window.__im_openTrackBattlesModal(),
      className:`text-xs font-bold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/30 hover:bg-brand-orange/20`,
      children:`See all`
    })
  ]}),
  (0,k.jsx)(`div`,{className:`flex gap-3 px-4 overflow-x-auto pb-2 overflow-x-auto`,children:((window.__im_getHomeBattles&&window.__im_getHomeBattles())||[]).map(b=>(0,k.jsxs)(`div`,{
    key:b.id,
    className:`w-[290px] shrink-0 rounded-2xl border border-border bg-surface p-3.5 shadow-sm`,
    children:[
      (0,k.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] mb-2`,children:[
        (0,k.jsx)(`span`,{className:`font-bold text-brand-orange uppercase tracking-wider`,children:`Live vote`}),
        (0,k.jsx)(`span`,{className:`text-muted-foreground`,children:b.t})
      ]}),
      (0,k.jsxs)(`div`,{className:`grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center`,children:[
        (0,k.jsxs)(`div`,{children:[
          (0,k.jsx)(`img`,{src:b.c1,alt:``,className:`w-14 h-14 rounded-xl object-cover mx-auto mb-1.5 shadow-sm`}),
          (0,k.jsx)(`div`,{className:`text-xs font-bold truncate`,children:b.s1}),
          (0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground truncate`,children:b.a1}),
          (0,k.jsx)(`button`,{
            onClick:()=>window.__im_voteBattle&&window.__im_voteBattle(b.id, `A`),
            className:`mt-2 w-full py-1 rounded-lg bg-brand-orange text-white text-[11px] font-bold shadow-sm`,
            children:`Vote`
          })
        ]}),
        (0,k.jsx)(`div`,{className:`im-vs-badge`,children:`VS`}),
        (0,k.jsxs)(`div`,{children:[
          (0,k.jsx)(`img`,{src:b.c2,alt:``,className:`w-14 h-14 rounded-xl object-cover mx-auto mb-1.5 shadow-sm`}),
          (0,k.jsx)(`div`,{className:`text-xs font-bold truncate`,children:b.s2}),
          (0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground truncate`,children:b.a2}),
          (0,k.jsx)(`button`,{
            onClick:()=>window.__im_voteBattle&&window.__im_voteBattle(b.id, `B`),
            className:`mt-2 w-full py-1 rounded-lg bg-secondary text-secondary-foreground text-[11px] font-bold border border-border`,
            children:`Vote`
          })
        ]})
      ]}),
      (0,k.jsxs)(`div`,{className:`mt-3 flex items-center justify-between text-[11px] text-muted-foreground font-semibold`,children:[
        (0,k.jsxs)(`span`,{children:[b.p1,`%`]}),
        (0,k.jsxs)(`span`,{children:[b.p2,`%`]})
      ]}),
      (0,k.jsxs)(`div`,{className:`mt-1 h-1.5 w-full rounded-full bg-border overflow-hidden flex`,children:[
        (0,k.jsx)(`div`,{style:{width:`${b.p1}%`},className:`bg-brand-orange h-full`}),
        (0,k.jsx)(`div`,{style:{width:`${b.p2}%`},className:`bg-brand-orange-500 h-full`})
      ]})
    ]
  }))})
]}),

// F. FAN MISSIONS SECTION
(0,k.jsxs)(`div`,{className:`mt-6`,children:[
  (0,k.jsxs)(`div`,{className:`flex items-center justify-between px-4 mb-2.5`,children:[
    (0,k.jsxs)(`div`,{children:[
      (0,k.jsx)(`h2`,{className:`text-lg font-extrabold text-foreground tracking-tight flex items-center gap-2`,children:[(0,k.jsxs)(`svg`,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`circle`,{cx:`12`,cy:`8`,r:`6`}),(0,k.jsx)(`path`,{d:`M15.48 12.89 17 22l-5-3-5 3 1.52-9.11`})]}),`Fan Rewards`]}),
      (0,k.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Complete tasks to earn badges from artists you follow.`})
    ]}),
    (0,k.jsx)(`button`,{
      onClick:()=>window.__im_openFanMissionsModal&&window.__im_openFanMissionsModal(),
      className:`text-xs font-bold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/30 hover:bg-brand-orange/20`,
      children:`See all`
    })
  ]}),
  (0,k.jsx)(`div`,{className:`flex gap-3 px-4 overflow-x-auto pb-2 overflow-x-auto`,children:[
    { title:`Stream 5 Sushin Shyam Hits`, artist:`Sushin Shyam`, prog:`3 / 5 songs`, badge:`Gold Fan Badge`, time:`2d left` },
    { title:`Sai Abhyankkar Viral Run`, artist:`Sai Abhyankkar`, prog:`1 / 3 songs`, badge:`VIP Streak Badge`, time:`4d left` }
  ].map((m,idx)=>(0,k.jsxs)(`div`,{
    key:idx,
    className:`w-[260px] shrink-0 rounded-2xl border border-border bg-surface p-3.5 shadow-sm flex flex-col justify-between`,
    children:[
      (0,k.jsxs)(`div`,{children:[
        (0,k.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] mb-1.5`,children:[
          (0,k.jsx)(`span`,{className:`font-bold text-brand-orange`,children:m.artist}),
          (0,k.jsx)(`span`,{className:`text-muted-foreground`,children:m.time})
        ]}),
        (0,k.jsx)(`h4`,{className:`text-sm font-bold text-foreground leading-snug`,children:m.title}),
        (0,k.jsxs)(`p`,{className:`text-xs text-muted-foreground mt-1`,children:[`Reward: `,m.badge]})
      ]}),
      (0,k.jsxs)(`div`,{className:`mt-3 flex items-center justify-between`,children:[
        (0,k.jsx)(`span`,{className:`text-[11px] font-bold text-muted-foreground`,children:m.prog}),
        (0,k.jsx)(`button`,{
          onClick:()=>window.__im_openFanMissionsModal&&window.__im_openFanMissionsModal(),
          className:`px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold`,
          children:`Join`
        })
      ]})
    ]
  }))})
]}),

// A. SOUND MAP DISCOVERY PREVIEW ON HOME
(0,k.jsxs)(`div`,{className:`mt-6`,children:[
  (0,k.jsxs)(`div`,{className:`flex items-center justify-between px-4 mb-2.5`,children:[
    (0,k.jsxs)(`div`,{children:[
      (0,k.jsx)(`h2`,{className:`text-lg font-extrabold text-foreground tracking-tight flex items-center gap-2`,children:[(0,k.jsxs)(`svg`,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,k.jsx)(`path`,{d:`M2 12h20`}),(0,k.jsx)(`path`,{d:`M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z`})]}),`Regional Sounds`]}),
      (0,k.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Top charts and viral trends across borders`})
    ]}),
    (0,k.jsx)(`button`,{
      onClick:()=>window.__im_openSoundMap&&window.__im_openSoundMap("India"),
      className:`text-xs font-bold text-brand-orange-400 bg-brand-orange-500/10 px-3 py-1 rounded-full border border-brand-orange-500/30 hover:bg-brand-orange-500/20`,
      children:`Open`
    })
  ]}),
  (0,k.jsx)(`div`,{className:`flex gap-2 px-4 overflow-x-auto pb-2 overflow-x-auto`,children:[
    { country:`India`, flag:`IN`, genre:`Malayalam & Tamil Hits` },
    { country:`United States`, flag:`US`, genre:`Hip-Hop & R&B` },
    { country:`United Kingdom`, flag:`GB`, genre:`UK Drill & Grime` },
    { country:`South Korea`, flag:`KR`, genre:`K-Pop & K-R&B` },
    { country:`Japan`, flag:`JP`, genre:`J-Pop & Anime OST` },
    { country:`Nigeria`, flag:`NG`, genre:`Afrobeats & Amapiano` },
    { country:`Brazil`, flag:`BR`, genre:`Brazilian Funk & Bossa` },
    { country:`Spain & Latin`, flag:`ES`, genre:`Reggaeton & Latin Pop` }
  ].map(c=>(0,k.jsxs)(`button`,{
    key:c.country,
    onClick:()=>window.__im_openSoundMap&&window.__im_openSoundMap(c.country),
    className:`shrink-0 flex items-center gap-2 rounded-2xl border border-border bg-surface px-3.5 py-2.5 text-left hover:bg-accent active:scale-95 transition shadow-sm`,
    children:[
      (0,k.jsx)(`span`,{className:`grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border text-xs font-bold text-muted-foreground`,children:c.flag}),
      (0,k.jsxs)(`div`,{children:[
        (0,k.jsx)(`div`,{className:`text-xs font-bold text-foreground`,children:c.country}),
        (0,k.jsx)(`div`,{className:`text-[10px] text-muted-foreground`,children:c.genre})
      ]})
    ]
  }))})
]}),K.length>0&&(0,k.jsx)(P,{title:`Your playlists lately`,items:K.map(e=>({q:e.q,cover:e.cover}))}),U.length>0&&(0,k.jsx)(M,{title:`Songs you've been hearing`,songs:U.slice(0,12)}),(0,k.jsx)(M,{title:`New songs`,caption:`Fresh releases, refreshed every 2 days`,songs:G.data??[],loading:G.isLoading}),(0,k.jsx)(M,{title:`Old Malayalam Classics`,songs:malOldQ.data??[],loading:malOldQ.isLoading}),(0,k.jsx)(M,{title:`Golden Oldies & Evergreen Hits`,songs:oldHitsQ.data??[],loading:oldHitsQ.isLoading}),(0,k.jsx)(M,{title:`Yesudas & Chithra Evergreens`,songs:malEverQ.data??[],loading:malEverQ.isLoading}),(0,k.jsx)(M,{title:`90s & 2000s Nostalgia Rewind`,songs:bollywood90sQ.data??[],loading:bollywood90sQ.isLoading}),(0,k.jsx)(M,{title:`Maestro Ilaiyaraaja & SPB Classics`,songs:ilaiyaraajaQ.data??[],loading:ilaiyaraajaQ.isLoading}),(0,k.jsx)(M,{title:`Kishore Kumar & Lata Golden Era`,songs:kishoreQ.data??[],loading:kishoreQ.isLoading}),(0,k.jsx)(M,{title:`Classics and Legends`,songs:legendsQ.data??[],loading:legendsQ.isLoading}),(0,k.jsx)(P,{title:`Playlists by mood`,items:D.map(e=>({q:e}))}),(0,k.jsx)(P,{title:`Film playlists`,items:T(m).map(e=>({q:`${e} movie`}))}),(0,k.jsx)(M,{title:`From your favourite artists`,songs:V.data??[],loading:V.isLoading}),m.map(e=>(0,k.jsx)(F,{lang:e},e)),(Array.isArray(y)?y:["Chill","Energy","Romantic"]).slice(0,3).map(e=>(0,k.jsx)(I,{mood:e,langs:m},e)),!V.isLoading&&!H.isLoading&&!J&&(0,k.jsxs)(`div`,{className:`mx-4 mt-6 rounded-2xl border border-border bg-surface p-5 text-center`,children:[(0,k.jsx)(`p`,{className:`font-semibold`,children:`Songs are taking a moment to load`}),(0,k.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:`Pull down to refresh, or tap below.`}),(0,k.jsx)(`button`,{onClick:()=>{V.refetch(),H.refetch()},className:`mt-3 rounded-full bg-foreground px-4 py-2 text-sm font-bold text-background`,children:`Try again`})]}),(0,k.jsx)(_,{title:`Top charts worldwide`}),(0,k.jsx)(`div`,{children:(H.data??[]).slice(0,10).map((e,t,n)=>(0,k.jsx)(o,{song:e,index:t+1,queue:n.map(e=>e.id)},e.id))})]}),z===`Old Hits`&&(0,k.jsxs)(k.Fragment,{children:[
  (0,k.jsxs)(`div`,{className:`relative mx-4 mt-4 overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 via-surface to-background p-5 shadow-2xl`,children:[
    (0,k.jsxs)(`div`,{className:`flex items-center gap-3`,children:[
      (0,k.jsx)(`span`,{className:`grid h-12 w-12 place-items-center rounded-2xl bg-amber-500/20 text-amber-500`,children:(0,k.jsxs)(`svg`,{width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,k.jsx)(`path`,{d:`M4.9 19.1C1 15.2 1 8.8 4.9 4.9`}),(0,k.jsx)(`path`,{d:`M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`}),(0,k.jsx)(`path`,{d:`M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5`}),(0,k.jsx)(`path`,{d:`M19.1 4.9C23 8.8 23 15.1 19.1 19`})]})}),
      (0,k.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[
        (0,k.jsx)(`span`,{className:`text-[10px] font-bold uppercase tracking-widest text-amber-500`,children:`Retro Radio Station`}),
        (0,k.jsx)(`h2`,{className:`text-xl font-extrabold text-foreground`,children:`The Golden Era of Music`}),
        (0,k.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`Timeless 60s, 70s, 80s, 90s & 2000s all-time hits`})
      ]})
    ]}),
    (0,k.jsxs)(`div`,{className:`mt-4 flex flex-wrap gap-2`,children:[
      `Old Malayalam Songs`,`Yesudas Hits`,`90s Golden Hits`,`80s Retro Classics`,`Evergreen Melodies`,`Ilaiyaraaja 80s`,`Kishore Kumar Hits`,`SPB Classics`,`Lata & Rafi`,`All-Time Greatest Hits`
    ].map(item=>(0,k.jsx)(t,{to:`/mix/$q`,params:{q:item},className:`rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20 active:scale-95`,children:item},item))}),
    (oldHitsQ.data?.[0]||kishoreQ.data?.[0])&&(0,k.jsxs)(`button`,{
      onClick:()=>e.play((oldHitsQ.data?.[0]??kishoreQ.data?.[0]).id,(oldHitsQ.data??[]).concat(kishoreQ.data??[]).map(s=>s.id)),
      className:`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-bold text-black shadow-lg transition active:scale-95`,
      children:[(0,k.jsx)(n,{className:`h-4 w-4 fill-current`}),`Play All Golden Hits`]
    })
  ]}),
  (0,k.jsx)(M,{title:`Golden Oldies & Evergreen Hits`,songs:oldHitsQ.data??[],loading:oldHitsQ.isLoading}),
  (0,k.jsx)(M,{title:`Old Malayalam Classics`,songs:malOldQ.data??[],loading:malOldQ.isLoading}),
  (0,k.jsx)(M,{title:`Malayalam 90s Melodies`,songs:mal90Q.data??[],loading:mal90Q.isLoading}),
  (0,k.jsx)(M,{title:`Yesudas & Chithra Evergreens`,songs:malEverQ.data??[],loading:malEverQ.isLoading}),
  (0,k.jsx)(M,{title:`80s & 90s Maestro Ilaiyaraaja Magic`,songs:ilaiyaraajaQ.data??[],loading:ilaiyaraajaQ.isLoading}),
  (0,k.jsx)(M,{title:`SPB Evergreen Classics`,songs:spbQ.data??[],loading:spbQ.isLoading}),
  (0,k.jsx)(M,{title:`90s Bollywood Romantic Rewind`,songs:bollywood90sQ.data??[],loading:bollywood90sQ.isLoading}),
  (0,k.jsx)(M,{title:`Kishore Kumar & Lata Mangeshkar`,songs:kishoreQ.data??[],loading:kishoreQ.isLoading}),
  (0,k.jsx)(M,{title:`All-Time Global Classics & Rock Legends`,songs:legendsQ.data??[],loading:legendsQ.isLoading}),
  (0,k.jsx)(_,{title:`Top 30 All-Time Evergreen Chart`}),
  (0,k.jsx)(`div`,{children:(oldHitsQ.data??[]).concat(kishoreQ.data??[]).slice(0,30).map((e,t,n)=>(0,k.jsx)(o,{song:e,index:t+1,queue:n.map(e=>e.id)},e.id))})
]}),Y&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(_,{title:`Top ${z} songs`}),X.isLoading&&(0,k.jsxs)(`div`,{className:`px-4 py-1`,children:[(0,k.jsxs)(`p`,{className:`text-xs font-medium text-muted-foreground mb-3`,children:[`Loading `,z,` songs…`]}),Array.from({length:5}).map((e,t)=>(0,k.jsxs)(`div`,{className:`grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl py-2`,children:[(0,k.jsx)(`span`,{className:`w-4 text-center text-xs font-mono text-muted-foreground/30`,children:t+1}),(0,k.jsx)(`div`,{className:`h-12 w-12 shrink-0 skeleton-shimmer rounded-lg`}),(0,k.jsxs)(`div`,{className:`min-w-0 flex flex-col gap-1.5`,children:[(0,k.jsx)(`div`,{className:`h-3.5 w-3/4 max-w-[180px] skeleton-shimmer rounded-md`}),(0,k.jsx)(`div`,{className:`h-2.5 w-1/2 max-w-[110px] skeleton-shimmer rounded-md`})]}),(0,k.jsx)(`div`,{className:`h-3 w-8 skeleton-shimmer rounded-md`})]},t))]}),X.data?.length===0&&(0,k.jsxs)(`p`,{className:`px-4 text-sm text-muted-foreground`,children:[`No `,z,` songs found right now.`]}),(0,k.jsx)(`div`,{children:(X.data??[]).map((e,t,n)=>(0,k.jsx)(o,{song:e,index:t+1,queue:n.map(e=>e.id)},e.id))})]}),z===`Worldwide`&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(_,{title:`Top 20 worldwide right now`}),(0,k.jsx)(`div`,{children:(H.data??[]).map((e,t,n)=>(0,k.jsx)(o,{song:e,index:t+1,queue:n.map(e=>e.id)},e.id))})]}),W.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(_,{title:`Music Moments`}),(0,k.jsx)(`div`,{className:`space-y-4`,children:W.map(e=>(0,k.jsx)(p,{m:e},e.id))})]})]})}export{L as component};
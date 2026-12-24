import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{B as t,It as n,U as r,Z as i,_ as a,_t as o,a as s,c,et as l,ln as u,m as d,rt as f,s as p,ut as m}from"./music-BLVe8YTA.js";import{t as h}from"./useQuery-DaqaePST.js";var g=l(`clock`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]),_=e(u()),v=n(),y=[`All`,`Songs`],b=[`Old Hit Songs`,`80s Ilaiyaraaja Golden Hits`,`SPB Evergreen Classics`,`Kishore Kumar Hits`,`90s Bollywood Romantic`,`Lata Mangeshkar & Rafi`,`90s Tamil Hits`,`Retro Classics & Melodies`,`All-Time Greatest Hits`,`2000s Nostalgia Songs`,`Malayalam Old Classics`,`Telugu Retro Hits`,`Tamil hits`,`Lo-Fi`];
function dedupeSearchList(arr) {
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

function x(){let e=f(),[n,l]=(0,_.useState)(``),[u,x]=(0,_.useState)(`All`),S=t=>{let n=t.trim();n&&e.set(`recentSearches`,e=>[n,...e.filter(e=>e.toLowerCase()!==n.toLowerCase())].slice(0,8))},C=e=>{l(e),S(e)},w=n.trim()?!0:null,T=(0,_.useDeferredValue)(n),E=h(m(T)),D=(E.data?.length??0)+ +!!E.isFetching+0+0,O=e=>u===`All`||u===e;return(0,v.jsxs)(`div`,{children:[(0,v.jsxs)(`div`,{className:`sticky top-0 z-30 bg-background/85 px-4 pb-3 pt-4 backdrop-blur-xl`,children:[(0,v.jsx)(`h1`,{className:`mb-3 text-2xl font-extrabold`,children:`Search`}),(0,v.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),S(n)},className:`relative`,role:`search`,children:[(0,v.jsx)(r,{className:`pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`}),(0,v.jsx)(`label`,{htmlFor:`q`,className:`sr-only`,children:`Search`}),(0,v.jsx)(`input`,{id:`q`,value:n,onChange:e=>l(e.target.value),onBlur:()=>S(n),placeholder:`Search songs, artists, movies or albums`,className:`h-12 w-full rounded-2xl border border-input bg-surface pl-11 pr-11 text-sm outline-none focus:border-ring`}),n&&(0,v.jsx)(`button`,{type:`button`,"aria-label":`Clear search`,onClick:()=>l(``),className:`absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full hover:bg-accent`,children:(0,v.jsx)(t,{className:`h-4 w-4`})})]})]}),(0,v.jsx)(s,{items:y,value:u,onChange:x}),w?(0,v.jsxs)(v.Fragment,{children:[O(`All`)&&(0,v.jsx)(`div`,{className:`imx-mount`,"data-q":T,ref:el=>{el&&window.__imx&&window.__imx.mountSearch(el,T)}},`imx-search`),D===0?(0,v.jsx)(`div`,{className:`mt-8`,children:(0,v.jsx)(p,{icon:(0,v.jsx)(r,{className:`h-5 w-5`}),title:`No results for “${n}”`,text:`Try a different song, artist or mood.`,action:(0,v.jsx)(`button`,{onClick:()=>l(``),className:`rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background`,children:`Clear search`})})}):(0,v.jsxs)(`div`,{children:[O(`Songs`)&&(E.data?.length??0)>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(d,{title:`Songs worldwide`}),(0,v.jsx)(`div`,{children:dedupeSearchList(E.data).map((e,t,n)=>(0,v.jsx)(a,{song:e,queue:n.map(e=>e.id)},e.id))})]}),O(`Songs`)&&E.isFetching&&(0,v.jsxs)(`div`,{className:`px-4 pt-3`,children:[(0,v.jsx)(`p`,{className:`text-xs font-medium text-muted-foreground mb-3`,children:`Searching...`}),Array.from({length:6}).map((e,t)=>(0,v.jsxs)(`div`,{className:`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl py-2`,children:[(0,v.jsx)(`div`,{className:`h-12 w-12 shrink-0 skeleton-shimmer rounded-lg`}),(0,v.jsxs)(`div`,{className:`min-w-0 flex flex-col gap-1.5`,children:[(0,v.jsx)(`div`,{className:`h-3.5 w-3/4 max-w-[180px] skeleton-shimmer rounded-md`}),(0,v.jsx)(`div`,{className:`h-2.5 w-1/2 max-w-[110px] skeleton-shimmer rounded-md`})]}),(0,v.jsx)(`div`,{className:`h-3 w-8 skeleton-shimmer rounded-md`})]},t))]})]})]}):(0,v.jsxs)(`div`,{children:[e.recentSearches.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(d,{title:`Recent searches`,action:(0,v.jsx)(`button`,{onClick:()=>e.set(`recentSearches`,[]),className:`text-xs text-muted-foreground hover:text-foreground`,children:`Clear`})}),(0,v.jsx)(`div`,{className:`px-4`,children:e.recentSearches.map(n=>(0,v.jsxs)(`div`,{className:`flex items-center gap-3 py-1.5`,children:[(0,v.jsx)(g,{className:`h-4 w-4 text-muted-foreground`}),(0,v.jsx)(`button`,{onClick:()=>l(n),className:`flex-1 truncate text-left text-sm`,children:n}),(0,v.jsx)(`button`,{"aria-label":`Remove ${n}`,onClick:()=>e.set(`recentSearches`,e=>e.filter(e=>e!==n)),className:`grid h-8 w-8 place-items-center rounded-full hover:bg-accent`,children:(0,v.jsx)(t,{className:`h-4 w-4`})})]},n))})]}),(0,v.jsxs)(`div`,{className:`px-4 mb-4 mt-2 space-y-3`,children:[
  (0,v.jsxs)(`div`,{
    onClick:()=>window.__im_openSoundMap&&window.__im_openSoundMap("India"),
    className:`im-sound-map-card group cursor-pointer active:scale-[0.99] transition shadow-lg`,
    children:[
      (0,v.jsxs)(`div`,{className:`flex items-center justify-between mb-1.5`,children:[
        (0,v.jsx)(`span`,{className:`text-[10px] font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/15 px-2 py-0.5 rounded-full border border-brand-orange/25`,children:`REGIONAL SOUNDS`}),
        (0,v.jsx)(`span`,{className:`text-xs text-brand-orange font-semibold`,children:`Open`})
      ]}),
      (0,v.jsx)(`h3`,{className:`text-lg font-extrabold text-white mb-0.5`,children:`Discover Music by Region`}),
      (0,v.jsx)(`p`,{className:`text-xs text-zinc-400`,children:`Discover music, artists and trends from every corner of the world.`}),
      (0,v.jsx)(`div`,{className:`flex gap-1.5 mt-3 overflow-x-auto pb-1`,children:[
        `India`,`USA`,`UK`,`Korea`,`Japan`,`Nigeria`,`Brazil`,`Spain`
      ].map(c=>(0,v.jsx)(`span`,{className:`text-[11px] font-medium bg-white/10 px-2.5 py-1 rounded-full text-zinc-300 shrink-0`,children:c},c))})
    ]
  }),
  (0,v.jsxs)(`div`,{
    onClick:()=>window.__im_openMoodToMusicModal&&window.__im_openMoodToMusicModal(),
    className:`rounded-2xl border border-brand-orange/30 bg-gradient-to-r from-brand-orange/15 via-pink-500/10 to-transparent p-3.5 cursor-pointer active:scale-[0.99] transition flex items-center justify-between gap-3 shadow-sm`,
    children:[
      (0,v.jsxs)(`div`,{className:`min-w-0`,children:[
        (0,v.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[
          (0,v.jsx)(`span`,{className:`text-brand-orange`,children:(0,v.jsxs)(`svg`,{width:20,height:20,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:1.75,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,className:`shrink-0`,children:[(0,v.jsx)(`path`,{d:`M12 3l1.9 5.8L20 10l-5 3.6 1.5 6.4-4.5-3.4-4.5 3.4L9 13.6 4 10l6.1-1.2z`})]})}),
          (0,v.jsx)(`span`,{className:`text-sm font-bold text-foreground`,children:`Mood Mix`})
        ]}),
        (0,v.jsx)(`p`,{className:`text-xs text-muted-foreground mt-0.5 truncate`,children:`Tell us how you feel and get a matching playlist.`})
      ]}),
      (0,v.jsx)(`span`,{className:`text-xs font-bold text-brand-orange shrink-0 bg-brand-orange/15 px-3 py-1 rounded-full border border-brand-orange/30`,children:`Try it`})
    ]
  })
]}),(0,v.jsx)(d,{title:`Browse by Genre`}),(0,v.jsx)(`div`,{className:`grid grid-cols-2 gap-3 px-4 sm:grid-cols-4`,children:o.map(e=>(0,v.jsx)(c,{...e},e.id))}),(0,v.jsx)(d,{title:`Trending now`}),(0,v.jsx)(`div`,{className:`space-y-2 px-4`,children:b.map(e=>(0,v.jsxs)(`button`,{onClick:()=>C(e),className:`flex w-full items-center gap-3 rounded-xl bg-surface px-4 py-3 text-left text-sm hover:bg-surface-2`,children:[(0,v.jsx)(r,{className:`h-4 w-4 text-muted-foreground`}),(0,v.jsx)(`span`,{className:`flex-1`,children:e}),(0,v.jsx)(i,{className:`h-4 w-4 text-muted-foreground`})]},e))}),(0,v.jsx)(`p`,{className:`mt-6 px-4 text-[11px] text-muted-foreground`,children:`Find full-length songs in every language.`})]})]})}export{x as component};
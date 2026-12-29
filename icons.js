// Strichsymbole im Stil der Zeichnung, 24er Raster, Farbe vom Text
const Icon=(()=>{const D={
 back:'M15 4l-8 8 8 8',x:'M6 6l12 12M18 6L6 18',ok:'M4 13l5 5L20 6',plus:'M12 4v16M4 12h16',minus:'M4 12h16',
 fit:'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5',lupe:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.3 15.3L21 21',
 undo:'M8 4L3.5 8.5 8 13M3.5 8.5H15a5.5 5.5 0 0 1 0 11h-5',del:'M8.5 5.5H22v13H8.5L2.5 12zM12.5 9.5l5 5M17.5 9.5l-5 5',skip:'M4 6l7 6-7 6M12 6l7 6-7 6M21 6v12',
 mess:'M3 5v14M21 5v14M3 12h18M1.2 13.8l3.600-3.600M19.200 13.800l3.600-3.600',check:'M4 4h16v16H4zM8 12.5l3 3 5.5-7',open:'M2 20h3V4M5 4a16 16 0 0 1 16 16M19 20h3',room:'M4 4h9v6h7v10H4z',
 tuer:'M1 19h4V6M5 6a13 13 0 0 1 13 13M18 19h5',fenster:'M1 8h4v8H1M23 8h-4v8h4M5 8h14M5 12h14M5 16h14',durch:'M1 8h5v8H1M23 8h-5v8h5M8 8h2M12 8h1M15 8h1M8 16h2M12 16h1M15 16h1',traeger:'M3 7h18v10H3zM6 17L13 7M11 17l7-10M3 13l4-6',
 h:'M3 12h18M6 9v6M18 9v6',v:'M12 3v18M9 6h6M9 18h6',l:'M3 21L21 3M6 16.5a1.5 1.5 0 1 0 .1 0M12 10.5a1.5 1.5 0 1 0 .1 0M18 4.500a1.500 1.500 0 1 0 .1 0',
 ang:'M5 3v16h16M5 12h7v7',ins:'M2 19h6M12 19h10M10 17a2 2 0 1 0 .1 0M10 4v8M6 8h8',trash:'M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5',
 areas:'M3 4h18v16H3zM11 4v3M11 9v2M11 13v2M11 17v3',cut:'M4 4h16v16H4zM12 2v4M12 8v2M12 12v2M12 16v2M12 20v2',rules:'M4 20V4l16 16zM8 16v-4l4 4z',more:'M5 12h.1M12 12h.1M19 12h.1',
 list:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',edit:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',hoch:'M4 3h16M4 21h16M12 5v14M9 8l3-3 3 3M9 16l3 3 3-3',export:'M12 15V3M8 7l4-4 4 4M5 12v9h14v-9',side:'M12 3v18M9 8H3v8h6M15 8h6v8h-6M5 12h3M16 12h3',abc:'M3 18L7 6l4 12M4.500 14h5M14 6v12h3a3 3 0 0 0 0-6h-3M14 12h2.500a3 3 0 0 0 0-6H14',
 import:'M12 3v12M8 11l4 4 4-4M5 12v9h14v-9',
 move:'M3 6h7l2 3h9v11H3zM9 14.500h7M13 11.500l3 3-3 3',folder:'M3 5h7l2 3h9v12H3z',alert:'M12 3L22 21H2zM12 10v5M12 18v.1',clock:'M3 12h4M10 12h4M17 12h4M3 8v8M21 8v8',
 treppe:'M3 3h18v18H3zM12 9v12M3 9h18M3 13h18M3 17h18',
 schraege:'M3 21V13L13 4h8v17zM3 13h4M13 4v3M13 10v3M13 16v3',haus:'M3 21V10l9-7 9 7v11zM3 15h18M12 15v6M9 15v-4h6v4',join:'M2 5h7v14H2M22 5h-7v14h7M9 12h6',stock:'M4 8l8-4 8 4-8 4zM4 13l8 4 8-4M4 17.500l8 4 8-4',ghost:'M3 3h12v12H3zM9 18v3h12V9h-3',
 dose:'M3 21h18M5 21a7 7 0 0 1 14 0M12 14V5M7 5h10',schalter:'M12 14.500a3 3 0 1 0 .1 0M14 15L20 5l-4-2',heiz:'M3 7h18v11H3zM7.500 7v11M12 7v11M16.500 7v11M6 18v3M18 18v3',geraet:'M4 3h16v18H4zM4 9h16M8 6h.1M12 12.500a3 3 0 1 0 .1 0',
 dreh:'M20 5v5h-5M20 10a8.500 8.500 0 1 0 .5 5',spiegel:'M12 3v3M12 9v3M12 15v3M9 7L3 17h6zM15 7l6 10h-6z',
 notiz:'M3 4h18v12H11l-5 5v-5H3zM7 8.500h10M7 12h6',
 verlauf:'M4 5v5h5M4.500 10a8.500 8.500 0 1 1-.5 4M12 7.500V13l4 2',
 gleich:'M3 7h18M3 17h18M11 4l2 6M10 14l2 6M12.500 14l2 6',
 ziel:'M12 6a6 6 0 1 0 .1 0M12 2v6M12 16v6M2 12h6M16 12h6',
 mit:'M12 2l3.500 7h-7zM5 13a7.500 7.500 0 1 0 14 0M12 12v4',
 rect:'M3 6h18v12H3z',ell:'M4 4h8v7h8v9H4z',nische:'M3 5h18v14h-6v-4H9v4H3z',schraeg:'M3 5h12l6 6v8H3z'};
return(n,s=22)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='more'?3.2:1.7}" stroke-linecap="${n==='more'?'round':'square'}" stroke-linejoin="miter" aria-hidden="true"><path d="${D[n]}"/></svg>`})();

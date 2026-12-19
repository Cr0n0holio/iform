// iForm: egna ikoner. Alla ritas med samma linjestil (24x24, streck 2).
const IC={
 home:'<path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
 body:'<circle cx="12" cy="4.3" r="2"/><path d="M5 8.6c2.5.8 4.8 1.2 7 1.2s4.5-.4 7-1.2M12 9.8v5M12 14.8 9.2 21M12 14.8l2.8 6.2"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 pass:'<rect x="5" y="4.5" width="14" height="16.5" rx="2.5"/><path d="M9 4.5v-.7c0-.7.6-1.3 1.3-1.3h3.4c.7 0 1.3.6 1.3 1.3v.7M8.5 10.6l1.2 1.2 2.3-2.4M14.2 11.1h1.8M8.5 15.8l1.2 1.2 2.3-2.4M14.2 16.3h1.8"/>',
 hist:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17.2h2"/>',
 strength:'<path d="M6.5 7.5v9M17.5 7.5v9M3.5 10v4M20.5 10v4M6.5 12h11"/>',
 mobility:'<circle cx="12" cy="4.8" r="2"/><path d="M12 8v5.5M6 11l6 2.5 6-2.5M4 19.5c2.5-2.2 5-3 8-3s5.5.8 8 3"/>',
 balance:'<circle cx="12" cy="4" r="1.9"/><path d="M12 6.6v7.4M12 14v7M12 14l5.6 1.6M5.5 9.6 12 8.6l6.5 1"/>',
 cardio:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/><path d="M7 12.6h2.4l1.5-2.4 2 4 1.5-1.6H17"/>',
 timer:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.8M9.5 2.5h5M18.4 6.6l1.3-1.3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 rest:'<path d="M9 6.5v11M15 6.5v11"/>',
 again:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4v4h4"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
 save:'<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
 load:'<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 19.5h14"/>',
 // knappar
 play:'<path d="M8 5.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L9.2 5.1A.8.8 0 0 0 8 5.8z" fill="currentColor"/>',
 pause:'<path d="M8.5 6v12M15.5 6v12" stroke-width="3.2"/>',
 chev:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
 up:'<path d="m6 14.5 6-6 6 6"/>',
 down:'<path d="m6 9.5 6 6 6-6"/>',
 x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 starOn:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="currentColor"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" fill="currentColor"/>',
 share:'<path d="M12 14.5V3.5M8 7.5l4-4 4 4M8.5 10.5H7A1.5 1.5 0 0 0 5.5 12v7A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1.5"/>',
 // utrustning (hantlar använder "strength")
 kettlebell:'<path d="M9 10.2V8a3 3 0 0 1 6 0v2.2"/><path d="M7.4 10.2h9.2a6 6 0 0 1-.9 9.3H8.3a6 6 0 0 1-.9-9.3z"/>',
 band:'<path d="M4.5 17.5c2.5 0 3-11 6-11s3 11 6 11c1.6 0 2.3-2.3 3-4.5"/><path d="M3 15.5v4M21 10.5v4"/>',
 miniband:'<ellipse cx="12" cy="12" rx="8.5" ry="5"/><ellipse cx="12" cy="12" rx="5" ry="2.2"/>',
 pullup:'<path d="M3 5h18M7 3v4M17 3v4"/><circle cx="12" cy="11.2" r="1.8"/><path d="M9.3 5 10.6 9M14.7 5l-1.3 4M12 13v4.5M10 21l2-3.5 2 3.5"/>',
 bench:'<rect x="3.5" y="9" width="17" height="3.5" rx="1.2"/><path d="M7 12.5V18M17 12.5V18M5 18h4M15 18h4"/>',
 rope:'<rect x="4.5" y="3" width="3" height="6.5" rx="1.5"/><rect x="16.5" y="3" width="3" height="6.5" rx="1.5"/><path d="M6 9.5v1.5c0 9 12 9 12 0V9.5"/>',
 roller:'<ellipse cx="6.5" cy="12" rx="2.7" ry="5.5"/><path d="M6.5 6.5h11c1.5 0 2.7 2.5 2.7 5.5s-1.2 5.5-2.7 5.5h-11"/>',
 chair:'<path d="M7 3.5V20.5M7 12.5h10.5v8M7 16.5h10.5"/>',
 ball:'<circle cx="12" cy="12" r="8.5"/><path d="M8 8.2a5.5 5.5 0 0 1 3.5-2"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const ICON={strength:ic("strength"),mobility:ic("mobility"),balance:ic("balance"),cardio:ic("cardio")};

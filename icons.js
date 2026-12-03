/* Drawn SVG icons replacing emoji (MutationObserver swaps emoji characters for inline SVG) */
(function(){
var P={
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',
dumb:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
note:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
ball:'<circle cx="12" cy="12" r="9"/><path d="M12 8l4 3-1.5 4.5h-5L8 11z"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
band:'<rect x="2" y="9" width="20" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M10 10l4 4"/>',
medal:'<circle cx="12" cy="15" r="5"/><path d="M8 3l4 6 4-6M12 13v4"/>',
link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
text:'<path d="M5 19L12 4l7 15M8 14h8"/>',
check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
home:'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
wrench:'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9z"/>',
warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/>',
pin:'<path d="M9 3h6l-1 6 3 3H7l3-3zM12 12v9"/>',
q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h0"/>',
pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
arrow:'<path d="M7 17L17 7M9 7h8v8"/>',
flask:'<path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/><path d="M7 15h10"/>',
half:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/>'
};
var M={'\u{1F4DA}':'book','\u{1F4D6}':'book','\u{1F3A5}':'video','\u{1F9EE}':'calc','\u{1F3CB}':'dumb','\u{1F4DD}':'note','\u26BD':'ball','\u{1F4C8}':'chart','\u{1FA79}':'band','\u{1F3C5}':'medal','\u{1F517}':'link','\u{1F916}':'chat','\u{1F524}':'text','\u2705':'check','\u{1F512}':'lock','\u{1F3AF}':'target','\u{1F3E0}':'home','\u{1F6E0}':'wrench','\u26A0':'warn','\u{1F4CC}':'pin','\u2753':'q','\u270D':'pen','\u274C':'x','\u{1F393}':'cap','\u2197':'arrow','\u{1F9EA}':'flask','\u{1F313}':'half'};
var rx=/(\u{1F4DA}|\u{1F4D6}|\u{1F3A5}|\u{1F9EE}|\u{1F3CB}|\u{1F4DD}|\u26BD|\u{1F4C8}|\u{1FA79}|\u{1F3C5}|\u{1F517}|\u{1F916}|\u{1F524}|\u2705|\u{1F512}|\u{1F3AF}|\u{1F3E0}|\u{1F6E0}|\u26A0|\u{1F4CC}|\u2753|\u270D|\u274C|\u{1F393}|\u2197|\u{1F9EA}|\u{1F313})[\uFE0F]?/gu;
function svg(n){return '<svg class="ic" viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}
var busy=false;
function fix(root){if(busy)return;busy=true;try{
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),a=[],n;
while((n=w.nextNode())){if(rx.test(n.nodeValue)){a.push(n)}rx.lastIndex=0}
a.forEach(function(t){var s=document.createElement('span');s.innerHTML=t.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(rx,function(m,c){return svg(M[c])});t.parentNode.replaceChild(s,t)});
}finally{busy=false}}
new MutationObserver(function(){fix(document.body)}).observe(document.body,{childList:true,subtree:true,characterData:true});
fix(document.body);
})();

(()=>{
const sheet=new CSSStyleSheet();sheet.replaceSync(`
.container{background:linear-gradient(135deg,#49322f 0%,#2e272e 55%,#222732 100%)!important;box-shadow:4px 5px 10px rgba(7,10,16,0.58),-1px -1px 4px rgba(244,168,128,0.10),inset 1px 1px 1px rgba(255,212,188,0.25),inset -1px -2px 3px rgba(9,13,20,0.55);border:1px solid rgba(246,200,176,0.18);border-radius:14px;color:#cdc0b9;transition:transform .15s,box-shadow .18s,background .18s,border-color .18s}
.container:before{opacity:0!important}
:host(:is([data-state="on"],[data-state="open"],[data-state="playing"],[data-state="cleaning"],[data-state="unlocked"])) .container{background:linear-gradient(135deg,#a2e4ff 0%,#58c6fb 52%,#2897d8 100%)!important;border-color:rgba(220,247,255,0.74);color:#082030!important;box-shadow:4px 6px 14px rgba(6,12,20,0.62),0 0 16px rgba(103,208,255,0.36),inset 1px 1px 1px rgba(236,252,255,0.80),inset -1px -2px 3px rgba(14,78,124,0.52);animation:nw-on .32s ease-out}
:host(:is([data-state="unavailable"],[data-state="unknown"])) .container{background:linear-gradient(135deg,#242026 0%,#1c1e25 100%)!important;border:1px dashed rgba(210,198,191,0.22);color:#6e6566!important;box-shadow:inset 2px 2px 5px rgba(6,8,14,0.55),inset -1px -1px 1px rgba(236,196,176,0.06)}
:host([interactive]) .container:active{transform:translateY(1.5px);box-shadow:inset 3px 4px 9px rgba(6,9,15,0.76),inset -1px -1px 2px rgba(244,192,168,0.14)}
@keyframes nw-on{0%{scale:.92}65%{scale:1.05}100%{scale:1}}
@media(prefers-reduced-motion:reduce){.container{animation:none!important;transition:none!important}}
`);
customElements.whenDefined('ha-tile-icon').then(()=>{
 const proto=customElements.get('ha-tile-icon').prototype,old=proto.updated;
 function decorate(e){if(!e.shadowRoot)return;let host=e,inside=false;while(host){if(host.localName==='hui-root'){inside=true;break;}host=host.parentElement||host.getRootNode()?.host;}
 const sheets=e.shadowRoot.adoptedStyleSheets.filter(s=>s!==sheet);
 e.shadowRoot.adoptedStyleSheets=nw.active()&&inside?[...sheets,sheet]:sheets;}
 proto.updated=function(...args){const result=old?.apply(this,args);decorate(this);return result;};
 const scan=r=>{for(const e of r.querySelectorAll('*')){if(e.localName==='ha-tile-icon')decorate(e);if(e.shadowRoot)scan(e.shadowRoot);}};scan(document);
});})();

(()=>{
const sheet=new CSSStyleSheet();sheet.replaceSync(`
ha-card{overflow:visible;transition:box-shadow .18s,transform .16s,border-color .18s}
ha-tile-icon{--tile-icon-border-radius:14px}
ha-card.active,:host(:has(ha-tile-icon:is([data-state="on"],[data-state="open"],[data-state="playing"],[data-state="cleaning"],[data-state="unlocked"]))) ha-card{background:radial-gradient(circle at 28px 50%,rgba(103,208,255,0.18) 0%,rgba(103,208,255,0.05) 34%,transparent 62%),linear-gradient(125deg,#422d2b 0%,#2f2730 50%,#222b37 100%)!important;border-color:rgba(114,212,255,0.42)!important;box-shadow:10px 14px 26px rgba(6,9,15,0.72),0 0 22px rgba(103,208,255,0.13),inset 1px 1px 1px rgba(188,236,255,0.36),inset -1px -2px 3px rgba(10,15,24,0.62)!important}
ha-card:active{transform:translateY(1.5px) scale(.988);box-shadow:inset 3px 4px 9px rgba(6,9,15,0.76),inset -1px -1px 2px rgba(244,192,168,0.14)!important}
@media(prefers-reduced-motion:reduce){ha-card{animation:none!important;transition:none!important}ha-card:active{transform:none!important}}
`);
customElements.whenDefined('hui-tile-card').then(()=>{
 const proto=customElements.get('hui-tile-card').prototype,old=proto.updated;
 function decorate(e){if(!e.shadowRoot)return;let host=e,inside=false;while(host){if(host.localName==='hui-root'){inside=true;break;}host=host.parentElement||host.getRootNode()?.host;}
 const sheets=e.shadowRoot.adoptedStyleSheets.filter(s=>s!==sheet);
 e.shadowRoot.adoptedStyleSheets=nw.active()&&inside?[...sheets,sheet]:sheets;}
 proto.updated=function(...args){const result=old?.apply(this,args);decorate(this);return result;};
 const scan=r=>{for(const e of r.querySelectorAll('*')){if(e.localName==='hui-tile-card')decorate(e);if(e.shadowRoot)scan(e.shadowRoot);}};scan(document);
});})();

// Standard button cards use the same raised Afterglow icon housing.
nwDecorate('hui-button-card', "ha-state-icon{padding:10px;border-radius:16px;background:linear-gradient(135deg,#49322f 0%,#2e272e 55%,#222732 100%);border:1px solid rgba(246,200,176,0.18);color:#cdc0b9;box-shadow:4px 5px 10px rgba(7,10,16,0.58),-1px -1px 4px rgba(244,168,128,0.10),inset 1px 1px 1px rgba(255,212,188,0.25),inset -1px -2px 3px rgba(9,13,20,0.55)}ha-state-icon[data-state=\"on\"]{background:linear-gradient(135deg,#a2e4ff 0%,#58c6fb 52%,#2897d8 100%);border-color:rgba(220,247,255,0.74);color:#082030;box-shadow:4px 6px 14px rgba(6,12,20,0.62),0 0 16px rgba(103,208,255,0.36),inset 1px 1px 1px rgba(236,252,255,0.80),inset -1px -2px 3px rgba(14,78,124,0.52)}ha-card:active{transform:translateY(1.5px) scale(.97);box-shadow:inset 3px 4px 9px rgba(6,9,15,0.76),inset -1px -1px 2px rgba(244,192,168,0.14)}@media(prefers-reduced-motion:reduce){ha-card{transform:none!important}}");

// Native sensor cards use Sunset Apricot for line graphs and fills.
nwDecorate('hui-sensor-card', ":host{--accent-color:#f39b60}hui-graph-base{filter:drop-shadow(0 1px 4px rgba(243,155,96,0.24))}");

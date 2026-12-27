(()=>{
const sheet=new CSSStyleSheet();sheet.replaceSync(`
:host{--control-slider-thickness:44px!important;--control-slider-border-radius:999px!important}
.container{--handle-size:24px!important;--handle-margin:8px!important}
.slider{border:1px solid rgba(236,196,176,0.15);box-sizing:border-box;background:#181c23;box-shadow:inset 3px 4px 9px rgba(5,8,14,0.74),inset -1px -1px 2px rgba(244,192,168,0.09)}
.slider .slider-track-background{opacity:1;background:repeating-linear-gradient(90deg,transparent 0,transparent calc(10% - 1px),rgba(236,196,176,0.08) calc(10% - 1px),rgba(236,196,176,0.08) 10%),linear-gradient(180deg,#151920 0%,#211d23 100%)!important;inset:0;box-shadow:none;border:0}
:host([vertical]) .slider .slider-track-background{background:repeating-linear-gradient(0deg,transparent 0,transparent calc(10% - 1px),rgba(236,196,176,0.08) calc(10% - 1px),rgba(236,196,176,0.08) 10%),linear-gradient(90deg,#151920 0%,#211d23 100%)!important}
.slider .slider-track-bar{background:linear-gradient(90deg,#5c3a3a 0%,#31698e 48%,#58c6fb 86%,#88dcff 100%)!important;box-shadow:inset 0 1px 1px rgba(224,248,255,0.55),0 0 12px rgba(103,208,255,0.24);transition:transform .18s ease-out}
:host([vertical]) .slider .slider-track-bar{background:linear-gradient(0deg,#5c3a3a 0%,#31698e 48%,#58c6fb 86%,#88dcff 100%)!important}
.slider .slider-track-bar:after{height:24px!important;width:24px!important;border-radius:50%!important;background:radial-gradient(circle at 32% 28%,#ffffff 0%,#d4f3ff 50%,#7ad1ff 100%);box-shadow:0 2px 6px rgba(6,18,30,0.58),0 0 10px rgba(136,220,255,0.50),inset 1px 1px 2px #ffffff;transition:scale .18s ease-out}
.pressed .slider-track-bar{transition:none}
.pressed .slider-track-bar:after{scale:1.08}
.tooltip{background:linear-gradient(135deg,#3c2826 0%,#1f252f 100%);border:1px solid rgba(114,212,255,0.42);color:#f8f3ef;font-weight:500;box-shadow:0 5px 14px rgba(6,9,15,0.68)}
.slider:focus-visible{outline:2px solid #67d0ff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.slider-track-bar,.slider-track-bar:after,.tooltip{transition:none!important}.pressed .slider-track-bar:after{scale:1}}
.container .tooltip{border-radius:16px 16px 5px 16px;padding:7px 10px;min-width:28px;background:linear-gradient(135deg,#422d2b 0%,#222b37 100%);box-shadow:0 5px 14px rgba(6,9,15,0.7),inset 0 1px rgba(188,236,255,0.36);font-family:var(--primary-font-family,Roboto,sans-serif);font-variant-numeric:tabular-nums}
/* Prevent sticky hover from showing a minimum-value bubble while idle. */
.container:not(.pressed):not(:has(.slider:focus-visible)) .tooltip{opacity:0!important;visibility:hidden!important}
`);
customElements.whenDefined('ha-control-slider').then(()=>{
 const proto=customElements.get('ha-control-slider').prototype,old=proto.updated;
 function decorate(e){if(!e.shadowRoot)return;let host=e,inside=false;while(host){if(host.localName==='hui-root'){inside=true;break;}host=host.parentElement||host.getRootNode()?.host;}
 const sheets=e.shadowRoot.adoptedStyleSheets.filter(s=>s!==sheet);
 e.shadowRoot.adoptedStyleSheets=nw.active()&&inside?[...sheets,sheet]:sheets;}
 proto.updated=function(...args){const result=old?.apply(this,args);decorate(this);return result;};
 const scan=r=>{for(const e of r.querySelectorAll('*')){if(e.localName==='ha-control-slider')decorate(e);if(e.shadowRoot)scan(e.shadowRoot);}};scan(document);
});})();

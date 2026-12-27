(()=>{
const sheet=new CSSStyleSheet();sheet.replaceSync(`/* Afterglow sculpted toggle control */
:host{--control-switch-thickness:44px!important;--control-switch-min-touch-size:44px!important;--nw-toggle-width:112px;max-width:var(--nw-toggle-width);margin-left:auto;--control-switch-border-radius:24px!important}
.switch{padding:4px;border:1px solid rgba(236,196,176,0.16);box-shadow:inset 3px 4px 8px rgba(5,8,14,0.72),inset -1px -1px 2px rgba(244,192,168,0.10);isolation:isolate;transition:border-color .2s,box-shadow .2s}
.switch .background{opacity:1!important;overflow:hidden;background:linear-gradient(145deg,#171b22 0%,#241f25 100%)!important;box-shadow:inset 3px 4px 8px rgba(5,8,14,0.72)}
.background:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#275878 0%,#2b7da8 52%,#48b8f0 100%);clip-path:circle(0% at 17% 50%);transition:clip-path .45s cubic-bezier(.4,0,.2,1)}
.switch:after{content:"OFF";position:absolute;right:18px;top:50%;translate:0 -50%;color:#d2c6bf;font:500 11px/1 var(--ha-font-family-body,Roboto,sans-serif);letter-spacing:.04em;pointer-events:none;z-index:1}
.switch .button{position:absolute;left:4px;top:4px;width:34px!important;height:34px!important;border-radius:50%!important;background:radial-gradient(circle at 32% 28%,#efe5df 0%,#bfb1aa 58%,#887a75 100%)!important;box-shadow:0 3px 7px rgba(5,8,14,0.65),inset 1px 1px 1px rgba(255,255,255,0.60);transition:transform .38s cubic-bezier(.3,0.7,0.2,1),box-shadow .25s,scale .15s!important;transform:translateX(0)!important;z-index:2}
.button ha-svg-icon{display:none}
.switch[checked]{border-color:rgba(132,216,255,0.48);box-shadow:inset 2px 3px 6px rgba(6,24,38,0.55),0 0 14px rgba(103,208,255,0.22)}
.switch[checked] .background:before{clip-path:circle(130% at 83% 50%)}
.switch[checked]:after{content:"ON";right:auto;left:19px;color:#f8f3ef}
.switch[checked] .button{transform:translateX(68px)!important;background:radial-gradient(circle at 32% 28%,#ffffff 0%,#c8f0ff 52%,#6ecbff 100%)!important;box-shadow:0 3px 8px rgba(6,20,32,0.60),0 0 12px rgba(103,208,255,0.55),inset 1px 1px 2px #ffffff}
@media(hover:hover) and (pointer:fine){.switch:not([disabled]):hover{border-color:rgba(244,196,172,0.34)}.switch:not([disabled]):hover .button{scale:1.03}}
.switch:not([disabled]):active .button{scale:.94}
.switch:not([disabled]):focus-visible{outline:2px solid #67d0ff;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.switch,.switch .button,.background:before{transition:none!important}.switch:not([disabled]):hover .button,.switch:not([disabled]):active .button{scale:1}}
`);
customElements.whenDefined('ha-control-switch').then(()=>{
 const proto=customElements.get('ha-control-switch').prototype,old=proto.updated;
 function decorate(e){if(!e.shadowRoot)return;let host=e,inside=false;while(host){if(host.localName==='hui-root'){inside=true;break;}host=host.parentElement||host.getRootNode()?.host;}
 const sheets=e.shadowRoot.adoptedStyleSheets.filter(s=>s!==sheet);
 e.shadowRoot.adoptedStyleSheets=nw.active()&&inside?[...sheets,sheet]:sheets;}
 proto.updated=function(...args){const result=old?.apply(this,args);decorate(this);return result;};
 const scan=r=>{for(const e of r.querySelectorAll('*')){if(e.localName==='ha-control-switch')decorate(e);if(e.shadowRoot)scan(e.shadowRoot);}};scan(document);
});})();

// Compact entity-row switches using the Afterglow toggle palette.
nwDecorate('ha-switch', `
.switch{background:linear-gradient(145deg,#171b22 0%,#241f25 100%)!important;box-shadow:inset 2px 3px 6px rgba(5,8,14,0.72),inset -1px -1px 1px rgba(244,192,168,0.10);border:1px solid rgba(236,196,176,0.16)!important;transition:background .2s,box-shadow .2s,border-color .2s}
.checked .switch{background:linear-gradient(90deg,#275878 0%,#2b7da8 52%,#48b8f0 100%)!important;box-shadow:inset 2px 2px 4px rgba(6,24,38,0.55),0 0 10px rgba(103,208,255,0.22);border-color:rgba(132,216,255,0.48)!important}
.thumb{background:radial-gradient(circle at 32% 28%,#efe5df 0%,#bfb1aa 58%,#887a75 100%)!important;box-shadow:0 2px 5px rgba(5,8,14,0.65),inset 1px 1px 1px rgba(255,255,255,0.60);transition:translate .18s,box-shadow .18s}
.checked .thumb{background:radial-gradient(circle at 32% 28%,#ffffff 0%,#c8f0ff 52%,#6ecbff 100%)!important;box-shadow:0 2px 6px rgba(6,20,32,0.60),0 0 8px rgba(103,208,255,0.50),inset 1px 1px 1px #ffffff}
label:focus-within .switch{outline:2px solid #67d0ff;outline-offset:3px}
label:active .thumb{box-shadow:inset 1px 2px 4px rgba(6,9,15,0.6)}
@media(prefers-reduced-motion:reduce){.switch,.thumb{transition:none!important}}
`);

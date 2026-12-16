(function(){const s=window.INIT_FX?.preloader;if(!s?.enabled){document.documentElement.classList.remove("init-fx-preloading");return}const p="init_fx_preloader_seen";if(s.session_once)try{if(sessionStorage.getItem(p)==="1"){document.documentElement.classList.remove("init-fx-preloading");var l=document.getElementById("init-fx-preloader");l&&l.parentNode&&l.remove();var c=document.getElementById("init-fx-critical-preloader");c&&c.parentNode&&c.remove();return}sessionStorage.setItem(p,"1")}catch{}const o=s.style||"dot",m=s.bg||"#ffffff",b=t=>{if(!document.body){if(t.includes("#")){const e=t.replace("#","");if(e.length===6){const n=parseInt(e.substr(0,2),16),i=parseInt(e.substr(2,2),16),a=parseInt(e.substr(4,2),16);return(.299*n+.587*i+.114*a)/255<.5}}return!1}try{const e=document.createElement("div");e.style.color=t,e.style.position="absolute",e.style.visibility="hidden",document.body.appendChild(e);const n=getComputedStyle(e).color;document.body.removeChild(e);const i=n.match(/\d+/g);if(!i)return!1;const[a,y,v]=i.map(Number);return(.299*a+.587*y+.114*v)/255<.5}catch(e){return console.warn("isDark function failed:",e),!1}},u=m.indexOf("(")===-1?m.split(",").map(t=>t.trim()).filter(Boolean):[m],h=u.filter(t=>b(t)).length,r=h*2>=u.length&&h>0?"#ffffff":"#000000",g={dot:`
            #init-fx-preloader span {
                width: 10px;
                height: 10px;
                margin: 5px;
                background: ${r};
                border-radius: 50%;
                animation: dot-flash 1.2s infinite ease-in-out;
            }
            #init-fx-preloader span:nth-child(2) { animation-delay: 0.2s; }
            #init-fx-preloader span:nth-child(3) { animation-delay: 0.4s; }
            @keyframes dot-flash {
                0%, 80%, 100% { opacity: 0.3; transform: scale(0.9); }
                40% { opacity: 1; transform: scale(1.2); }
            }
        `,bar:`
            #init-fx-preloader .bar {
                width: 60%;
                height: 4px;
                background: rgba(${r==="#000000"?"0,0,0":"255,255,255"}, 0.2);
                position: relative;
                overflow: hidden;
                border-radius: 2px;
            }
            #init-fx-preloader .bar::after {
                content: "";
                position: absolute;
                left: -40%;
                width: 40%;
                height: 100%;
                background: ${r};
                animation: loading-bar 1.2s linear infinite;
            }
            @keyframes loading-bar {
                0% { left: -40%; }
                100% { left: 100%; }
            }
        `,logo:`
            #init-fx-preloader img {
                width: 100px;
                height: 100px;
                animation: pulse 1.5s infinite ease-in-out;
                filter: drop-shadow(0 0 2px rgba(0,0,0,0.2));
            }
            @keyframes pulse {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.2); opacity: 0.6; }
            }
        `,flower:`
            #init-fx-preloader .flower {
                width: 24px;
                height: 24px;
                background: ${r};
                border-radius: 50%;
                animation: flower-bloom 1.4s ease-in-out infinite;
            }
            @keyframes flower-bloom {
                0%, 100% { transform: scale(0.6); opacity: 0.4; }
                50% { transform: scale(1.4); opacity: 1; }
            }
        `,spinner:`
            #init-fx-preloader .spinner {
                width: 32px;
                height: 32px;
                border: 4px solid ${r};
                border-top-color: transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `,emoji:`
            #init-fx-preloader .emoji {
                font-size: 2.5rem;
                animation: bounce 1.2s ease-in-out infinite;
            }
            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-12px); }
            }
        `},f=document.createElement("style");f.id="init-fx-preloader-animations",f.textContent=g[o]||"",document.head.appendChild(f);function x(){let t=document.getElementById("init-fx-preloader");if(t?t.style.zIndex="999999999":(t=document.createElement("div"),t.id="init-fx-preloader",t.style.zIndex="999999999",document.body?document.body.appendChild(t):document.documentElement.appendChild(t)),t.innerHTML="",o==="dot")for(let e=0;e<3;e++)t.appendChild(document.createElement("span"));else if(o==="bar"){const e=document.createElement("div");e.className="bar",t.appendChild(e)}else if(o==="logo"){const e=document.querySelector('link[rel="apple-touch-icon"]')?.href||document.querySelector('link[rel="icon"][sizes="192x192"]')?.href||document.querySelector('link[rel="icon"]')?.href;if(e){const n=document.createElement("img");n.src=e,n.alt="Loading...",t.appendChild(n)}}else if(o==="flower"){const e=document.createElement("div");e.className="flower",t.appendChild(e)}else if(o==="spinner"){const e=document.createElement("div");e.className="spinner",t.appendChild(e)}else if(o==="emoji"){const e=document.createElement("div");e.className="emoji";const n=["😎","🚀","🌸","✨","💫"];e.textContent=n[Math.floor(Math.random()*n.length)],t.appendChild(e)}return t}function E(){const t=document.getElementById("init-fx-preloader"),e=document.getElementById("init-fx-preloader-animations"),n=document.getElementById("init-fx-critical-preloader");t&&(t.style.pointerEvents="none",t.style.transition="opacity 1.2s cubic-bezier(0.4, 0.0, 0.2, 1), transform 1.2s cubic-bezier(0.4, 0.0, 0.2, 1)",requestAnimationFrame(()=>{t.style.opacity="0",t.style.transform="scale(1.02)"}),setTimeout(()=>{document.documentElement.classList.remove("init-fx-preloading")},400),setTimeout(()=>{t&&t.parentNode&&(t.style.visibility="hidden",t.remove()),e&&e.parentNode&&e.remove(),n&&n.parentNode&&n.remove()},1300))}function d(){if(!document.body){setTimeout(d,10);return}const t=performance.now(),e=800;x();const n=()=>{const i=performance.now()-t,a=Math.max(500,e-i);setTimeout(E,a)};document.readyState==="complete"?n():window.addEventListener("load",n,{once:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d,{once:!0}):document.body?d():setTimeout(d,10)})();

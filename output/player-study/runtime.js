"use strict";(()=>{var u={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},B={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},an={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},Ld=Object.entries(an),n=Ld.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{}),yh={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},Qe=Ld.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{...yh}),og=Object.entries(Qe).reduce((t,[e,i])=>{let a=n[e];return a&&(t[i]=a),t},{userinactivechange:"userinactive"}),xd=Object.entries(n).reduce((t,[e,i])=>{let a=Qe[e];return a&&(t[i]=a),t},{userinactive:"userinactivechange"}),he={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},gt={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"};var Ro={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},ue={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},Te={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"};var Qd={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};function Rd(t){return t?.map(_h).join(" ")}function Fd(t){return t?.split(/\s+/).map(Uh)}function _h(t){if(t){let{id:e,width:i,height:a}=t;return[e,i,a].filter(o=>o!=null).join(":")}}function Uh(t){if(t){let[e,i,a]=t.split(":");return{id:e,width:+i,height:+a}}}function Od(t){return t?.map(Lh).join(" ")}function Kd(t){return t?.split(/\s+/).map(xh)}function Lh(t){if(t){let{id:e,kind:i,language:a,label:o}=t;return[e,i,a,o].filter(r=>r!=null).join(":")}}function xh(t){if(t){let[e,i,a,o]=t.split(":");return{id:e,kind:i,language:a,label:o}}}function Hd(t){return t.replace(/[-_]([a-z])/g,(e,i)=>i.toUpperCase())}function gi(t){return typeof t=="number"&&!Number.isNaN(t)&&Number.isFinite(t)}function Fo(t){return typeof t!="string"?!1:!isNaN(t)&&!isNaN(parseFloat(t))}var Oo=t=>new Promise(e=>setTimeout(e,t));var Nd={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."};var Gd,on={en:Nd},rn=((Gd=globalThis.navigator)==null?void 0:Gd.language)||"en",Yd=t=>{rn=t};var Qh=t=>{var e,i,a;let[o]=rn.split("-");return((e=on[rn])==null?void 0:e[t])||((i=on[o])==null?void 0:i[t])||((a=on.en)==null?void 0:a[t])||t},h=(t,e={})=>Qh(t).replace(/\{(\w+)\}/g,(i,a)=>a in e?String(e[a]):`{${a}}`);var Pd=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],Rh=(t,e)=>{let i=t===1?h(Pd[e].singular):h(Pd[e].plural);return`${t} ${i}`},Ft=t=>{if(!gi(t))return"";let e=Math.abs(t),i=e!==t,a=new Date(0,0,0,0,0,e,0),r=[a.getHours(),a.getMinutes(),a.getSeconds()].map((s,d)=>s&&Rh(s,d)).filter(s=>s).join(", ");return i?h("{time} remaining",{time:r}):r};function Se(t,e){let i=!1;t<0&&(i=!0,t=0-t),t=t<0?0:t;let a=Math.floor(t%60),o=Math.floor(t/60%60),r=Math.floor(t/3600),s=Math.floor(e/60%60),d=Math.floor(e/3600);return(isNaN(t)||t===1/0)&&(r=o=a="0"),r=r>0||d>0?r+":":"",o=((r||s>=10)&&o<10?"0"+o:o)+":",a=a<10?"0"+a:a,(i?"-":"")+r+o+a}var cg=Object.freeze({length:0,start(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var Ko=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},Ho=class extends Ko{},No=class extends Ho{constructor(){super(...arguments),this.role=null}},sn=class{observe(){}unobserve(){}disconnect(){}},Wd={createElement:function(){return new Ca.HTMLElement},createElementNS:function(){return new Ca.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(t){return!1}},Ca={ResizeObserver:sn,document:Wd,Node:Ho,Element:No,HTMLElement:class extends No{constructor(){super(...arguments),this.innerHTML=""}get content(){return new Ca.DocumentFragment}},DocumentFragment:class extends Ko{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(t){return null},setItem(t,e){},removeItem(t){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(t){return{matches:!1,media:t}},DOMParser:class{parseFromString(e,i){return{body:{textContent:e}}}}},Vd="global"in globalThis&&globalThis?.global===globalThis||typeof window>"u"||typeof window.customElements>"u",Jd=Object.keys(Ca).every(t=>t in globalThis),l=Vd&&!Jd?Ca:globalThis,O=Vd&&!Jd?Wd:globalThis.document;var qd=new WeakMap,nn=t=>{let e=qd.get(t);return e||qd.set(t,e=new Set),e},zd=new l.ResizeObserver(t=>{for(let e of t)for(let i of nn(e.target))i(e)});function lt(t,e){nn(t).add(e),zd.observe(t)}function dt(t,e){let i=nn(t);i.delete(e),i.size||zd.unobserve(t)}function P(t){let e={};for(let i of t)e[i.name]=i.value;return e}function G(t){var e;return(e=Go(t))!=null?e:Re(t,"media-controller")}function Go(t){var e;let{MEDIA_CONTROLLER:i}=B,a=t.getAttribute(i);if(a)return(e=Ot(t))==null?void 0:e.getElementById(a)}var Yo=(t,e,i=".value")=>{let a=t.querySelector(i);a&&(a.textContent=e)},Oh=(t,e)=>{let i=`slot[name="${e}"]`,a=t.shadowRoot.querySelector(i);return a?a.children:[]},Po=(t,e)=>Oh(t,e)[0],de=(t,e)=>!t||!e?!1:t?.contains(e)?!0:de(t,e.getRootNode().host),Re=(t,e)=>{if(!t)return null;let i=t.closest(e);return i||Re(t.getRootNode().host,e)};function ba(t=document){var e;let i=t?.activeElement;return i?(e=ba(i.shadowRoot))!=null?e:i:null}function Ot(t){var e;let i=(e=t?.getRootNode)==null?void 0:e.call(t);return i instanceof ShadowRoot||i instanceof Document?i:null}function Wo(t,{depth:e=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(t.checkVisibility)return t.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let o=t;for(;o&&e>0;){let r=getComputedStyle(o);if(i&&r.opacity==="0"||a&&r.visibility==="hidden"||r.display==="none")return!1;o=o.parentElement,e--}return!0}function Zd(t,e,i,a){let o=a.x-i.x,r=a.y-i.y,s=o*o+r*r;if(s===0)return 0;let d=((t-i.x)*o+(e-i.y)*r)/s;return Math.max(0,Math.min(1,d))}function Y(t,e){let i=Kh(t,a=>a===e);return i||wa(t,e)}function Kh(t,e){var i,a;let o;for(o of(i=t.querySelectorAll("style:not([media])"))!=null?i:[]){let r;try{r=(a=o.sheet)==null?void 0:a.cssRules}catch{continue}for(let s of r??[])if(e(s.selectorText))return s}}function wa(t,e){var i,a;let o=(i=t.querySelectorAll("style:not([media])"))!=null?i:[],r=o?.[o.length-1];if(!r?.sheet)return console.warn("Media Chrome: No style sheet found on style tag of",t),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let s=r?.sheet.insertRule(`${e}{}`,r.sheet.cssRules.length);return(a=r.sheet.cssRules)==null?void 0:a[s]}function _(t,e,i=Number.NaN){let a=t.getAttribute(e);return a!=null?+a:i}function L(t,e,i){let a=+i;if(i==null||Number.isNaN(a)){t.hasAttribute(e)&&t.removeAttribute(e);return}_(t,e,void 0)!==a&&t.setAttribute(e,`${a}`)}function C(t,e){return t.hasAttribute(e)}function b(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}C(t,e)!=i&&t.toggleAttribute(e,i)}function M(t,e,i=null){var a;return(a=t.getAttribute(e))!=null?a:i}function T(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}let a=`${i}`;M(t,e,void 0)!==a&&t.setAttribute(e,a)}var jd=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Be=(t,e,i)=>(jd(t,e,"read from private field"),i?i.call(t):e.get(t)),Hh=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Vo=(t,e,i,a)=>(jd(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),re;function Nh(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}var Ei=class extends l.HTMLElement{constructor(){if(super(),Hh(this,re,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[B.MEDIA_CONTROLLER,n.MEDIA_PAUSED]}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===B.MEDIA_CONTROLLER&&(i&&((r=(o=Be(this,re))==null?void 0:o.unassociateElement)==null||r.call(o,this),Vo(this,re,null)),a&&this.isConnected&&(Vo(this,re,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=Be(this,re))==null?void 0:d.associateElement)==null||A.call(d,this)))}connectedCallback(){var e,i;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),Vo(this,re,Gh(this)),this.getAttribute(B.MEDIA_CONTROLLER)&&((i=(e=Be(this,re))==null?void 0:e.associateElement)==null||i.call(e,this)),Be(this,re)&&(Be(this,re).addEventListener("pointerdown",this),Be(this,re).addEventListener("click",this),Be(this,re).hasAttribute("tabindex")||(Be(this,re).tabIndex=0))}disconnectedCallback(){var e,i,a,o;this.getAttribute(B.MEDIA_CONTROLLER)&&((i=(e=Be(this,re))==null?void 0:e.unassociateElement)==null||i.call(e,this)),(a=Be(this,re))==null||a.removeEventListener("pointerdown",this),(o=Be(this,re))==null||o.removeEventListener("click",this),Vo(this,re,null)}handleEvent(e){var i;let a=(i=e.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(a?.localName)){if(e.type==="pointerdown")this._pointerType=e.pointerType;else if(e.type==="click"){let{clientX:r,clientY:s}=e,{left:d,top:A,width:c,height:p}=this.getBoundingClientRect(),f=r-d,E=s-A;if(f<0||E<0||f>c||E>p||c===0&&p===0)return;let g=this._pointerType||"mouse";if(this._pointerType=void 0,g===Ro.TOUCH){this.handleTap(e);return}else if(g===Ro.MOUSE||g===Ro.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return C(this,n.MEDIA_PAUSED)}set mediaPaused(e){b(this,n.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let i=this.mediaPaused?u.MEDIA_PLAY_REQUEST:u.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(i,{composed:!0,bubbles:!0}))}};re=new WeakMap;Ei.shadowRootOptions={mode:"open"};Ei.getTemplateHTML=Nh;function Gh(t){var e;let i=t.getAttribute(B.MEDIA_CONTROLLER);return i?(e=t.getRootNode())==null?void 0:e.getElementById(i):Re(t,"media-controller")}l.customElements.get("media-gesture-receiver")||l.customElements.define("media-gesture-receiver",Ei);var Jo=Ei;var cn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Z=(t,e,i)=>(cn(t,e,"read from private field"),i?i.call(t):e.get(t)),Ae=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Fe=(t,e,i,a)=>(cn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),ye=(t,e,i)=>(cn(t,e,"access private method"),i),ka,Zo,fi,Ii,vi,ln,Ma,qo,dn,Xd,An,$d,Ta,jo,Xo,hn,Ci,Sa,Et,zo,w={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};function Yh(t){return`
    <style>
      
      :host([${n.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${w.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${w.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${w.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${w.AUDIO}])[${w.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${w.AUDIO}])[${w.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${w.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${w.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${w.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${w.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${w.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${w.USER_INACTIVE}]:not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_AIRPLAYING}]):not([${n.MEDIA_IS_CASTING}]):not([${w.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${w.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${w.USER_INACTIVE}]:not([${w.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${w.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${w.USER_INACTIVE}][${w.AUTOHIDE_OVER_CONTROLS}]:not([${w.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${w.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      :host(:not([${w.AUDIO}])[${n.MEDIA_HAS_PLAYED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Jo.shadowRootOptions.mode}">
          ${Jo.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}var Ph=Object.values(n),Wh="sm:384 md:576 lg:768 xl:960";function Vh(t){eA(t.target,t.contentRect.width)}function eA(t,e){var i;if(!t.isConnected)return;let a=(i=t.getAttribute(w.BREAKPOINTS))!=null?i:Wh,o=Jh(a),r=qh(o,e),s=!1;if(Object.keys(o).forEach(d=>{if(r.includes(d)){t.hasAttribute(`breakpoint${d}`)||(t.setAttribute(`breakpoint${d}`,""),s=!0);return}t.hasAttribute(`breakpoint${d}`)&&(t.removeAttribute(`breakpoint${d}`),s=!0)}),s){let d=new CustomEvent(Qe.BREAKPOINTS_CHANGE,{detail:r});t.dispatchEvent(d)}t.breakpointsComputed||(t.breakpointsComputed=!0,t.dispatchEvent(new CustomEvent(Qe.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function Jh(t){let e=t.split(/\s+/);return Object.fromEntries(e.map(i=>i.split(":")))}function qh(t,e){return Object.keys(t).filter(i=>e>=parseInt(t[i]))}var Kt=class extends l.HTMLElement{constructor(){if(super(),Ae(this,dn),Ae(this,An),Ae(this,Ta),Ae(this,Xo),Ae(this,Ci),Ae(this,ka,void 0),Ae(this,Zo,0),Ae(this,fi,null),Ae(this,Ii,null),Ae(this,vi,void 0),this.breakpointsComputed=!1,Ae(this,ln,e=>{let i=this.media;for(let a of e){if(a.type!=="childList")continue;let o=a.removedNodes;for(let r of o){if(r.slot!="media"||a.target!=this)continue;let s=a.previousSibling&&a.previousSibling.previousElementSibling;if(!s||!i)this.mediaUnsetCallback(r);else{let d=s.slot!=="media";for(;(s=s.previousSibling)!==null;)s.slot=="media"&&(d=!1);d&&this.mediaUnsetCallback(r)}}if(i)for(let r of a.addedNodes)r===i&&this.handleMediaUpdated(i)}}),Ae(this,Ma,!1),Ae(this,qo,e=>{Z(this,Ma)||(setTimeout(()=>{Vh(e),Fe(this,Ma,!1)},0),Fe(this,Ma,!0))}),Ae(this,Et,void 0),Ae(this,zo,()=>{if(!Z(this,Et).assignedElements({flatten:!0}).length){Z(this,fi)&&this.mediaUnsetCallback(Z(this,fi));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}Fe(this,ka,new MutationObserver(Z(this,ln)))}static get observedAttributes(){return[w.AUTOHIDE,w.GESTURES_DISABLED].concat(Ph).filter(e=>![n.MEDIA_RENDITION_LIST,n.MEDIA_AUDIO_TRACK_LIST,n.MEDIA_CHAPTERS_CUES,n.MEDIA_WIDTH,n.MEDIA_HEIGHT,n.MEDIA_ERROR,n.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,i,a){e.toLowerCase()==w.AUTOHIDE&&(this.autohide=a)}get media(){let e=this.querySelector(":scope > [slot=media]");return e?.nodeName=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(Fe(this,fi,e),e.localName.includes("-")&&await l.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;Z(this,ka).observe(this,{childList:!0,subtree:!0}),lt(this,Z(this,qo));let a=this.getAttribute(w.AUDIO)!=null?h("audio player"):h("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",a),this.handleMediaUpdated(this.media),this.setAttribute(w.USER_INACTIVE,""),eA(this,this.getBoundingClientRect().width);let o=this.querySelector(":scope > slot[slot=media]");o&&(Fe(this,Et,o),Z(this,Et).addEventListener("slotchange",Z(this,zo))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(e=l.window)==null||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;dt(this,Z(this,qo)),clearTimeout(Z(this,Ii)),Z(this,ka).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=l.window)==null||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),Z(this,Et)&&(Z(this,Et).removeEventListener("slotchange",Z(this,zo)),Fe(this,Et,null))}mediaSetCallback(e){}mediaUnsetCallback(e){Fe(this,fi,null)}handleEvent(e){switch(e.type){case"pointerdown":Fe(this,Zo,e.timeStamp);break;case"pointermove":ye(this,dn,Xd).call(this,e);break;case"pointerup":ye(this,An,$d).call(this,e);break;case"mouseleave":ye(this,Ta,jo).call(this);break;case"mouseup":this.removeAttribute(w.KEYBOARD_CONTROL);break;case"keyup":ye(this,Ci,Sa).call(this),this.setAttribute(w.KEYBOARD_CONTROL,"");break}}set autohide(e){let i=Number(e);Fe(this,vi,isNaN(i)?0:i)}get autohide(){return(Z(this,vi)===void 0?2:Z(this,vi)).toString()}get breakpoints(){return M(this,w.BREAKPOINTS)}set breakpoints(e){T(this,w.BREAKPOINTS,e)}get audio(){return C(this,w.AUDIO)}set audio(e){b(this,w.AUDIO,e)}get gesturesDisabled(){return C(this,w.GESTURES_DISABLED)}set gesturesDisabled(e){b(this,w.GESTURES_DISABLED,e)}get keyboardControl(){return C(this,w.KEYBOARD_CONTROL)}set keyboardControl(e){b(this,w.KEYBOARD_CONTROL,e)}get noAutohide(){return C(this,w.NO_AUTOHIDE)}set noAutohide(e){b(this,w.NO_AUTOHIDE,e)}get autohideOverControls(){return C(this,w.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){b(this,w.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return C(this,w.USER_INACTIVE)}set userInteractive(e){b(this,w.USER_INACTIVE,e)}};ka=new WeakMap;Zo=new WeakMap;fi=new WeakMap;Ii=new WeakMap;vi=new WeakMap;ln=new WeakMap;Ma=new WeakMap;qo=new WeakMap;dn=new WeakSet;Xd=function(t){if(t.pointerType!=="mouse"&&t.timeStamp-Z(this,Zo)<250)return;ye(this,Xo,hn).call(this),clearTimeout(Z(this,Ii));let e=this.hasAttribute(w.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(t.target)||e)&&ye(this,Ci,Sa).call(this)};An=new WeakSet;$d=function(t){if(t.pointerType==="touch"){let e=!this.hasAttribute(w.USER_INACTIVE);[this,this.media].includes(t.target)&&e?ye(this,Ta,jo).call(this):ye(this,Ci,Sa).call(this)}else t.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(e?.localName))&&ye(this,Ci,Sa).call(this)};Ta=new WeakSet;jo=function(){if(Z(this,vi)<0||this.hasAttribute(w.USER_INACTIVE))return;this.setAttribute(w.USER_INACTIVE,"");let t=new l.CustomEvent(Qe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(t)};Xo=new WeakSet;hn=function(){if(!this.hasAttribute(w.USER_INACTIVE))return;this.removeAttribute(w.USER_INACTIVE);let t=new l.CustomEvent(Qe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(t)};Ci=new WeakSet;Sa=function(){ye(this,Xo,hn).call(this),clearTimeout(Z(this,Ii));let t=parseInt(this.autohide);t<0||Fe(this,Ii,setTimeout(()=>{ye(this,Ta,jo).call(this)},t*1e3))};Et=new WeakMap;zo=new WeakMap;Kt.shadowRootOptions={mode:"open"};Kt.getTemplateHTML=Yh;l.customElements.get("media-container")||l.customElements.define("media-container",Kt);var tA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ie=(t,e,i)=>(tA(t,e,"read from private field"),i?i.call(t):e.get(t)),Ba=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},$o=(t,e,i,a)=>(tA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),bi,wi,er,Ht,At,ft,vt=class{constructor(e,i,{defaultValue:a}={defaultValue:void 0}){Ba(this,At),Ba(this,bi,void 0),Ba(this,wi,void 0),Ba(this,er,void 0),Ba(this,Ht,new Set),$o(this,bi,e),$o(this,wi,i),$o(this,er,new Set(a))}[Symbol.iterator](){return ie(this,At,ft).values()}get length(){return ie(this,At,ft).size}get value(){var e;return(e=[...ie(this,At,ft)].join(" "))!=null?e:""}set value(e){var i;e!==this.value&&($o(this,Ht,new Set),this.add(...(i=e?.split(" "))!=null?i:[]))}toString(){return this.value}item(e){return[...ie(this,At,ft)][e]}values(){return ie(this,At,ft).values()}forEach(e,i){ie(this,At,ft).forEach(e,i)}add(...e){var i,a;e.forEach(o=>ie(this,Ht).add(o)),!(this.value===""&&!((i=ie(this,bi))!=null&&i.hasAttribute(`${ie(this,wi)}`)))&&((a=ie(this,bi))==null||a.setAttribute(`${ie(this,wi)}`,`${this.value}`))}remove(...e){var i;e.forEach(a=>ie(this,Ht).delete(a)),(i=ie(this,bi))==null||i.setAttribute(`${ie(this,wi)}`,`${this.value}`)}contains(e){return ie(this,At,ft).has(e)}toggle(e,i){return typeof i<"u"?i?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,i){return this.remove(e),this.add(i),e===i}};bi=new WeakMap;wi=new WeakMap;er=new WeakMap;Ht=new WeakMap;At=new WeakSet;ft=function(){return ie(this,Ht).size?ie(this,Ht):ie(this,er)};var zh=(t="")=>t.split(/\s+/),iA=(t="")=>{let[e,i,a]=t.split(":"),o=a?decodeURIComponent(a):void 0;return{kind:e==="cc"?he.CAPTIONS:he.SUBTITLES,language:i,label:o}},Nt=(t="",e={})=>zh(t).map(i=>{let a=iA(i);return{...e,...a}}),un=t=>t?Array.isArray(t)?t.map(e=>typeof e=="string"?iA(e):e):typeof t=="string"?Nt(t):[t]:[],tr=({kind:t,label:e,language:i}={kind:"subtitles"})=>e?`${t==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(e)}`:i,ct=(t=[])=>Array.prototype.map.call(t,tr).join(" "),Zh=(t,e)=>i=>i[t]===e,aA=t=>{let e=Object.entries(t).map(([i,a])=>Zh(i,a));return i=>e.every(a=>a(i))},Gt=(t,e=[],i=[])=>{let a=un(i).map(aA),o=r=>a.some(s=>s(r));Array.from(e).filter(o).forEach(r=>{r.mode=t})},Yt=(t,e=()=>!0)=>{if(!t?.textTracks)return[];let i=typeof e=="function"?e:aA(e);return Array.from(t.textTracks).filter(i)},ir=t=>{var e;return!!((e=t.mediaSubtitlesShowing)!=null&&e.length)||t.hasAttribute(n.MEDIA_SUBTITLES_SHOWING)};var rA=t=>{var e;let{media:i,fullscreenElement:a}=t;try{let o=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(o){let r=(e=a[o])==null?void 0:e.call(a);if(r instanceof Promise)return r.catch(()=>{})}else i?.webkitEnterFullscreen?i.webkitEnterFullscreen():i?.requestFullscreen&&i.requestFullscreen()}catch(o){console.error(o)}},oA="exitFullscreen"in O?"exitFullscreen":"webkitExitFullscreen"in O?"webkitExitFullscreen":"webkitCancelFullScreen"in O?"webkitCancelFullScreen":void 0,sA=t=>{var e;let{documentElement:i}=t;if(oA){let a=(e=i?.[oA])==null?void 0:e.call(i);if(a instanceof Promise)return a.catch(()=>{})}},ya="fullscreenElement"in O?"fullscreenElement":"webkitFullscreenElement"in O?"webkitFullscreenElement":void 0,jh=t=>{let{documentElement:e,media:i}=t,a=e?.[ya];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===Qd.FULLSCREEN?i:a},nA=t=>{var e;let{media:i,documentElement:a,fullscreenElement:o=i}=t;if(!i||!a)return!1;let r=jh(t);if(!r)return!1;if(r===o||r===i)return!0;if(r.localName.includes("-")){let s=r.shadowRoot;if(!(ya in s))return de(r,o);for(;s?.[ya];){if(s[ya]===o)return!0;s=(e=s[ya])==null?void 0:e.shadowRoot}}return!1},Xh="fullscreenEnabled"in O?"fullscreenEnabled":"webkitFullscreenEnabled"in O?"webkitFullscreenEnabled":void 0,lA=t=>{let{documentElement:e,media:i}=t;return!!e?.[Xh]||i&&"webkitSupportsFullscreen"in i};var ar,mn=()=>{var t,e;return ar||(ar=(e=(t=O)==null?void 0:t.createElement)==null?void 0:e.call(t,"video"),ar)},dA=async(t=mn())=>{if(!t)return!1;let e=t.volume;t.volume=e/2+.1;let i=new AbortController,a=await Promise.race([$h(t,i.signal),eu(t,e)]);return i.abort(),a},$h=(t,e)=>new Promise(i=>{t.addEventListener("volumechange",()=>i(!0),{signal:e})}),eu=async(t,e)=>{for(let i=0;i<10;i++){if(t.volume===e)return!1;await Oo(10)}return t.volume!==e},tu=/.*Version\/.*Safari\/.*/.test(l.navigator.userAgent),pn=(t=mn())=>l.matchMedia("(display-mode: standalone)").matches&&tu?!1:typeof t?.requestPictureInPicture=="function",gn=(t=mn())=>lA({documentElement:O,media:t}),AA=gn(),cA=pn(),hA=!!l.WebKitPlaybackTargetAvailabilityEvent,uA=!!l.chrome;var ki=t=>Yt(t.media,e=>[he.SUBTITLES,he.CAPTIONS].includes(e.kind)).sort((e,i)=>e.kind>=i.kind?1:-1),En=t=>Yt(t.media,e=>e.mode===gt.SHOWING&&[he.SUBTITLES,he.CAPTIONS].includes(e.kind)),or=(t,e)=>{let i=ki(t),a=En(t),o=!!a.length;if(i.length){if(e===!1||o&&e!==!0)Gt(gt.DISABLED,i,a);else if(e===!0||!o&&e!==!1){let r=i[0],{options:s}=t;if(!s?.noSubtitlesLangPref){let p=l.localStorage.getItem("media-chrome-pref-subtitles-lang"),f=p?[p,...l.navigator.languages]:l.navigator.languages,E=i.filter(g=>f.some(k=>g.language.toLowerCase().startsWith(k.split("-")[0]))).sort((g,k)=>{let v=f.findIndex(y=>g.language.toLowerCase().startsWith(y.split("-")[0])),D=f.findIndex(y=>k.language.toLowerCase().startsWith(y.split("-")[0]));return v-D});E[0]&&(r=E[0])}let{language:d,label:A,kind:c}=r;Gt(gt.DISABLED,i,a),Gt(gt.SHOWING,i,[{language:d,label:A,kind:c}])}}},rr=(t,e)=>t===e?!0:t==null||e==null||typeof t!=typeof e?!1:typeof t=="number"&&Number.isNaN(t)&&Number.isNaN(e)?!0:typeof t!="object"?!1:Array.isArray(t)?iu(t,e):Object.entries(t).every(([i,a])=>i in e&&rr(a,e[i])),iu=(t,e)=>{let i=Array.isArray(t),a=Array.isArray(e);return i!==a?!1:i||a?t.length!==e.length?!1:t.every((o,r)=>rr(o,e[r])):!0};var au=Object.values(Te),sr,ou=dA().then(t=>(sr=t,sr)),mA=async(...t)=>{await Promise.all(t.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof l.HTMLElement))return;let i=e.localName;if(!i.includes("-"))return;let a=l.customElements.get(i);a&&e instanceof a||(await l.customElements.whenDefined(i),l.customElements.upgrade(e))}))},ru=new l.DOMParser,su=t=>t&&(ru.parseFromString(t,"text/html").body.textContent||t),Mi={mediaError:{get(t,e){let{media:i}=t;if(e?.type!=="playing")return i?.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(t,e){var i;let{media:a}=t;if(e?.type!=="playing")return(i=a?.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(t,e){var i,a;let{media:o}=t;if(e?.type!=="playing")return(a=(i=o?.error)==null?void 0:i.message)!=null?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(t){var e;let{media:i}=t;return(e=i?.videoWidth)!=null?e:0},mediaEvents:["resize"]},mediaHeight:{get(t){var e;let{media:i}=t;return(e=i?.videoHeight)!=null?e:0},mediaEvents:["resize"]},mediaPaused:{get(t){var e;let{media:i}=t;return(e=i?.paused)!=null?e:!0},set(t,e){var i;let{media:a}=e;a&&(t?a.pause():(i=a.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(t,e){let{media:i}=t;return i?e?e.type==="playing":!i.paused:!1},mediaEvents:["playing","emptied"]},mediaEnded:{get(t){var e;let{media:i}=t;return(e=i?.ended)!=null?e:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(t){var e;let{media:i}=t;return(e=i?.playbackRate)!=null?e:1},set(t,e){let{media:i}=e;i&&Number.isFinite(+t)&&(i.playbackRate=+t)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(t){var e;let{media:i}=t;return(e=i?.muted)!=null?e:!1},set(t,e){let{media:i,options:{noMutedPref:a}={}}=e;if(i){i.muted=t;try{let o=l.localStorage.getItem("media-chrome-pref-muted")!==null,r=i.hasAttribute("muted");if(a){o&&l.localStorage.removeItem("media-chrome-pref-muted");return}if(r&&!o)return;l.localStorage.setItem("media-chrome-pref-muted",t?"true":"false")}catch(o){console.debug("Error setting muted pref",o)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noMutedPref:i}}=e,{media:a}=e;if(!(!a||a.muted||i))try{let o=l.localStorage.getItem("media-chrome-pref-muted")==="true";Mi.mediaMuted.set(o,e),t(o)}catch(o){console.debug("Error getting muted pref",o)}}]},mediaLoop:{get(t){let{media:e}=t;return e?.loop},set(t,e){let{media:i}=e;i&&(i.loop=t)},mediaEvents:["medialooprequest"]},mediaVolume:{get(t){var e;let{media:i}=t;return(e=i?.volume)!=null?e:1},set(t,e){let{media:i,options:{noVolumePref:a}={}}=e;if(i){try{t==null?l.localStorage.removeItem("media-chrome-pref-volume"):!i.hasAttribute("muted")&&!a&&l.localStorage.setItem("media-chrome-pref-volume",t.toString())}catch(o){console.debug("Error setting volume pref",o)}Number.isFinite(+t)&&(i.volume=+t)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noVolumePref:i}}=e;if(!i)try{let{media:a}=e;if(!a)return;let o=l.localStorage.getItem("media-chrome-pref-volume");if(o==null)return;Mi.mediaVolume.set(+o,e),t(+o)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(t){let{media:e}=t;return typeof e?.volume>"u"?"high":e.muted||e.volume===0?"off":e.volume<.5?"low":e.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(t){var e;let{media:i}=t;return(e=i?.currentTime)!=null?e:0},set(t,e){let{media:i}=e;!i||!gi(t)||(i.currentTime=t)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(t){let{media:e,options:{defaultDuration:i}={}}=t;return i&&(!e||!e.duration||Number.isNaN(e.duration)||!Number.isFinite(e.duration))?i:Number.isFinite(e?.duration)?e.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(t){let{media:e}=t;return e?.readyState<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(t){var e;let{media:i}=t;if(!((e=i?.seekable)!=null&&e.length))return;let a=i.seekable.start(0),o=i.seekable.end(i.seekable.length-1);if(!(!a&&!o))return[Number(a.toFixed(3)),Number(o.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(t){var e;let{media:i}=t,a=(e=i?.buffered)!=null?e:[];return Array.from(a).map((o,r)=>[Number(a.start(r).toFixed(3)),Number(a.end(r).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(t){let{media:e,options:{defaultStreamType:i}={}}=t,a=[Te.LIVE,Te.ON_DEMAND].includes(i)?i:void 0;if(!e)return a;let{streamType:o}=e;if(au.includes(o))return o===Te.UNKNOWN?a:o;let r=e.duration;return r===1/0?Te.LIVE:Number.isFinite(r)?Te.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(t){let{media:e}=t;if(!e)return Number.NaN;let{targetLiveWindow:i}=e,a=Mi.mediaStreamType.get(t);return(i==null||Number.isNaN(i))&&a===Te.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(t){let{media:e,options:{liveEdgeOffset:i=10}={}}=t;if(!e)return!1;if(typeof e.liveEdgeStart=="number")return Number.isNaN(e.liveEdgeStart)?!1:e.currentTime>=e.liveEdgeStart;if(!(Mi.mediaStreamType.get(t)===Te.LIVE))return!1;let o=e.seekable;if(!o)return!0;if(!o.length)return!1;let r=o.end(o.length-1)-i;return e.currentTime>=r},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(t){return ki(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(t){return En(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i,a;let{media:o,options:r}=e;if(!o)return;let s=d=>{var A;!r.defaultSubtitles||d&&![he.CAPTIONS,he.SUBTITLES].includes((A=d?.track)==null?void 0:A.kind)||or(e,!0)};return o.addEventListener("loadstart",s),(i=o.textTracks)==null||i.addEventListener("addtrack",s),(a=o.textTracks)==null||a.addEventListener("removetrack",s),()=>{var d,A;o.removeEventListener("loadstart",s),(d=o.textTracks)==null||d.removeEventListener("addtrack",s),(A=o.textTracks)==null||A.removeEventListener("removetrack",s)}}]},mediaChaptersCues:{get(t){var e;let{media:i}=t;if(!i)return[];let[a]=Yt(i,{kind:he.CHAPTERS});return Array.from((e=a?.cues)!=null?e:[]).map(({text:o,startTime:r,endTime:s})=>({text:su(o),startTime:r,endTime:s}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;if(!a)return;let o=a.querySelector('track[kind="chapters"][default][src]'),r=(i=a.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return o?.addEventListener("load",t),r?.addEventListener("load",t),()=>{o?.removeEventListener("load",t),r?.removeEventListener("load",t)}}]},mediaIsPip:{get(t){var e,i;let{media:a,documentElement:o}=t;if(!a||!o||!o.pictureInPictureElement)return!1;if(o.pictureInPictureElement===a)return!0;if(o.pictureInPictureElement instanceof HTMLMediaElement)return(e=a.localName)!=null&&e.includes("-")?de(a,o.pictureInPictureElement):!1;if(o.pictureInPictureElement.localName.includes("-")){let r=o.pictureInPictureElement.shadowRoot;for(;r?.pictureInPictureElement;){if(r.pictureInPictureElement===a)return!0;r=(i=r.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(t,e){let{media:i}=e;if(i)if(t){if(!O.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}let a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(o=>{if(o.code===11){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(i.readyState===0&&i.preload==="none"){let r=()=>{i.removeEventListener("loadedmetadata",s),i.preload="none"},s=()=>{i.requestPictureInPicture().catch(a),r()};i.addEventListener("loadedmetadata",s),i.preload="metadata",setTimeout(()=>{i.readyState===0&&a(),r()},1e3)}else throw o}else throw o})}else O.pictureInPictureElement&&O.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(t){var e;let{media:i}=t;return[...(e=i?.videoRenditions)!=null?e:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(t){var e,i,a;let{media:o}=t;return(a=(i=o?.videoRenditions)==null?void 0:i[(e=o.videoRenditions)==null?void 0:e.selectedIndex])==null?void 0:a.id},set(t,e){let{media:i}=e;if(!i?.videoRenditions){console.warn("MediaController: Rendition selection not supported by this media.");return}let a=t,o=Array.prototype.findIndex.call(i.videoRenditions,r=>r.id==a);i.videoRenditions.selectedIndex!=o&&(i.videoRenditions.selectedIndex=o)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(t){var e;let{media:i}=t;return[...(e=i?.audioTracks)!=null?e:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(t){var e,i;let{media:a}=t;return(i=[...(e=a?.audioTracks)!=null?e:[]].find(o=>o.enabled))==null?void 0:i.id},set(t,e){let{media:i}=e;if(!i?.audioTracks){console.warn("MediaChrome: Audio track selection not supported by this media.");return}let a=t;for(let o of i.audioTracks)o.enabled=a==o.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(t){return nA(t)},set(t,e,i){var a,o;t?(rA(e),i.detail&&!((a=e.media)!=null&&a.inert)&&((o=e.media)==null||o.focus())):sA(e)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(t){var e;let{media:i}=t;return!i?.remote||((e=i.remote)==null?void 0:e.state)==="disconnected"?!1:!!i.remote.state},set(t,e){var i,a;let{media:o}=e;if(o&&!(t&&((i=o.remote)==null?void 0:i.state)!=="disconnected")&&!(!t&&((a=o.remote)==null?void 0:a.state)!=="connected")){if(typeof o.remote.prompt!="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}o.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(t,e){let{media:i}=e;if(i){if(!(i.webkitShowPlaybackTargetPicker&&l.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(t){let{media:e}=t;if(!AA||!gn(e))return ue.UNSUPPORTED}},mediaPipUnavailable:{get(t){let{media:e}=t;if(!cA||!pn(e))return ue.UNSUPPORTED;if(e?.disablePictureInPicture)return ue.UNAVAILABLE}},mediaVolumeUnavailable:{get(t){let{media:e}=t;if(sr===!1||e?.volume==null)return ue.UNSUPPORTED},stateOwnersUpdateHandlers:[t=>{sr==null&&ou.then(e=>t(e?void 0:ue.UNSUPPORTED))}]},mediaCastUnavailable:{get(t,{availability:e="not-available"}={}){var i;let{media:a}=t;if(!uA||!((i=a?.remote)!=null&&i.state))return ue.UNSUPPORTED;if(!(e==null||e==="available"))return ue.UNAVAILABLE},stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(r=>{t({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var r;(r=a?.remote)==null||r.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaAirplayUnavailable:{get(t,e){if(!hA)return ue.UNSUPPORTED;if(e?.availability==="not-available")return ue.UNAVAILABLE},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(r=>{t({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var r;(r=a?.remote)==null||r.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaRenditionUnavailable:{get(t){var e;let{media:i}=t;if(!i?.videoRenditions)return ue.UNSUPPORTED;if(!((e=i.videoRenditions)!=null&&e.length))return ue.UNAVAILABLE},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(t){var e,i;let{media:a}=t;if(!a?.audioTracks)return ue.UNSUPPORTED;if(((i=(e=a.audioTracks)==null?void 0:e.length)!=null?i:0)<=1)return ue.UNAVAILABLE},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(t){let{options:{mediaLang:e}={}}=t;return e??"en"}}};var pA={[u.MEDIA_PREVIEW_REQUEST](t,e,{detail:i}){var a,o,r;let{media:s}=e,d=i??void 0,A,c;if(s&&d!=null){let[g]=Yt(s,{kind:he.METADATA,label:"thumbnails"}),k=Array.prototype.find.call((a=g?.cues)!=null?a:[],(v,D,y)=>D===0?v.endTime>d:D===y.length-1?v.startTime<=d:v.startTime<=d&&v.endTime>d);if(k){let v=/'^(?:[a-z]+:)?\/\//i.test(k.text)||(o=s?.querySelector('track[label="thumbnails"]'))==null?void 0:o.src,D=new URL(k.text,v);c=new URLSearchParams(D.hash).get("#xywh").split(",").map(le=>+le),A=D.href}}let p=t.mediaDuration.get(e),E=(r=t.mediaChaptersCues.get(e).find((g,k,v)=>k===v.length-1&&p===g.endTime?g.startTime<=d&&g.endTime>=d:g.startTime<=d&&g.endTime>d))==null?void 0:r.text;return i!=null&&E==null&&(E=""),{mediaPreviewTime:d,mediaPreviewImage:A,mediaPreviewCoords:c,mediaPreviewChapter:E}},[u.MEDIA_PAUSE_REQUEST](t,e){t["mediaPaused"].set(!0,e)},[u.MEDIA_PLAY_REQUEST](t,e){var i,a,o,r;let s="mediaPaused",A=t.mediaStreamType.get(e)===Te.LIVE,c=!((i=e.options)!=null&&i.noAutoSeekToLive),p=t.mediaTargetLiveWindow.get(e)>0;if(A&&c&&!p){let f=(a=t.mediaSeekable.get(e))==null?void 0:a[1];if(f){let E=(r=(o=e.options)==null?void 0:o.seekToLiveOffset)!=null?r:0,g=f-E;t.mediaCurrentTime.set(g,e)}}t[s].set(!1,e)},[u.MEDIA_PLAYBACK_RATE_REQUEST](t,e,{detail:i}){let a="mediaPlaybackRate",o=i;t[a].set(o,e)},[u.MEDIA_MUTE_REQUEST](t,e){t["mediaMuted"].set(!0,e)},[u.MEDIA_UNMUTE_REQUEST](t,e){let i="mediaMuted";t.mediaVolume.get(e)||t.mediaVolume.set(.25,e),t[i].set(!1,e)},[u.MEDIA_LOOP_REQUEST](t,e,{detail:i}){let a="mediaLoop",o=!!i;return t[a].set(o,e),{mediaLoop:o}},[u.MEDIA_VOLUME_REQUEST](t,e,{detail:i}){let a="mediaVolume",o=i;o&&t.mediaMuted.get(e)&&t.mediaMuted.set(!1,e),t[a].set(o,e)},[u.MEDIA_SEEK_REQUEST](t,e,{detail:i}){let a="mediaCurrentTime",o=i;t[a].set(o,e)},[u.MEDIA_SEEK_TO_LIVE_REQUEST](t,e){var i,a,o;let r="mediaCurrentTime",s=(i=t.mediaSeekable.get(e))==null?void 0:i[1];if(Number.isNaN(Number(s)))return;let d=(o=(a=e.options)==null?void 0:a.seekToLiveOffset)!=null?o:0,A=s-d;t[r].set(A,e)},[u.MEDIA_SHOW_SUBTITLES_REQUEST](t,e,{detail:i}){var a;let{options:o}=e,r=ki(e),s=un(i),d=(a=s[0])==null?void 0:a.language;d&&!o.noSubtitlesLangPref&&l.localStorage.setItem("media-chrome-pref-subtitles-lang",d),Gt(gt.SHOWING,r,s)},[u.MEDIA_DISABLE_SUBTITLES_REQUEST](t,e,{detail:i}){let a=ki(e),o=i??[];Gt(gt.DISABLED,a,o)},[u.MEDIA_TOGGLE_SUBTITLES_REQUEST](t,e,{detail:i}){or(e,i)},[u.MEDIA_RENDITION_REQUEST](t,e,{detail:i}){let a="mediaRenditionSelected",o=i;t[a].set(o,e)},[u.MEDIA_AUDIO_TRACK_REQUEST](t,e,{detail:i}){let a="mediaAudioTrackEnabled",o=i;t[a].set(o,e)},[u.MEDIA_ENTER_PIP_REQUEST](t,e){let i="mediaIsPip";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[u.MEDIA_EXIT_PIP_REQUEST](t,e){t["mediaIsPip"].set(!1,e)},[u.MEDIA_ENTER_FULLSCREEN_REQUEST](t,e,i){let a="mediaIsFullscreen";t.mediaIsPip.get(e)&&t.mediaIsPip.set(!1,e),t[a].set(!0,e,i)},[u.MEDIA_EXIT_FULLSCREEN_REQUEST](t,e){t["mediaIsFullscreen"].set(!1,e)},[u.MEDIA_ENTER_CAST_REQUEST](t,e){let i="mediaIsCasting";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[u.MEDIA_EXIT_CAST_REQUEST](t,e){t["mediaIsCasting"].set(!1,e)},[u.MEDIA_AIRPLAY_REQUEST](t,e){t["mediaIsAirplaying"].set(!0,e)}};var gA=({media:t,fullscreenElement:e,documentElement:i,stateMediator:a=Mi,requestMap:o=pA,options:r={},monitorStateOwnersOnlyWithSubscriptions:s=!0})=>{let d=[],A={options:{...r}},c=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),p=v=>{v!=null&&(rr(v,c)||(c=Object.freeze({...c,...v}),d.forEach(D=>D(c))))},f=()=>{let v=Object.entries(a).reduce((D,[y,{get:le}])=>(D[y]=le(A),D),{});p(v)},E={},g,k=async(v,D)=>{var y,le,Ea,fa,ui,st,nt,va,Rt,nd,ld,dd,Ad,cd,hd,ud;let Ch=!!g;if(g={...A,...g??{},...v},Ch)return;await mA(...Object.values(v));let mi=d.length>0&&D===0&&s,md=A.media!==g.media,pd=((y=A.media)==null?void 0:y.textTracks)!==((le=g.media)==null?void 0:le.textTracks),gd=((Ea=A.media)==null?void 0:Ea.videoRenditions)!==((fa=g.media)==null?void 0:fa.videoRenditions),Ed=((ui=A.media)==null?void 0:ui.audioTracks)!==((st=g.media)==null?void 0:st.audioTracks),fd=((nt=A.media)==null?void 0:nt.remote)!==((va=g.media)==null?void 0:va.remote),vd=A.documentElement!==g.documentElement,Id=!!A.media&&(md||mi),Cd=!!((Rt=A.media)!=null&&Rt.textTracks)&&(pd||mi),bd=!!((nd=A.media)!=null&&nd.videoRenditions)&&(gd||mi),wd=!!((ld=A.media)!=null&&ld.audioTracks)&&(Ed||mi),kd=!!((dd=A.media)!=null&&dd.remote)&&(fd||mi),Md=!!A.documentElement&&(vd||mi),tn=Id||Cd||bd||wd||kd||Md,pi=d.length===0&&D===1&&s,Td=!!g.media&&(md||pi),Sd=!!((Ad=g.media)!=null&&Ad.textTracks)&&(pd||pi),Bd=!!((cd=g.media)!=null&&cd.videoRenditions)&&(gd||pi),yd=!!((hd=g.media)!=null&&hd.audioTracks)&&(Ed||pi),Dd=!!((ud=g.media)!=null&&ud.remote)&&(fd||pi),_d=!!g.documentElement&&(vd||pi),Ud=Td||Sd||Bd||yd||Dd||_d;if(!(tn||Ud)){Object.entries(g).forEach(([F,Ia])=>{A[F]=Ia}),f(),g=void 0;return}Object.entries(a).forEach(([F,{get:Ia,mediaEvents:bh=[],textTracksEvents:wh=[],videoRenditionsEvents:kh=[],audioTracksEvents:Mh=[],remoteEvents:Th=[],rootEvents:Sh=[],stateOwnersUpdateHandlers:Bh=[]}])=>{E[F]||(E[F]={});let Ee=q=>{let X=Ia(A,q);p({[F]:X})},te;te=E[F].mediaEvents,bh.forEach(q=>{te&&Id&&(A.media.removeEventListener(q,te),E[F].mediaEvents=void 0),Td&&(g.media.addEventListener(q,Ee),E[F].mediaEvents=Ee)}),te=E[F].textTracksEvents,wh.forEach(q=>{var X,Me;te&&Cd&&((X=A.media.textTracks)==null||X.removeEventListener(q,te),E[F].textTracksEvents=void 0),Sd&&((Me=g.media.textTracks)==null||Me.addEventListener(q,Ee),E[F].textTracksEvents=Ee)}),te=E[F].videoRenditionsEvents,kh.forEach(q=>{var X,Me;te&&bd&&((X=A.media.videoRenditions)==null||X.removeEventListener(q,te),E[F].videoRenditionsEvents=void 0),Bd&&((Me=g.media.videoRenditions)==null||Me.addEventListener(q,Ee),E[F].videoRenditionsEvents=Ee)}),te=E[F].audioTracksEvents,Mh.forEach(q=>{var X,Me;te&&wd&&((X=A.media.audioTracks)==null||X.removeEventListener(q,te),E[F].audioTracksEvents=void 0),yd&&((Me=g.media.audioTracks)==null||Me.addEventListener(q,Ee),E[F].audioTracksEvents=Ee)}),te=E[F].remoteEvents,Th.forEach(q=>{var X,Me;te&&kd&&((X=A.media.remote)==null||X.removeEventListener(q,te),E[F].remoteEvents=void 0),Dd&&((Me=g.media.remote)==null||Me.addEventListener(q,Ee),E[F].remoteEvents=Ee)}),te=E[F].rootEvents,Sh.forEach(q=>{te&&Md&&(A.documentElement.removeEventListener(q,te),E[F].rootEvents=void 0),_d&&(g.documentElement.addEventListener(q,Ee),E[F].rootEvents=Ee)});let Qo=E[F].stateOwnersUpdateHandlers;if(Qo&&tn&&(Array.isArray(Qo)?Qo:[Qo]).forEach(X=>{typeof X=="function"&&X()}),Ud){let q=Bh.map(X=>X(Ee,g)).filter(X=>typeof X=="function");E[F].stateOwnersUpdateHandlers=q.length===1?q[0]:q}else tn&&(E[F].stateOwnersUpdateHandlers=void 0)}),Object.entries(g).forEach(([F,Ia])=>{A[F]=Ia}),f(),g=void 0};return k({media:t,fullscreenElement:e,documentElement:i,options:r}),{dispatch(v){let{type:D,detail:y}=v;if(o[D]&&c.mediaErrorCode==null){p(o[D](a,A,v));return}D==="mediaelementchangerequest"?k({media:y}):D==="fullscreenelementchangerequest"?k({fullscreenElement:y}):D==="documentelementchangerequest"?k({documentElement:y}):D==="optionschangerequest"&&(Object.entries(y??{}).forEach(([le,Ea])=>{A.options[le]=Ea}),f())},getState(){return c},subscribe(v){return k({},d.length+1),d.push(v),v(c),()=>{let D=d.indexOf(v);D>=0&&(k({},d.length-1),d.splice(D,1))}}}};var wn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},I=(t,e,i)=>(wn(t,e,"read from private field"),i?i.call(t):e.get(t)),Ie=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Oe=(t,e,i,a)=>(wn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Da=(t,e,i)=>(wn(t,e,"access private method"),i),It,_a,x,Wt,Ua,Ke,nr,La,lr,fn,Vt,dr,vn,In,wA,kA=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],EA=10,fA=.025,vA=.25,nu=.25,lu=2,m={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"},Cn=class extends Kt{constructor(){super(),Ie(this,lr),Ie(this,dr),Ie(this,In),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,Ie(this,It,new vt(this,m.HOTKEYS)),Ie(this,_a,void 0),Ie(this,x,void 0),Ie(this,Wt,null),Ie(this,Ua,void 0),Ie(this,Ke,void 0),Ie(this,nr,i=>{var a;(a=I(this,x))==null||a.dispatch(i)}),Ie(this,La,void 0),Ie(this,Vt,i=>{let{key:a,shiftKey:o}=i;if(!(o&&(a==="/"||a==="?")||kA.includes(a))){this.removeEventListener("keyup",I(this,Vt));return}this.keyboardShortcutHandler(i)}),this.associateElement(this);let e={};Oe(this,Ua,i=>{Object.entries(i).forEach(([a,o])=>{if(a in e&&e[a]===o)return;this.propagateMediaState(a,o);let r=a.toLowerCase(),s=new l.CustomEvent(xd[r],{composed:!0,detail:o});this.dispatchEvent(s)}),e=i}),this.hasAttribute(m.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}static get observedAttributes(){return super.observedAttributes.concat(m.NO_HOTKEYS,m.HOTKEYS,m.DEFAULT_STREAM_TYPE,m.DEFAULT_SUBTITLES,m.DEFAULT_DURATION,m.NO_MUTED_PREF,m.NO_VOLUME_PREF,m.LANG,m.LOOP)}get mediaStore(){return I(this,x)}set mediaStore(e){var i,a;if(I(this,x)&&((i=I(this,Ke))==null||i.call(this),Oe(this,Ke,void 0)),Oe(this,x,e),!I(this,x)&&!this.hasAttribute(m.NO_DEFAULT_STORE)){Da(this,lr,fn).call(this);return}Oe(this,Ke,(a=I(this,x))==null?void 0:a.subscribe(I(this,Ua)))}get fullscreenElement(){var e;return(e=I(this,_a))!=null?e:this}set fullscreenElement(e){var i;this.hasAttribute(m.FULLSCREEN_ELEMENT)&&this.removeAttribute(m.FULLSCREEN_ELEMENT),Oe(this,_a,e),(i=I(this,x))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return C(this,m.DEFAULT_SUBTITLES)}set defaultSubtitles(e){b(this,m.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return M(this,m.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){T(this,m.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return _(this,m.DEFAULT_DURATION)}set defaultDuration(e){L(this,m.DEFAULT_DURATION,e)}get noHotkeys(){return C(this,m.NO_HOTKEYS)}set noHotkeys(e){b(this,m.NO_HOTKEYS,e)}get keysUsed(){return M(this,m.KEYS_USED)}set keysUsed(e){T(this,m.KEYS_USED,e)}get liveEdgeOffset(){return _(this,m.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){L(this,m.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return C(this,m.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){b(this,m.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return C(this,m.NO_VOLUME_PREF)}set noVolumePref(e){b(this,m.NO_VOLUME_PREF,e)}get noMutedPref(){return C(this,m.NO_MUTED_PREF)}set noMutedPref(e){b(this,m.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return C(this,m.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){b(this,m.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return C(this,m.NO_DEFAULT_STORE)}set noDefaultStore(e){b(this,m.NO_DEFAULT_STORE,e)}attributeChangedCallback(e,i,a){var o,r,s,d,A,c,p,f,E,g,k,v;if(super.attributeChangedCallback(e,i,a),e===m.NO_HOTKEYS)a!==i&&a===""?(this.hasAttribute(m.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==i&&a===null&&this.enableHotkeys();else if(e===m.HOTKEYS)I(this,It).value=a;else if(e===m.DEFAULT_SUBTITLES&&a!==i)(o=I(this,x))==null||o.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(m.DEFAULT_SUBTITLES)}});else if(e===m.DEFAULT_STREAM_TYPE)(s=I(this,x))==null||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(r=this.getAttribute(m.DEFAULT_STREAM_TYPE))!=null?r:void 0}});else if(e===m.LIVE_EDGE_OFFSET)(d=I(this,x))==null||d.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(m.LIVE_EDGE_OFFSET)?+this.getAttribute(m.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(m.SEEK_TO_LIVE_OFFSET)?void 0:+this.getAttribute(m.LIVE_EDGE_OFFSET)}});else if(e===m.SEEK_TO_LIVE_OFFSET)(A=I(this,x))==null||A.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(m.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(m.SEEK_TO_LIVE_OFFSET):void 0}});else if(e===m.NO_AUTO_SEEK_TO_LIVE)(c=I(this,x))==null||c.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(m.NO_AUTO_SEEK_TO_LIVE)}});else if(e===m.FULLSCREEN_ELEMENT){let D=a?(p=this.getRootNode())==null?void 0:p.getElementById(a):void 0;Oe(this,_a,D),(f=I(this,x))==null||f.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===m.LANG&&a!==i?(Yd(a),(E=I(this,x))==null||E.dispatch({type:"optionschangerequest",detail:{mediaLang:a}})):e===m.LOOP&&a!==i?(g=I(this,x))==null||g.dispatch({type:u.MEDIA_LOOP_REQUEST,detail:a!=null}):e===m.NO_VOLUME_PREF&&a!==i?(k=I(this,x))==null||k.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(m.NO_VOLUME_PREF)}}):e===m.NO_MUTED_PREF&&a!==i&&((v=I(this,x))==null||v.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(m.NO_MUTED_PREF)}}))}connectedCallback(){var e,i;!I(this,x)&&!this.hasAttribute(m.NO_DEFAULT_STORE)&&Da(this,lr,fn).call(this),(e=I(this,x))==null||e.dispatch({type:"documentelementchangerequest",detail:O}),super.connectedCallback(),I(this,x)&&!I(this,Ke)&&Oe(this,Ke,(i=I(this,x))==null?void 0:i.subscribe(I(this,Ua))),I(this,La)!==void 0&&I(this,x)&&this.media&&setTimeout(()=>{var a,o,r;(o=(a=this.media)==null?void 0:a.textTracks)!=null&&o.length&&((r=I(this,x))==null||r.dispatch({type:u.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:I(this,La)}))},0),this.hasAttribute(m.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,i,a,o,r;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),I(this,x)){let s=I(this,x).getState();Oe(this,La,!!((i=s.mediaSubtitlesShowing)!=null&&i.length)),(a=I(this,x))==null||a.dispatch({type:"documentelementchangerequest",detail:void 0}),(o=I(this,x))==null||o.dispatch({type:u.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}I(this,Ke)&&((r=I(this,Ke))==null||r.call(this),Oe(this,Ke,void 0)),this.unassociateElement(this)}mediaSetCallback(e){var i;super.mediaSetCallback(e),(i=I(this,x))==null||i.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var i;super.mediaUnsetCallback(e),(i=I(this,x))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,i){bA(this.mediaStateReceivers,e,i)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(i.has(e))return;let a=this.registerMediaStateReceiver.bind(this),o=this.unregisterMediaStateReceiver.bind(this),r=mu(e,a,o);Object.values(u).forEach(s=>{e.addEventListener(s,I(this,nr))}),i.set(e,r)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(!i.has(e))return;i.get(e)(),i.delete(e),Object.values(u).forEach(o=>{e.removeEventListener(o,I(this,nr))})}registerMediaStateReceiver(e){if(!e)return;let i=this.mediaStateReceivers;i.indexOf(e)>-1||(i.push(e),I(this,x)&&Object.entries(I(this,x).getState()).forEach(([o,r])=>{bA([e],o,r)}))}unregisterMediaStateReceiver(e){let i=this.mediaStateReceivers,a=i.indexOf(e);a<0||i.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",Da(this,dr,vn))}disableHotkeys(){this.removeEventListener("keydown",Da(this,dr,vn)),this.removeEventListener("keyup",I(this,Vt))}get hotkeys(){return M(this,m.HOTKEYS)}set hotkeys(e){T(this,m.HOTKEYS,e)}keyboardShortcutHandler(e){var i,a,o,r,s,d,A,c,p;let f=e.target;if(((o=(a=(i=f.getAttribute(m.KEYS_USED))==null?void 0:i.split(" "))!=null?a:f?.keysUsed)!=null?o:[]).map(y=>y==="Space"?" ":y).filter(Boolean).includes(e.key))return;let g,k,v;if(!(I(this,It).contains(`no${e.key.toLowerCase()}`)||e.key===" "&&I(this,It).contains("nospace")||e.shiftKey&&(e.key==="/"||e.key==="?")&&I(this,It).contains("noshift+/")))switch(e.key){case" ":case"k":g=I(this,x).getState().mediaPaused?u.MEDIA_PLAY_REQUEST:u.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new l.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"m":g=this.mediaStore.getState().mediaVolumeLevel==="off"?u.MEDIA_UNMUTE_REQUEST:u.MEDIA_MUTE_REQUEST,this.dispatchEvent(new l.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"f":g=this.mediaStore.getState().mediaIsFullscreen?u.MEDIA_EXIT_FULLSCREEN_REQUEST:u.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new l.CustomEvent(g,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new l.CustomEvent(u.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let y=this.hasAttribute(m.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(m.KEYBOARD_BACKWARD_SEEK_OFFSET):EA;k=Math.max(((r=this.mediaStore.getState().mediaCurrentTime)!=null?r:0)-y,0),v=new l.CustomEvent(u.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case"ArrowRight":case"l":{let y=this.hasAttribute(m.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(m.KEYBOARD_FORWARD_SEEK_OFFSET):EA;k=Math.max(((s=this.mediaStore.getState().mediaCurrentTime)!=null?s:0)+y,0),v=new l.CustomEvent(u.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case"ArrowUp":{let y=this.hasAttribute(m.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(m.KEYBOARD_UP_VOLUME_STEP):fA;k=Math.min(((d=this.mediaStore.getState().mediaVolume)!=null?d:1)+y,1),v=new l.CustomEvent(u.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case"ArrowDown":{let y=this.hasAttribute(m.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(m.KEYBOARD_DOWN_VOLUME_STEP):fA;k=Math.max(((A=this.mediaStore.getState().mediaVolume)!=null?A:1)-y,0),v=new l.CustomEvent(u.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case"<":{let y=(c=this.mediaStore.getState().mediaPlaybackRate)!=null?c:1;k=Math.max(y-vA,nu).toFixed(2),v=new l.CustomEvent(u.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case">":{let y=(p=this.mediaStore.getState().mediaPlaybackRate)!=null?p:1;k=Math.min(y+vA,lu).toFixed(2),v=new l.CustomEvent(u.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:k}),this.dispatchEvent(v);break}case"/":case"?":{e.shiftKey&&Da(this,In,wA).call(this);break}case"p":{g=this.mediaStore.getState().mediaIsPip?u.MEDIA_EXIT_PIP_REQUEST:u.MEDIA_ENTER_PIP_REQUEST,v=new l.CustomEvent(g,{composed:!0,bubbles:!0}),this.dispatchEvent(v);break}default:break}}};It=new WeakMap;_a=new WeakMap;x=new WeakMap;Wt=new WeakMap;Ua=new WeakMap;Ke=new WeakMap;nr=new WeakMap;La=new WeakMap;lr=new WeakSet;fn=function(){var t;this.mediaStore=gA({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(m.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(m.DEFAULT_DURATION)?+this.getAttribute(m.DEFAULT_DURATION):void 0,defaultStreamType:(t=this.getAttribute(m.DEFAULT_STREAM_TYPE))!=null?t:void 0,liveEdgeOffset:this.hasAttribute(m.LIVE_EDGE_OFFSET)?+this.getAttribute(m.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(m.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(m.SEEK_TO_LIVE_OFFSET):this.hasAttribute(m.LIVE_EDGE_OFFSET)?+this.getAttribute(m.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(m.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(m.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(m.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(m.NO_SUBTITLES_LANG_PREF)}})};Vt=new WeakMap;dr=new WeakSet;vn=function(t){var e;let{metaKey:i,altKey:a,key:o,shiftKey:r}=t,s=r&&(o==="/"||o==="?");if(s&&((e=I(this,Wt))!=null&&e.open)){this.removeEventListener("keyup",I(this,Vt));return}if(i||a||!s&&!kA.includes(o)){this.removeEventListener("keyup",I(this,Vt));return}let d=t.target,A=d instanceof HTMLElement&&(d.tagName.toLowerCase()==="media-volume-range"||d.tagName.toLowerCase()==="media-time-range");[" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(o)&&!(I(this,It).contains(`no${o.toLowerCase()}`)||o===" "&&I(this,It).contains("nospace"))&&!A&&t.preventDefault(),this.addEventListener("keyup",I(this,Vt),{once:!0})};In=new WeakSet;wA=function(){I(this,Wt)||(Oe(this,Wt,O.createElement("media-keyboard-shortcuts-dialog")),this.appendChild(I(this,Wt))),I(this,Wt).open=!0};var du=Object.values(n),Au=Object.values(an),MA=t=>{var e,i,a,o;let{observedAttributes:r}=t.constructor;!r&&((e=t.nodeName)!=null&&e.includes("-"))&&(l.customElements.upgrade(t),{observedAttributes:r}=t.constructor);let s=(o=(a=(i=t?.getAttribute)==null?void 0:i.call(t,B.MEDIA_CHROME_ATTRIBUTES))==null?void 0:a.split)==null?void 0:o.call(a,/\s+/);return Array.isArray(r||s)?(r||s).filter(d=>du.includes(d)):[]},cu=t=>{var e,i;return(e=t.nodeName)!=null&&e.includes("-")&&l.customElements.get((i=t.nodeName)==null?void 0:i.toLowerCase())&&!(t instanceof l.customElements.get(t.nodeName.toLowerCase()))&&l.customElements.upgrade(t),Au.some(a=>a in t)},bn=t=>cu(t)||!!MA(t).length,IA=t=>{var e;return(e=t?.join)==null?void 0:e.call(t,":")},CA={[n.MEDIA_SUBTITLES_LIST]:ct,[n.MEDIA_SUBTITLES_SHOWING]:ct,[n.MEDIA_SEEKABLE]:IA,[n.MEDIA_BUFFERED]:t=>t?.map(IA).join(" "),[n.MEDIA_PREVIEW_COORDS]:t=>t?.join(" "),[n.MEDIA_RENDITION_LIST]:Rd,[n.MEDIA_AUDIO_TRACK_LIST]:Od},hu=async(t,e,i)=>{var a,o;if(t.isConnected||await Oo(0),typeof i=="boolean"||i==null)return b(t,e,i);if(typeof i=="number")return L(t,e,i);if(typeof i=="string")return T(t,e,i);if(Array.isArray(i)&&!i.length)return t.removeAttribute(e);let r=(o=(a=CA[e])==null?void 0:a.call(CA,i))!=null?o:i;return t.setAttribute(e,r)},uu=t=>{var e;return!!((e=t.closest)!=null&&e.call(t,'*[slot="media"]'))},Pt=(t,e)=>{if(uu(t))return;let i=(o,r)=>{var s,d;bn(o)&&r(o);let{children:A=[]}=o??{},c=(d=(s=o?.shadowRoot)==null?void 0:s.children)!=null?d:[];[...A,...c].forEach(f=>Pt(f,r))},a=t?.nodeName.toLowerCase();if(a.includes("-")&&!bn(t)){l.customElements.whenDefined(a).then(()=>{i(t,e)});return}i(t,e)},bA=(t,e,i)=>{t.forEach(a=>{if(e in a){a[e]=i;return}let o=MA(a),r=e.toLowerCase();o.includes(r)&&hu(a,r,i)})},mu=(t,e,i)=>{Pt(t,e);let a=p=>{var f;let E=(f=p?.composedPath()[0])!=null?f:p.target;e(E)},o=p=>{var f;let E=(f=p?.composedPath()[0])!=null?f:p.target;i(E)};t.addEventListener(u.REGISTER_MEDIA_STATE_RECEIVER,a),t.addEventListener(u.UNREGISTER_MEDIA_STATE_RECEIVER,o);let r=p=>{p.forEach(f=>{let{addedNodes:E=[],removedNodes:g=[],type:k,target:v,attributeName:D}=f;k==="childList"?(Array.prototype.forEach.call(E,y=>Pt(y,e)),Array.prototype.forEach.call(g,y=>Pt(y,i))):k==="attributes"&&D===B.MEDIA_CHROME_ATTRIBUTES&&(bn(v)?e(v):i(v))})},s=[],d=p=>{let f=p.target;f.name!=="media"&&(s.forEach(E=>Pt(E,i)),s=[...f.assignedElements({flatten:!0})],s.forEach(E=>Pt(E,e)))};t.addEventListener("slotchange",d);let A=new MutationObserver(r);return A.observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{Pt(t,i),t.removeEventListener("slotchange",d),A.disconnect(),t.removeEventListener(u.REGISTER_MEDIA_STATE_RECEIVER,a),t.removeEventListener(u.UNREGISTER_MEDIA_STATE_RECEIVER,o)}};l.customElements.get("media-controller")||l.customElements.define("media-controller",Cn);var Ti={PLACEMENT:"placement",BOUNDS:"bounds"};function pu(t){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}var Si=class extends l.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!Wo(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let i=this.placement;if(i==="left"||i==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}let a=getComputedStyle(this),o=(e=Re(this,"#"+this.bounds))!=null?e:G(this);if(!o)return;let{x:r,width:s}=o.getBoundingClientRect(),{x:d,width:A}=this.getBoundingClientRect(),c=d+A,p=r+s,f=a.getPropertyValue("--media-tooltip-offset-x"),E=f?parseFloat(f.replace("px","")):0,g=a.getPropertyValue("--media-tooltip-container-margin"),k=g?parseFloat(g.replace("px","")):0,v=d-r+E-k,D=c-p+E+k;if(v<0){this.style.setProperty("--media-tooltip-offset-x",`${v}px`);return}if(D>0){this.style.setProperty("--media-tooltip-offset-x",`${D}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[Ti.PLACEMENT,Ti.BOUNDS]}get placement(){return M(this,Ti.PLACEMENT)}set placement(e){T(this,Ti.PLACEMENT,e)}get bounds(){return M(this,Ti.BOUNDS)}set bounds(e){T(this,Ti.BOUNDS,e)}};Si.shadowRootOptions={mode:"open"};Si.getTemplateHTML=pu;l.customElements.get("media-tooltip")||l.customElements.define("media-tooltip",Si);var Ar=Si;var Mn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},$=(t,e,i)=>(Mn(t,e,"read from private field"),i?i.call(t):e.get(t)),Bi=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},cr=(t,e,i,a)=>(Mn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),gu=(t,e,i)=>(Mn(t,e,"access private method"),i),He,Di,bt,yi,hr,kn,TA,Ct={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};function Eu(t,e={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${Ar.shadowRootOptions.mode}">
          ${Ar.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(t)}
        </slot>
      </media-tooltip>
    </slot>
  `}function fu(t,e){return`
    <slot></slot>
  `}function vu(){return""}var Q=class extends l.HTMLElement{constructor(){if(super(),Bi(this,kn),Bi(this,He,void 0),this.preventClick=!1,this.tooltipEl=null,Bi(this,Di,e=>{this.preventClick||this.handleClick(e),setTimeout($(this,bt),0)}),Bi(this,bt,()=>{var e,i;(i=(e=this.tooltipEl)==null?void 0:e.updateXOffset)==null||i.call(e)}),Bi(this,yi,e=>{let{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",$(this,yi));return}this.preventClick||this.handleClick(e)}),Bi(this,hr,e=>{let{metaKey:i,altKey:a,key:o}=e;if(i||a||!this.keysUsed.includes(o)){this.removeEventListener("keyup",$(this,yi));return}this.addEventListener("keyup",$(this,yi),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",Ct.TOOLTIP_PLACEMENT,B.MEDIA_CONTROLLER,n.MEDIA_LANG]}enable(){this.addEventListener("click",$(this,Di)),this.addEventListener("keydown",$(this,hr)),this.tabIndex=0}disable(){this.removeEventListener("click",$(this,Di)),this.removeEventListener("keydown",$(this,hr)),this.removeEventListener("keyup",$(this,yi)),this.tabIndex=-1}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===B.MEDIA_CONTROLLER?(i&&((r=(o=$(this,He))==null?void 0:o.unassociateElement)==null||r.call(o,this),cr(this,He,null)),a&&this.isConnected&&(cr(this,He,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=$(this,He))==null?void 0:d.associateElement)==null||A.call(d,this))):e==="disabled"&&a!==i?a==null?this.enable():this.disable():e===Ct.TOOLTIP_PLACEMENT&&this.tooltipEl&&a!==i?this.tooltipEl.placement=a:e===n.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),$(this,bt).call(this)}connectedCallback(){var e,i,a;let{style:o}=Y(this.shadowRoot,":host");o.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let r=this.getAttribute(B.MEDIA_CONTROLLER);r&&(cr(this,He,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=$(this,He))==null?void 0:i.associateElement)==null||a.call(i,this)),l.customElements.whenDefined("media-tooltip").then(()=>gu(this,kn,TA).call(this))}disconnectedCallback(){var e,i;this.disable(),(i=(e=$(this,He))==null?void 0:e.unassociateElement)==null||i.call(e,this),cr(this,He,null),this.removeEventListener("mouseenter",$(this,bt)),this.removeEventListener("focus",$(this,bt)),this.removeEventListener("click",$(this,Di))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return M(this,Ct.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){T(this,Ct.TOOLTIP_PLACEMENT,e)}get mediaController(){return M(this,B.MEDIA_CONTROLLER)}set mediaController(e){T(this,B.MEDIA_CONTROLLER,e)}get disabled(){return C(this,Ct.DISABLED)}set disabled(e){b(this,Ct.DISABLED,e)}get noTooltip(){return C(this,Ct.NO_TOOLTIP)}set noTooltip(e){b(this,Ct.NO_TOOLTIP,e)}handleClick(e){}};He=new WeakMap;Di=new WeakMap;bt=new WeakMap;yi=new WeakMap;hr=new WeakMap;kn=new WeakSet;TA=function(){this.addEventListener("mouseenter",$(this,bt)),this.addEventListener("focus",$(this,bt)),this.addEventListener("click",$(this,Di));let t=this.tooltipPlacement;t&&this.tooltipEl&&(this.tooltipEl.placement=t)};Q.shadowRootOptions={mode:"open"};Q.getTemplateHTML=Eu;Q.getSlotTemplateHTML=fu;Q.getTooltipContentHTML=vu;l.customElements.get("media-chrome-button")||l.customElements.define("media-chrome-button",Q);var SA=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`;function Iu(t){return`
    <style>
      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${SA}</slot>
      <slot name="exit">${SA}</slot>
    </slot>
  `}function Cu(){return`
    <slot name="tooltip-enter">${h("start airplay")}</slot>
    <slot name="tooltip-exit">${h("stop airplay")}</slot>
  `}var BA=t=>{let e=t.mediaIsAirplaying?h("stop airplay"):h("start airplay");t.setAttribute("aria-label",e)},xa=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_AIRPLAYING,n.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),BA(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_AIRPLAYING&&BA(this)}get mediaIsAirplaying(){return C(this,n.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){b(this,n.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return M(this,n.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){T(this,n.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new l.CustomEvent(u.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}};xa.getSlotTemplateHTML=Iu;xa.getTooltipContentHTML=Cu;l.customElements.get("media-airplay-button")||l.customElements.define("media-airplay-button",xa);var bu=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,wu=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;function ku(t){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${bu}</slot>
      <slot name="off">${wu}</slot>
    </slot>
  `}function Mu(){return`
    <slot name="tooltip-enable">${h("Enable captions")}</slot>
    <slot name="tooltip-disable">${h("Disable captions")}</slot>
  `}var yA=t=>{t.setAttribute("aria-checked",ir(t).toString())},Qa=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_SUBTITLES_LIST,n.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","button"),this.setAttribute("aria-label",h("closed captions")),yA(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_SUBTITLES_SHOWING&&yA(this)}get mediaSubtitlesList(){return DA(this,n.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){_A(this,n.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return DA(this,n.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){_A(this,n.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new l.CustomEvent(u.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};Qa.getSlotTemplateHTML=ku;Qa.getTooltipContentHTML=Mu;var DA=(t,e)=>{let i=t.getAttribute(e);return i?Nt(i):[]},_A=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}let a=ct(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-button")||l.customElements.define("media-captions-button",Qa);var Tu='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>',Su='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>';function Bu(t){return`
    <style>
      :host([${n.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Tu}</slot>
      <slot name="exit">${Su}</slot>
    </slot>
  `}function yu(){return`
    <slot name="tooltip-enter">${h("Start casting")}</slot>
    <slot name="tooltip-exit">${h("Stop casting")}</slot>
  `}var UA=t=>{let e=t.mediaIsCasting?h("stop casting"):h("start casting");t.setAttribute("aria-label",e)},Ra=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_CASTING,n.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),UA(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_CASTING&&UA(this)}get mediaIsCasting(){return C(this,n.MEDIA_IS_CASTING)}set mediaIsCasting(e){b(this,n.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return M(this,n.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){T(this,n.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?u.MEDIA_EXIT_CAST_REQUEST:u.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};Ra.getSlotTemplateHTML=Bu;Ra.getTooltipContentHTML=yu;l.customElements.get("media-cast-button")||l.customElements.define("media-cast-button",Ra);var Un=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},qt=(t,e,i)=>(Un(t,e,"read from private field"),i?i.call(t):e.get(t)),ht=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ln=(t,e,i,a)=>(Un(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Jt=(t,e,i)=>(Un(t,e,"access private method"),i),mr,Oa,zt,ur,Tn,Sn,LA,Bn,xA,yn,QA,Dn,RA,_n,FA;function Du(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(t)}
  `}function _u(t){return`
    <slot id="content"></slot>
  `}var Fa={OPEN:"open",ANCHOR:"anchor"},Ne=class extends l.HTMLElement{constructor(){super(),ht(this,ur),ht(this,Sn),ht(this,Bn),ht(this,yn),ht(this,Dn),ht(this,_n),ht(this,mr,!1),ht(this,Oa,null),ht(this,zt,null)}static get observedAttributes(){return[Fa.OPEN,Fa.ANCHOR]}get open(){return C(this,Fa.OPEN)}set open(e){b(this,Fa.OPEN,e)}handleEvent(e){switch(e.type){case"invoke":Jt(this,yn,QA).call(this,e);break;case"focusout":Jt(this,Dn,RA).call(this,e);break;case"keydown":Jt(this,_n,FA).call(this,e);break}}connectedCallback(){Jt(this,ur,Tn).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,i,a){Jt(this,ur,Tn).call(this),e===Fa.OPEN&&a!==i&&(this.open?Jt(this,Sn,LA).call(this):Jt(this,Bn,xA).call(this))}focus(){Ln(this,Oa,ba());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||i)return;let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');a?.focus()}get keysUsed(){return["Escape","Tab"]}};mr=new WeakMap;Oa=new WeakMap;zt=new WeakMap;ur=new WeakSet;Tn=function(){if(!qt(this,mr)&&(Ln(this,mr,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let t=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(t),queueMicrotask(()=>{let{style:e}=Y(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}};Sn=new WeakSet;LA=function(){var t;(t=qt(this,zt))==null||t.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})};Bn=new WeakSet;xA=function(){var t;(t=qt(this,zt))==null||t.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))};yn=new WeakSet;QA=function(t){Ln(this,zt,t.relatedTarget),de(this,t.relatedTarget)||(this.open=!this.open)};Dn=new WeakSet;RA=function(t){var e;de(this,t.relatedTarget)||((e=qt(this,Oa))==null||e.focus(),qt(this,zt)&&qt(this,zt)!==t.relatedTarget&&this.open&&(this.open=!1))};_n=new WeakSet;FA=function(t){var e,i,a,o,r;let{key:s,ctrlKey:d,altKey:A,metaKey:c}=t;d||A||c||this.keysUsed.includes(s)&&(t.preventDefault(),t.stopPropagation(),s==="Tab"?(t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(o=(a=this.nextElementSibling)==null?void 0:a.focus)==null||o.call(a),this.blur()):s==="Escape"&&((r=qt(this,Oa))==null||r.focus(),this.open=!1))};Ne.shadowRootOptions={mode:"open"};Ne.getTemplateHTML=Du;Ne.getSlotTemplateHTML=_u;l.customElements.get("media-chrome-dialog")||l.customElements.define("media-chrome-dialog",Ne);var Hn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},z=(t,e,i)=>(Hn(t,e,"read from private field"),i?i.call(t):e.get(t)),se=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},wt=(t,e,i,a)=>(Hn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),De=(t,e,i)=>(Hn(t,e,"access private method"),i),Ge,kr,pr,gr,_e,br,Er,fr,vr,Nn,OA,Ir,xn,Cr,Qn,wr,Gn,Rn,KA,Fn,HA,On,NA,Kn,GA;function Uu(t){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, -7px);
        height: var(--media-time-range-hover-height, max(100% + 7px, 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, -5px);
          height: var(--media-time-range-hover-height, max(100% + 5px, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(t)}
    </div>
    <div id="rightgap"></div>
  `}function Lu(t){return""}var Ye=class extends l.HTMLElement{constructor(){if(super(),se(this,Nn),se(this,Ir),se(this,Cr),se(this,wr),se(this,Rn),se(this,Fn),se(this,On),se(this,Kn),se(this,Ge,void 0),se(this,kr,void 0),se(this,pr,void 0),se(this,gr,void 0),se(this,_e,{}),se(this,br,[]),se(this,Er,()=>{if(this.range.matches(":focus-visible")){let{style:e}=Y(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),se(this,fr,()=>{let{style:e}=Y(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),se(this,vr,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.container=this.shadowRoot.querySelector("#container"),wt(this,pr,this.shadowRoot.querySelector("#startpoint")),wt(this,gr,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",B.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===B.MEDIA_CONTROLLER?(i&&((r=(o=z(this,Ge))==null?void 0:o.unassociateElement)==null||r.call(o,this),wt(this,Ge,null)),a&&this.isConnected&&(wt(this,Ge,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=z(this,Ge))==null?void 0:d.associateElement)==null||A.call(d,this))):(e==="disabled"||e==="aria-disabled"&&i!==a)&&(a==null?(this.range.removeAttribute(e),De(this,Ir,xn).call(this)):(this.range.setAttribute(e,a),De(this,Cr,Qn).call(this)))}connectedCallback(){var e,i,a;let{style:o}=Y(this.shadowRoot,":host");o.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),z(this,_e).pointer=Y(this.shadowRoot,"#pointer"),z(this,_e).progress=Y(this.shadowRoot,"#progress"),z(this,_e).thumb=Y(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),z(this,_e).activeSegment=Y(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let r=this.getAttribute(B.MEDIA_CONTROLLER);r&&(wt(this,Ge,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=z(this,Ge))==null?void 0:i.associateElement)==null||a.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",z(this,Er)),this.shadowRoot.addEventListener("focusout",z(this,fr)),De(this,Ir,xn).call(this),lt(this.container,z(this,vr))}disconnectedCallback(){var e,i;De(this,Cr,Qn).call(this),(i=(e=z(this,Ge))==null?void 0:e.unassociateElement)==null||i.call(e,this),wt(this,Ge,null),this.shadowRoot.removeEventListener("focusin",z(this,Er)),this.shadowRoot.removeEventListener("focusout",z(this,fr)),dt(this.container,z(this,vr))}updatePointerBar(e){var i;(i=z(this,_e).pointer)==null||i.style.setProperty("width",`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,i;let a=this.range.valueAsNumber*100;(e=z(this,_e).progress)==null||e.style.setProperty("width",`${a}%`),(i=z(this,_e).thumb)==null||i.style.setProperty("left",`${a}%`)}updateSegments(e){let i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!e?.length),!e?.length)return;let a=[...new Set([+this.range.min,...e.flatMap(r=>[r.start,r.end]),+this.range.max])];wt(this,br,[...a]);let o=a.pop();for(let[r,s]of a.entries()){let[d,A]=[r===0,r===a.length-1],c=d?"calc(var(--segments-gap) / -1)":`${s*100}%`,f=`calc(${((A?o:a[r+1])-s)*100}%${d||A?"":" - var(--segments-gap)"})`,E=O.createElementNS("http://www.w3.org/2000/svg","rect"),g=wa(this.shadowRoot,`#segments-clipping rect:nth-child(${r+1})`);g.style.setProperty("x",c),g.style.setProperty("width",f),i.append(E)}}getPointerRatio(e){return Zd(e.clientX,e.clientY,z(this,pr).getBoundingClientRect(),z(this,gr).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":De(this,Kn,GA).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":De(this,Rn,KA).call(this,e);break;case"pointerdown":De(this,wr,Gn).call(this,e);break;case"pointerup":De(this,Fn,HA).call(this);break;case"pointerleave":De(this,On,NA).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}};Ge=new WeakMap;kr=new WeakMap;pr=new WeakMap;gr=new WeakMap;_e=new WeakMap;br=new WeakMap;Er=new WeakMap;fr=new WeakMap;vr=new WeakMap;Nn=new WeakSet;OA=function(t){let e=z(this,_e).activeSegment;if(!e)return;let i=this.getPointerRatio(t),o=`#segments-clipping rect:nth-child(${z(this,br).findIndex((r,s,d)=>{let A=d[s+1];return A!=null&&i>=r&&i<=A})+1})`;(e.selectorText!=o||!e.style.transform)&&(e.selectorText=o,e.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))};Ir=new WeakSet;xn=function(){this.hasAttribute("disabled")||!this.isConnected||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))};Cr=new WeakSet;Qn=function(){var t,e;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointerup",this),(e=l.window)==null||e.removeEventListener("pointermove",this)};wr=new WeakSet;Gn=function(t){var e;wt(this,kr,t.composedPath().includes(this.range)),(e=l.window)==null||e.addEventListener("pointerup",this,{once:!0})};Rn=new WeakSet;KA=function(t){var e;t.pointerType!=="mouse"&&De(this,wr,Gn).call(this,t),this.addEventListener("pointerleave",this,{once:!0}),(e=l.window)==null||e.addEventListener("pointermove",this)};Fn=new WeakSet;HA=function(){var t;(t=l.window)==null||t.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")};On=new WeakSet;NA=function(){var t,e;this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(e=z(this,_e).activeSegment)==null||e.style.removeProperty("transform")};Kn=new WeakSet;GA=function(t){t.pointerType==="pen"&&t.buttons===0||(this.toggleAttribute("dragging",t.buttons===1||t.pointerType!=="mouse"),this.updatePointerBar(t),De(this,Nn,OA).call(this,t),this.dragging&&(t.pointerType!=="mouse"||!z(this,kr))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(t),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))};Ye.shadowRootOptions={mode:"open"};Ye.getTemplateHTML=Uu;Ye.getContainerTemplateHTML=Lu;l.customElements.get("media-chrome-range")||l.customElements.define("media-chrome-range",Ye);var YA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Mr=(t,e,i)=>(YA(t,e,"read from private field"),i?i.call(t):e.get(t)),xu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Tr=(t,e,i,a)=>(YA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Pe;function Qu(t){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}var Ka=class extends l.HTMLElement{constructor(){if(super(),xu(this,Pe,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[B.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===B.MEDIA_CONTROLLER&&(i&&((r=(o=Mr(this,Pe))==null?void 0:o.unassociateElement)==null||r.call(o,this),Tr(this,Pe,null)),a&&this.isConnected&&(Tr(this,Pe,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=Mr(this,Pe))==null?void 0:d.associateElement)==null||A.call(d,this)))}connectedCallback(){var e,i,a;let o=this.getAttribute(B.MEDIA_CONTROLLER);o&&(Tr(this,Pe,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(a=(i=Mr(this,Pe))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Mr(this,Pe))==null?void 0:e.unassociateElement)==null||i.call(e,this),Tr(this,Pe,null)}};Pe=new WeakMap;Ka.shadowRootOptions={mode:"open"};Ka.getTemplateHTML=Qu;l.customElements.get("media-control-bar")||l.customElements.define("media-control-bar",Ka);var PA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Sr=(t,e,i)=>(PA(t,e,"read from private field"),i?i.call(t):e.get(t)),Ru=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Br=(t,e,i,a)=>(PA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),We;function Fu(t,e={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: inset 0 0 0 2px rgb(27 127 204 / .9);
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}
  `}function Ou(t,e){return`
    <slot></slot>
  `}var me=class extends l.HTMLElement{constructor(){if(super(),Ru(this,We,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[B.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===B.MEDIA_CONTROLLER&&(i&&((r=(o=Sr(this,We))==null?void 0:o.unassociateElement)==null||r.call(o,this),Br(this,We,null)),a&&this.isConnected&&(Br(this,We,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=Sr(this,We))==null?void 0:d.associateElement)==null||A.call(d,this)))}connectedCallback(){var e,i,a;let{style:o}=Y(this.shadowRoot,":host");o.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let r=this.getAttribute(B.MEDIA_CONTROLLER);r&&(Br(this,We,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Sr(this,We))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Sr(this,We))==null?void 0:e.unassociateElement)==null||i.call(e,this),Br(this,We,null)}};We=new WeakMap;me.shadowRootOptions={mode:"open"};me.getTemplateHTML=Fu;me.getSlotTemplateHTML=Ou;l.customElements.get("media-text-display")||l.customElements.define("media-text-display",me);var VA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},WA=(t,e,i)=>(VA(t,e,"read from private field"),i?i.call(t):e.get(t)),Ku=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Hu=(t,e,i,a)=>(VA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ha;function Nu(t,e){return`
    <slot>${Se(e.mediaDuration)}</slot>
  `}var yr=class extends me{constructor(){var e;super(),Ku(this,Ha,void 0),Hu(this,Ha,this.shadowRoot.querySelector("slot")),WA(this,Ha).textContent=Se((e=this.mediaDuration)!=null?e:0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_DURATION]}attributeChangedCallback(e,i,a){e===n.MEDIA_DURATION&&(WA(this,Ha).textContent=Se(+a)),super.attributeChangedCallback(e,i,a)}get mediaDuration(){return _(this,n.MEDIA_DURATION)}set mediaDuration(e){L(this,n.MEDIA_DURATION,e)}};Ha=new WeakMap;yr.getSlotTemplateHTML=Nu;l.customElements.get("media-duration-display")||l.customElements.define("media-duration-display",yr);var Gu={2:h("Network Error"),3:h("Decode Error"),4:h("Source Not Supported"),5:h("Encryption Error")},Yu={2:h("A network error caused the media download to fail."),3:h("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:h("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:h("The media is encrypted and there are no keys to decrypt it.")},Dr=t=>{var e,i;return t.code===1?null:{title:(e=Gu[t.code])!=null?e:`Error ${t.code}`,message:(i=Yu[t.code])!=null?i:t.message}};var qA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Pu=(t,e,i)=>(qA(t,e,"read from private field"),i?i.call(t):e.get(t)),Wu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Vu=(t,e,i,a)=>(qA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),_r;function Ju(t){return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t.mediaerrorcode}" id="content">
      ${zA({code:+t.mediaerrorcode,message:t.mediaerrormessage})}
    </slot>
  `}function qu(t){return t.code&&Dr(t)!==null}function zA(t){var e;let{title:i,message:a}=(e=Dr(t))!=null?e:{},o="";return i&&(o+=`<slot name="error-${t.code}-title"><h3>${i}</h3></slot>`),a&&(o+=`<slot name="error-${t.code}-message"><p>${a}</p></slot>`),o}var JA=[n.MEDIA_ERROR_CODE,n.MEDIA_ERROR_MESSAGE],Na=class extends Ne{constructor(){super(...arguments),Wu(this,_r,null)}static get observedAttributes(){return[...super.observedAttributes,...JA]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,i,a){var o;if(super.attributeChangedCallback(e,i,a),!JA.includes(e))return;let r=(o=this.mediaError)!=null?o:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=qu(r),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(r),!this.hasAttribute("aria-label"))){let{title:s}=Dr(r);s&&this.setAttribute("aria-label",s)}}get mediaError(){return Pu(this,_r)}set mediaError(e){Vu(this,_r,e)}get mediaErrorCode(){return _(this,"mediaerrorcode")}set mediaErrorCode(e){L(this,"mediaerrorcode",e)}get mediaErrorMessage(){return M(this,"mediaerrormessage")}set mediaErrorMessage(e){T(this,"mediaerrormessage",e)}};_r=new WeakMap;Na.getSlotTemplateHTML=Ju;Na.formatErrorMessage=zA;l.customElements.get("media-error-dialog")||l.customElements.define("media-error-dialog",Na);var zu=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},kt=(t,e,i)=>(zu(t,e,"read from private field"),i?i.call(t):e.get(t)),ZA=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},_i,Ui;function Zu(t){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${ju()}
    </slot>
  `}function ju(){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${[{keys:["Space","k"],description:"Toggle Playback"},{keys:["m"],description:"Toggle mute"},{keys:["f"],description:"Toggle fullscreen"},{keys:["c"],description:"Toggle captions or subtitles, if available"},{keys:["p"],description:"Toggle Picture in Picture"},{keys:["\u2190","j"],description:"Seek back 10s"},{keys:["\u2192","l"],description:"Seek forward 10s"},{keys:["\u2191"],description:"Turn volume up"},{keys:["\u2193"],description:"Turn volume down"},{keys:["< (SHIFT+,)"],description:"Decrease playback rate"},{keys:["> (SHIFT+.)"],description:"Increase playback rate"}].map(({keys:i,description:a})=>`
      <tr>
        <td>
          <div class="key-combo">${i.map((r,s)=>s>0?`<span class="key-separator">or</span><span class="key">${r}</span>`:`<span class="key">${r}</span>`).join("")}</div>
        </td>
        <td class="description">${a}</td>
      </tr>
    `).join("")}</table>
  `}var Ur=class extends Ne{constructor(){super(...arguments),ZA(this,_i,e=>{var i;if(!this.open)return;let a=(i=this.shadowRoot)==null?void 0:i.querySelector("#content");if(!a)return;let o=e.composedPath(),r=o[0]===this||o.includes(this),s=o.includes(a);r&&!s&&(this.open=!1)}),ZA(this,Ui,e=>{if(!this.open)return;let i=e.shiftKey&&(e.key==="/"||e.key==="?");(e.key==="Escape"||i)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(this.open=!1,e.preventDefault(),e.stopPropagation())})}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",kt(this,_i)),document.addEventListener("keydown",kt(this,Ui)))}disconnectedCallback(){this.removeEventListener("click",kt(this,_i)),document.removeEventListener("keydown",kt(this,Ui))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e==="open"&&(this.open?(this.addEventListener("click",kt(this,_i)),document.addEventListener("keydown",kt(this,Ui))):(this.removeEventListener("click",kt(this,_i)),document.removeEventListener("keydown",kt(this,Ui))))}};_i=new WeakMap;Ui=new WeakMap;Ur.getSlotTemplateHTML=Zu;l.customElements.get("media-keyboard-shortcuts-dialog")||l.customElements.define("media-keyboard-shortcuts-dialog",Ur);var XA=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Xu=(t,e,i)=>(XA(t,e,"read from private field"),i?i.call(t):e.get(t)),$u=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},em=(t,e,i,a)=>(XA(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Lr,tm=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,im=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;function am(t){return`
    <style>
      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${tm}</slot>
      <slot name="exit">${im}</slot>
    </slot>
  `}function om(){return`
    <slot name="tooltip-enter">${h("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${h("Exit fullscreen mode")}</slot>
  `}var jA=t=>{let e=t.mediaIsFullscreen?h("exit fullscreen mode"):h("enter fullscreen mode");t.setAttribute("aria-label",e)},Ga=class extends Q{constructor(){super(...arguments),$u(this,Lr,null)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_FULLSCREEN,n.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),jA(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_FULLSCREEN&&jA(this)}get mediaFullscreenUnavailable(){return M(this,n.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){T(this,n.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return C(this,n.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){b(this,n.MEDIA_IS_FULLSCREEN,e)}handleClick(e){em(this,Lr,e);let i=Xu(this,Lr)instanceof PointerEvent,a=this.mediaIsFullscreen?new l.CustomEvent(u.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new l.CustomEvent(u.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(a)}};Lr=new WeakMap;Ga.getSlotTemplateHTML=am;Ga.getTooltipContentHTML=om;l.customElements.get("media-fullscreen-button")||l.customElements.define("media-fullscreen-button",Ga);var{MEDIA_TIME_IS_LIVE:xr,MEDIA_PAUSED:Ya}=n,{MEDIA_SEEK_TO_LIVE_REQUEST:rm,MEDIA_PLAY_REQUEST:sm}=u,nm='<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>';function lm(t){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${xr}]:not([${Ya}])) slot[name=indicator] > *,
      :host([${xr}]:not([${Ya}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${xr}]:not([${Ya}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${nm}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${h("live")}</slot>
  `}var $A=t=>{var e;let i=t.mediaPaused||!t.mediaTimeIsLive,a=i?h("seek to live"):h("playing live");t.setAttribute("aria-label",a);let o=(e=t.shadowRoot)==null?void 0:e.querySelector('slot[name="text"]');o&&(o.textContent=h("live")),i?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled","true")},Qr=class extends Q{static get observedAttributes(){return[...super.observedAttributes,xr,Ya]}connectedCallback(){super.connectedCallback(),$A(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),$A(this)}get mediaPaused(){return C(this,n.MEDIA_PAUSED)}set mediaPaused(e){b(this,n.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return C(this,n.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){b(this,n.MEDIA_TIME_IS_LIVE,e)}handleClick(){!this.mediaPaused&&this.mediaTimeIsLive||(this.dispatchEvent(new l.CustomEvent(rm,{composed:!0,bubbles:!0})),this.hasAttribute(Ya)&&this.dispatchEvent(new l.CustomEvent(sm,{composed:!0,bubbles:!0})))}};Qr.getSlotTemplateHTML=lm;l.customElements.get("media-live-button")||l.customElements.define("media-live-button",Qr);var tc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Pa=(t,e,i)=>(tc(t,e,"read from private field"),i?i.call(t):e.get(t)),ec=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Wa=(t,e,i,a)=>(tc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ve,Fr,Rr={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},ic=500,dm=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;function Am(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${ic}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${dm}</slot>
    <div id="status" role="status" aria-live="polite">${h("media loading")}</div>
  `}var Va=class extends l.HTMLElement{constructor(){if(super(),ec(this,Ve,void 0),ec(this,Fr,ic),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[B.MEDIA_CONTROLLER,n.MEDIA_PAUSED,n.MEDIA_LOADING,Rr.LOADING_DELAY]}attributeChangedCallback(e,i,a){var o,r,s,d,A;e===Rr.LOADING_DELAY&&i!==a?this.loadingDelay=Number(a):e===B.MEDIA_CONTROLLER&&(i&&((r=(o=Pa(this,Ve))==null?void 0:o.unassociateElement)==null||r.call(o,this),Wa(this,Ve,null)),a&&this.isConnected&&(Wa(this,Ve,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=Pa(this,Ve))==null?void 0:d.associateElement)==null||A.call(d,this)))}connectedCallback(){var e,i,a;let o=this.getAttribute(B.MEDIA_CONTROLLER);o&&(Wa(this,Ve,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(a=(i=Pa(this,Ve))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Pa(this,Ve))==null?void 0:e.unassociateElement)==null||i.call(e,this),Wa(this,Ve,null)}get loadingDelay(){return Pa(this,Fr)}set loadingDelay(e){Wa(this,Fr,e);let{style:i}=Y(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return C(this,n.MEDIA_PAUSED)}set mediaPaused(e){b(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return C(this,n.MEDIA_LOADING)}set mediaLoading(e){b(this,n.MEDIA_LOADING,e)}get mediaController(){return M(this,B.MEDIA_CONTROLLER)}set mediaController(e){T(this,B.MEDIA_CONTROLLER,e)}get noAutohide(){return C(this,Rr.NO_AUTOHIDE)}set noAutohide(e){b(this,Rr.NO_AUTOHIDE,e)}};Ve=new WeakMap;Fr=new WeakMap;Va.shadowRootOptions={mode:"open"};Va.getTemplateHTML=Am;l.customElements.get("media-loading-indicator")||l.customElements.define("media-loading-indicator",Va);var cm=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,ac=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,hm=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;function um(t){return`
    <style>
      :host(:not([${n.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${n.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${cm}</slot>
      <slot name="low">${ac}</slot>
      <slot name="medium">${ac}</slot>
      <slot name="high">${hm}</slot>
    </slot>
  `}function mm(){return`
    <slot name="tooltip-mute">${h("Mute")}</slot>
    <slot name="tooltip-unmute">${h("Unmute")}</slot>
  `}var oc=t=>{let i=t.mediaVolumeLevel==="off"?h("unmute"):h("mute");t.setAttribute("aria-label",i)},Ja=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),oc(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_VOLUME_LEVEL&&oc(this)}get mediaVolumeLevel(){return M(this,n.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){T(this,n.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel==="off"?u.MEDIA_UNMUTE_REQUEST:u.MEDIA_MUTE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};Ja.getSlotTemplateHTML=um;Ja.getTooltipContentHTML=mm;l.customElements.get("media-mute-button")||l.customElements.define("media-mute-button",Ja);var rc=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;function pm(t){return`
    <style>
      :host([${n.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${rc}</slot>
      <slot name="exit">${rc}</slot>
    </slot>
  `}function gm(){return`
    <slot name="tooltip-enter">${h("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${h("Exit picture in picture mode")}</slot>
  `}var sc=t=>{let e=t.mediaIsPip?h("exit picture in picture mode"):h("enter picture in picture mode");t.setAttribute("aria-label",e)},qa=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_PIP,n.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),sc(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_PIP&&sc(this)}get mediaPipUnavailable(){return M(this,n.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){T(this,n.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return C(this,n.MEDIA_IS_PIP)}set mediaIsPip(e){b(this,n.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?u.MEDIA_EXIT_PIP_REQUEST:u.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};qa.getSlotTemplateHTML=pm;qa.getTooltipContentHTML=gm;l.customElements.get("media-pip-button")||l.customElements.define("media-pip-button",qa);var Em=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Li=(t,e,i)=>(Em(t,e,"read from private field"),i?i.call(t):e.get(t)),fm=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Mt,Yn={RATES:"rates"},Pn=[1,1.2,1.5,1.7,2],Zt=1;function vm(t){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t.mediaplaybackrate||Zt}x</slot>
  `}function Im(){return h("Playback rate")}var za=class extends Q{constructor(){var e;super(),fm(this,Mt,new vt(this,Yn.RATES,{defaultValue:Pn})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${(e=this.mediaPlaybackRate)!=null?e:Zt}x`}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PLAYBACK_RATE,Yn.RATES]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),e===Yn.RATES&&(Li(this,Mt).value=a),e===n.MEDIA_PLAYBACK_RATE){let o=a?+a:Number.NaN,r=Number.isNaN(o)?Zt:o;this.container.innerHTML=`${r}x`,this.setAttribute("aria-label",h("Playback rate {playbackRate}",{playbackRate:r}))}}get rates(){return Li(this,Mt)}set rates(e){e?Array.isArray(e)?Li(this,Mt).value=e.join(" "):typeof e=="string"&&(Li(this,Mt).value=e):Li(this,Mt).value=""}get mediaPlaybackRate(){return _(this,n.MEDIA_PLAYBACK_RATE,Zt)}set mediaPlaybackRate(e){L(this,n.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,i;let a=Array.from(Li(this,Mt).values(),s=>+s).sort((s,d)=>s-d),o=(i=(e=a.find(s=>s>this.mediaPlaybackRate))!=null?e:a[0])!=null?i:Zt,r=new l.CustomEvent(u.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:o});this.dispatchEvent(r)}};Mt=new WeakMap;za.getSlotTemplateHTML=vm;za.getTooltipContentHTML=Im;l.customElements.get("media-playback-rate-button")||l.customElements.define("media-playback-rate-button",za);var Cm=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,bm=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;function wm(t){return`
    <style>
      :host([${n.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${n.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${Cm}</slot>
      <slot name="pause">${bm}</slot>
    </slot>
  `}function km(){return`
    <slot name="tooltip-play">${h("Play")}</slot>
    <slot name="tooltip-pause">${h("Pause")}</slot>
  `}var nc=t=>{let e=t.mediaPaused?h("play"):h("pause");t.setAttribute("aria-label",e)},Za=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),nc(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PAUSED||e===n.MEDIA_LANG)&&nc(this)}get mediaPaused(){return C(this,n.MEDIA_PAUSED)}set mediaPaused(e){b(this,n.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?u.MEDIA_PLAY_REQUEST:u.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};Za.getSlotTemplateHTML=wm;Za.getTooltipContentHTML=km;l.customElements.get("media-play-button")||l.customElements.define("media-play-button",Za);var Je={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"};function Mm(t){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `}var Tm=t=>{t.style.removeProperty("background-image")},Sm=(t,e)=>{t.style["background-image"]=`url('${e}')`},ja=class extends l.HTMLElement{static get observedAttributes(){return[Je.PLACEHOLDER_SRC,Je.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,i,a){e===Je.SRC&&(a==null?this.image.removeAttribute(Je.SRC):this.image.setAttribute(Je.SRC,a)),e===Je.PLACEHOLDER_SRC&&(a==null?Tm(this.image):Sm(this.image,a))}get placeholderSrc(){return M(this,Je.PLACEHOLDER_SRC)}set placeholderSrc(e){T(this,Je.SRC,e)}get src(){return M(this,Je.SRC)}set src(e){T(this,Je.SRC,e)}};ja.shadowRootOptions={mode:"open"};ja.getTemplateHTML=Mm;l.customElements.get("media-poster-image")||l.customElements.define("media-poster-image",ja);var lc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Bm=(t,e,i)=>(lc(t,e,"read from private field"),i?i.call(t):e.get(t)),ym=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Dm=(t,e,i,a)=>(lc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Or,Wn=class extends me{constructor(){super(),ym(this,Or,void 0),Dm(this,Or,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_LANG]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PREVIEW_CHAPTER||e===n.MEDIA_LANG)&&a!==i&&a!=null)if(Bm(this,Or).textContent=a,a!==""){let o=h("chapter: {chapterName}",{chapterName:a});this.setAttribute("aria-valuetext",o)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return M(this,n.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){T(this,n.MEDIA_PREVIEW_CHAPTER,e)}};Or=new WeakMap;l.customElements.get("media-preview-chapter-display")||l.customElements.define("media-preview-chapter-display",Wn);var dc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Kr=(t,e,i)=>(dc(t,e,"read from private field"),i?i.call(t):e.get(t)),_m=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Hr=(t,e,i,a)=>(dc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),qe;function Um(t){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}var xi=class extends l.HTMLElement{constructor(){if(super(),_m(this,qe,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[B.MEDIA_CONTROLLER,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,i,a;let o=this.getAttribute(B.MEDIA_CONTROLLER);o&&(Hr(this,qe,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(a=(i=Kr(this,qe))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Kr(this,qe))==null?void 0:e.unassociateElement)==null||i.call(e,this),Hr(this,qe,null)}attributeChangedCallback(e,i,a){var o,r,s,d,A;[n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===B.MEDIA_CONTROLLER&&(i&&((r=(o=Kr(this,qe))==null?void 0:o.unassociateElement)==null||r.call(o,this),Hr(this,qe,null)),a&&this.isConnected&&(Hr(this,qe,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(A=(d=Kr(this,qe))==null?void 0:d.associateElement)==null||A.call(d,this)))}get mediaPreviewImage(){return M(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){T(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(n.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(n.MEDIA_PREVIEW_COORDS);return}this.setAttribute(n.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){let e=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(e&&i))return;let[a,o,r,s]=e,d=i.split("#")[0],A=getComputedStyle(this),{maxWidth:c,maxHeight:p,minWidth:f,minHeight:E}=A,g=A.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain",k,v;if(g==="fill"){let st=parseInt(c)/r,nt=parseInt(p)/s,va=parseInt(f)/r,Rt=parseInt(E)/s;k=st<1?st:Math.max(st,va),v=nt<1?nt:Math.max(nt,Rt)}else{let st=Math.min(parseInt(c)/r,parseInt(p)/s),nt=Math.max(parseInt(f)/r,parseInt(E)/s),Rt=st<1?st:nt>1?nt:1;k=Rt,v=Rt}let{style:D}=Y(this.shadowRoot,":host"),y=Y(this.shadowRoot,"img").style,le=this.shadowRoot.querySelector("img"),fa=Math.min(k,v)<1?"min":"max";D.setProperty(`${fa}-width`,"initial","important"),D.setProperty(`${fa}-height`,"initial","important"),D.width=`${r*k}px`,D.height=`${s*v}px`;let ui=()=>{y.width=`${this.imgWidth*k}px`,y.height=`${this.imgHeight*v}px`,y.display="block"};le.src!==d&&(le.onload=()=>{this.imgWidth=le.naturalWidth,this.imgHeight=le.naturalHeight,ui(),le.onload=null},le.src=d,ui()),ui(),y.transform=`translate(-${a*k}px, -${o*v}px)`}};qe=new WeakMap;xi.shadowRootOptions={mode:"open"};xi.getTemplateHTML=Um;l.customElements.get("media-preview-thumbnail")||l.customElements.define("media-preview-thumbnail",xi);var Nr=xi;var cc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ac=(t,e,i)=>(cc(t,e,"read from private field"),i?i.call(t):e.get(t)),Lm=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},xm=(t,e,i,a)=>(cc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Xa,Vn=class extends me{constructor(){super(),Lm(this,Xa,void 0),xm(this,Xa,this.shadowRoot.querySelector("slot")),Ac(this,Xa).textContent=Se(0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_PREVIEW_TIME&&a!=null&&(Ac(this,Xa).textContent=Se(parseFloat(a)))}get mediaPreviewTime(){return _(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){L(this,n.MEDIA_PREVIEW_TIME,e)}};Xa=new WeakMap;l.customElements.get("media-preview-time-display")||l.customElements.define("media-preview-time-display",Vn);var Qi={SEEK_OFFSET:"seekoffset"},Jn=30,Qm=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${t}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`;function Rm(t,e){return`
    <slot name="icon">${Qm(e.seekOffset)}</slot>
  `}var Fm=(t,e)=>{t.setAttribute("aria-label",h("seek back {seekOffset} seconds",{seekOffset:e}))};function Om(){return h("Seek backward")}var Km=0,$a=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,Qi.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=_(this,Qi.SEEK_OFFSET,Jn)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Fm(this,this.seekOffset),e===Qi.SEEK_OFFSET&&(this.seekOffset=_(this,Qi.SEEK_OFFSET,Jn))}get seekOffset(){return _(this,Qi.SEEK_OFFSET,Jn)}set seekOffset(e){L(this,Qi.SEEK_OFFSET,e),this.setAttribute("aria-label",h("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),Yo(Po(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return _(this,n.MEDIA_CURRENT_TIME,Km)}set mediaCurrentTime(e){L(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),i=new l.CustomEvent(u.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};$a.getSlotTemplateHTML=Rm;$a.getTooltipContentHTML=Om;l.customElements.get("media-seek-backward-button")||l.customElements.define("media-seek-backward-button",$a);var Ri={SEEK_OFFSET:"seekoffset"},qn=30,Hm=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${t}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`;function Nm(t,e){return`
    <slot name="icon">${Hm(e.seekOffset)}</slot>
  `}var Gm=(t,e)=>{t.setAttribute("aria-label",h("seek forward {seekOffset} seconds",{seekOffset:e}))};function Ym(){return h("Seek forward")}var Pm=0,eo=class extends Q{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,Ri.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=_(this,Ri.SEEK_OFFSET,qn)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Gm(this,this.seekOffset),e===Ri.SEEK_OFFSET&&(this.seekOffset=_(this,Ri.SEEK_OFFSET,qn))}get seekOffset(){return _(this,Ri.SEEK_OFFSET,qn)}set seekOffset(e){L(this,Ri.SEEK_OFFSET,e),this.setAttribute("aria-label",h("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),Yo(Po(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return _(this,n.MEDIA_CURRENT_TIME,Pm)}set mediaCurrentTime(e){L(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,i=new l.CustomEvent(u.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};eo.getSlotTemplateHTML=Nm;eo.getTooltipContentHTML=Ym;l.customElements.get("media-seek-forward-button")||l.customElements.define("media-seek-forward-button",eo);var jn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ue=(t,e,i)=>(jn(t,e,"read from private field"),i?i.call(t):e.get(t)),jt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Xn=(t,e,i,a)=>(jn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),St=(t,e,i)=>(jn(t,e,"access private method"),i),Fi,ze,Vr,$n,uc,Pr,el,to,Gr,Yr,zn,Tt={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},hc=[...Object.values(Tt),n.MEDIA_CURRENT_TIME,n.MEDIA_DURATION,n.MEDIA_SEEKABLE],mc=["Enter"," "],Wm="&nbsp;/&nbsp;",Zn=(t,{timesSep:e=Wm}={})=>{var i,a;let o=(i=t.mediaCurrentTime)!=null?i:0,[,r]=(a=t.mediaSeekable)!=null?a:[],s=0;Number.isFinite(t.mediaDuration)?s=t.mediaDuration:Number.isFinite(r)&&(s=r);let d=t.remaining?Se(0-(s-o)):Se(o);return t.showDuration?`${d}${e}${Se(s)}`:d},Vm=t=>{var e;let i=t.mediaCurrentTime,[,a]=(e=t.mediaSeekable)!=null?e:[],o=null;if(Number.isFinite(t.mediaDuration)?o=t.mediaDuration:Number.isFinite(a)&&(o=a),i==null||o===null){t.setAttribute("aria-valuetext",h("video not loaded, unknown time."));return}let r=t.remaining?Ft(0-(o-i)):Ft(i);if(!t.showDuration){t.setAttribute("aria-valuetext",r);return}let s=Ft(o),d=h("{currentTime} of {totalTime}",{currentTime:r,totalTime:s});t.setAttribute("aria-valuetext",d)};function Jm(t,e){return`
    <slot>${Zn(e)}</slot>
  `}var qm=t=>{t.setAttribute("aria-label",h("playback time"))},Wr=class extends me{constructor(){super(),jt(this,$n),jt(this,Pr),jt(this,to),jt(this,Yr),jt(this,Fi,void 0),jt(this,ze,null),jt(this,Vr,e=>{let{metaKey:i,altKey:a,key:o}=e;if(i||a||!mc.includes(o)){this.removeEventListener("keyup",Ue(this,ze));return}this.addEventListener("keyup",Ue(this,ze))}),Xn(this,Fi,this.shadowRoot.querySelector("slot")),Ue(this,Fi).innerHTML=`${Zn(this)}`}static get observedAttributes(){return[...super.observedAttributes,...hc,"disabled"]}connectedCallback(){let{style:e}=Y(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",h("playback time")),St(this,to,Gr).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),St(this,Pr,el).call(this),super.disconnectedCallback()}attributeChangedCallback(e,i,a){qm(this),hc.includes(e)?this.update():e==="disabled"&&a!==i?a==null?St(this,to,Gr).call(this):St(this,Yr,zn).call(this):e===Tt.NO_TOGGLE&&a!==i&&(this.noToggle?St(this,Yr,zn).call(this):St(this,to,Gr).call(this)),super.attributeChangedCallback(e,i,a)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return C(this,Tt.REMAINING)}set remaining(e){b(this,Tt.REMAINING,e)}get showDuration(){return C(this,Tt.SHOW_DURATION)}set showDuration(e){b(this,Tt.SHOW_DURATION,e)}get noToggle(){return C(this,Tt.NO_TOGGLE)}set noToggle(e){b(this,Tt.NO_TOGGLE,e)}get mediaDuration(){return _(this,n.MEDIA_DURATION)}set mediaDuration(e){L(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return _(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){L(this,n.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}update(){let e=Zn(this);Vm(this),e!==Ue(this,Fi).innerHTML&&(Ue(this,Fi).innerHTML=e)}};Fi=new WeakMap;ze=new WeakMap;Vr=new WeakMap;$n=new WeakSet;uc=function(){Ue(this,ze)||(Xn(this,ze,t=>{let{key:e}=t;if(!mc.includes(e)){this.removeEventListener("keyup",Ue(this,ze));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",Ue(this,Vr)),this.addEventListener("click",this.toggleTimeDisplay))};Pr=new WeakSet;el=function(){Ue(this,ze)&&(this.removeEventListener("keyup",Ue(this,ze)),this.removeEventListener("keydown",Ue(this,Vr)),this.removeEventListener("click",this.toggleTimeDisplay),Xn(this,ze,null))};to=new WeakSet;Gr=function(){!this.noToggle&&!this.hasAttribute("disabled")&&(this.setAttribute("role","button"),this.enable(),St(this,$n,uc).call(this))};Yr=new WeakSet;zn=function(){this.removeAttribute("role"),this.disable(),St(this,Pr,el).call(this)};Wr.getSlotTemplateHTML=Jm;l.customElements.get("media-time-display")||l.customElements.define("media-time-display",Wr);var pc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ae=(t,e,i)=>(pc(t,e,"read from private field"),i?i.call(t):e.get(t)),Ze=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},fe=(t,e,i,a)=>(pc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),zm=(t,e,i,a)=>({set _(o){fe(t,e,o,i)},get _(){return ae(t,e,a)}}),Oi,Jr,Ki,io,qr,zr,Zr,Hi,Xt,jr,Xr=class{constructor(e,i,a){Ze(this,Oi,void 0),Ze(this,Jr,void 0),Ze(this,Ki,void 0),Ze(this,io,void 0),Ze(this,qr,void 0),Ze(this,zr,void 0),Ze(this,Zr,void 0),Ze(this,Hi,void 0),Ze(this,Xt,0),Ze(this,jr,(o=performance.now())=>{fe(this,Xt,requestAnimationFrame(ae(this,jr))),fe(this,io,performance.now()-ae(this,Ki));let r=1e3/this.fps;if(ae(this,io)>r){fe(this,Ki,o-ae(this,io)%r);let s=1e3/((o-ae(this,Jr))/++zm(this,qr)._),d=(o-ae(this,zr))/1e3/this.duration,A=ae(this,Zr)+d*this.playbackRate;A-ae(this,Oi).valueAsNumber>0?fe(this,Hi,this.playbackRate/this.duration/s):(fe(this,Hi,.995*ae(this,Hi)),A=ae(this,Oi).valueAsNumber+ae(this,Hi)),this.callback(A)}}),fe(this,Oi,e),this.callback=i,this.fps=a}start(){ae(this,Xt)===0&&(fe(this,Ki,performance.now()),fe(this,Jr,ae(this,Ki)),fe(this,qr,0),ae(this,jr).call(this))}stop(){ae(this,Xt)!==0&&(cancelAnimationFrame(ae(this,Xt)),fe(this,Xt,0))}update({start:e,duration:i,playbackRate:a}){let o=e-ae(this,Oi).valueAsNumber,r=Math.abs(i-this.duration);(o>0||o<-.03||r>=.5)&&this.callback(e),fe(this,Zr,e),fe(this,zr,performance.now()),this.duration=i,this.playbackRate=a}};Oi=new WeakMap;Jr=new WeakMap;Ki=new WeakMap;io=new WeakMap;qr=new WeakMap;zr=new WeakMap;Zr=new WeakMap;Hi=new WeakMap;Xt=new WeakMap;jr=new WeakMap;var rl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},V=(t,e,i)=>(rl(t,e,"read from private field"),i?i.call(t):e.get(t)),ee=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ce=(t,e,i,a)=>(rl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),be=(t,e,i)=>(rl(t,e,"access private method"),i),Ni,$t,ts,ao,is,es,oo,ro,Gi,Yi,Pi,tl,gc,il,as,sl,os,nl,rs,ll,al,Ec,so,ss,ol,fc,Zm=t=>{let e=t.range,i=Ft(+vc(t)),a=Ft(+t.mediaSeekableEnd),o=i&&a?h("{currentTime} of {totalTime}",{currentTime:i,totalTime:a}):h("video not loaded, unknown time.");e.setAttribute("aria-valuetext",o)};function jm(t){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${Nr.shadowRootOptions.mode}">
            ${Nr.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}var $r=(t,e=t.mediaCurrentTime)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;if(Number.isNaN(a))return 0;let o=(e-i)/(a-i);return Math.max(0,Math.min(o,1))},vc=(t,e=t.range.valueAsNumber)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;return Number.isNaN(a)?0:e*(a-i)+i},no=class extends Ye{constructor(){super(),ee(this,tl),ee(this,as),ee(this,os),ee(this,rs),ee(this,al),ee(this,so),ee(this,ol),ee(this,Ni,null),ee(this,$t,void 0),ee(this,ts,void 0),ee(this,ao,void 0),ee(this,is,void 0),ee(this,es,void 0),ee(this,oo,void 0),ee(this,ro,void 0),ee(this,Gi,void 0),ee(this,Yi,void 0),ee(this,Pi,()=>{be(this,tl,gc).call(this)?V(this,$t).start():V(this,$t).stop()}),ee(this,il,a=>{this.dragging||(gi(a)&&(this.range.valueAsNumber=a),V(this,Yi)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),Ce(this,ts,this.shadowRoot.querySelectorAll('[part~="box"]')),Ce(this,is,this.shadowRoot.querySelector('[part~="preview-box"]')),Ce(this,es,this.shadowRoot.querySelector('[part~="current-box"]'));let i=getComputedStyle(this);Ce(this,oo,parseInt(i.getPropertyValue("--media-box-padding-left"))),Ce(this,ro,parseInt(i.getPropertyValue("--media-box-padding-right"))),Ce(this,$t,new Xr(this.range,V(this,il),60))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_DURATION,n.MEDIA_SEEKABLE,n.MEDIA_CURRENT_TIME,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_TIME,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_BUFFERED,n.MEDIA_PLAYBACK_RATE,n.MEDIA_LOADING,n.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",h("seek")),V(this,Pi).call(this),Ce(this,Ni,this.getRootNode()),(e=V(this,Ni))==null||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),V(this,Pi).call(this),(e=V(this,Ni))==null||e.removeEventListener("transitionstart",this),Ce(this,Ni,null)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),i!=a&&(e===n.MEDIA_CURRENT_TIME||e===n.MEDIA_PAUSED||e===n.MEDIA_ENDED||e===n.MEDIA_LOADING||e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE?(V(this,$t).update({start:$r(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),V(this,Pi).call(this),Zm(this)):e===n.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=V(this,Gi),this.updateBar()))}get mediaChaptersCues(){return V(this,Gi)}set mediaChaptersCues(e){var i;Ce(this,Gi,e),this.updateSegments((i=V(this,Gi))==null?void 0:i.map(a=>({start:$r(this,a.startTime),end:$r(this,a.endTime)})))}get mediaPaused(){return C(this,n.MEDIA_PAUSED)}set mediaPaused(e){b(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return C(this,n.MEDIA_LOADING)}set mediaLoading(e){b(this,n.MEDIA_LOADING,e)}get mediaDuration(){return _(this,n.MEDIA_DURATION)}set mediaDuration(e){L(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return _(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){L(this,n.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return _(this,n.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){L(this,n.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(n.MEDIA_BUFFERED);return e?e.split(" ").map(i=>i.split(":").map(a=>+a)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(n.MEDIA_BUFFERED);return}let i=e.map(a=>a.join(":")).join(" ");this.setAttribute(n.MEDIA_BUFFERED,i)}get mediaSeekable(){let e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,i=this.mediaDuration]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaSeekableStart(){var e;let[i=0]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaPreviewImage(){return M(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){T(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return _(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){L(this,n.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return C(this,n.MEDIA_ENDED)}set mediaEnded(e){b(this,n.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let i=this.mediaBuffered;if(!i.length)return;let a;if(this.mediaEnded)a=1;else{let r=this.mediaCurrentTime,[,s=this.mediaSeekableStart]=(e=i.find(([d,A])=>d<=r&&r<=A))!=null?e:[];a=$r(this,s)}let{style:o}=Y(this.shadowRoot,"#buffered");o.setProperty("width",`${a*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let i=Y(this.shadowRoot,"#current-rail"),a=Y(this.shadowRoot,'[part~="current-box"]'),o=be(this,as,sl).call(this,V(this,es)),r=be(this,os,nl).call(this,o,this.range.valueAsNumber),s=be(this,rs,ll).call(this,o,this.range.valueAsNumber);i.style.transform=`translateX(${r})`,i.style.setProperty("--_range-width",`${o.range.width}`),a.style.setProperty("--_box-shift",`${s}`),a.style.setProperty("--_box-width",`${o.box.width}px`),a.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":be(this,ol,fc).call(this);break;case"pointermove":be(this,al,Ec).call(this,e);break;case"pointerup":V(this,Yi)&&Ce(this,Yi,!1);break;case"pointerdown":Ce(this,Yi,!0);break;case"pointerleave":be(this,so,ss).call(this,null);break;case"transitionstart":de(e.target,this)&&setTimeout(()=>V(this,Pi).call(this),0);break}}};Ni=new WeakMap;$t=new WeakMap;ts=new WeakMap;ao=new WeakMap;is=new WeakMap;es=new WeakMap;oo=new WeakMap;ro=new WeakMap;Gi=new WeakMap;Yi=new WeakMap;Pi=new WeakMap;tl=new WeakSet;gc=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Wo(this)};il=new WeakMap;as=new WeakSet;sl=function(t){var e;let a=((e=this.getAttribute("bounds")?Re(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?e:this).getBoundingClientRect(),o=this.range.getBoundingClientRect(),r=t.offsetWidth,s=-(o.left-a.left-r/2),d=a.right-o.left-r/2;return{box:{width:r,min:s,max:d},bounds:a,range:o}};os=new WeakSet;nl=function(t,e){let i=`${e*100}%`,{width:a,min:o,max:r}=t.box;if(!a)return i;if(Number.isNaN(o)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${o}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(r)){let d=`calc(1 / var(--_range-width) * 100 * ${r}% - var(--media-box-padding-right))`;i=`min(${i}, ${d})`}return i};rs=new WeakSet;ll=function(t,e){let{width:i,min:a,max:o}=t.box,r=e*t.range.width;if(r<a+V(this,oo)){let s=t.range.left-t.bounds.left-V(this,oo);return`${r-i/2+s}px`}if(r>o-V(this,ro)){let s=t.bounds.right-t.range.right-V(this,ro);return`${r+i/2-s-t.range.width}px`}return 0};al=new WeakSet;Ec=function(t){let e=[...V(this,ts)].some(p=>t.composedPath().includes(p));if(!this.dragging&&(e||!t.composedPath().includes(this))){be(this,so,ss).call(this,null);return}let i=this.mediaSeekableEnd;if(!i)return;let a=Y(this.shadowRoot,"#preview-rail"),o=Y(this.shadowRoot,'[part~="preview-box"]'),r=be(this,as,sl).call(this,V(this,is)),s=(t.clientX-r.range.left)/r.range.width;s=Math.max(0,Math.min(1,s));let d=be(this,os,nl).call(this,r,s),A=be(this,rs,ll).call(this,r,s);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${r.range.width}`),o.style.setProperty("--_box-shift",`${A}`),o.style.setProperty("--_box-width",`${r.box.width}px`);let c=Math.round(V(this,ao))-Math.round(s*i);Math.abs(c)<1&&s>.01&&s<.99||(Ce(this,ao,s*i),be(this,so,ss).call(this,V(this,ao)))};so=new WeakSet;ss=function(t){this.dispatchEvent(new l.CustomEvent(u.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))};ol=new WeakSet;fc=function(){V(this,$t).stop();let t=vc(this);this.dispatchEvent(new l.CustomEvent(u.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))};no.shadowRootOptions={mode:"open"};no.getContainerTemplateHTML=jm;l.customElements.get("media-time-range")||l.customElements.define("media-time-range",no);var Xm=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ic=(t,e,i)=>(Xm(t,e,"read from private field"),i?i.call(t):e.get(t)),$m=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ns,ep=1,tp=t=>t.mediaMuted?0:t.mediaVolume,ip=t=>`${Math.round(t*100)}%`,dl=class extends Ye{constructor(){super(...arguments),$m(this,ns,()=>{let e=this.range.value,i=new l.CustomEvent(u.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)})}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME,n.MEDIA_MUTED,n.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",h("volume")),this.range.addEventListener("input",Ic(this,ns))}disconnectedCallback(){this.range.removeEventListener("input",Ic(this,ns)),super.disconnectedCallback()}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_VOLUME||e===n.MEDIA_MUTED)&&(this.range.valueAsNumber=tp(this),this.range.setAttribute("aria-valuetext",ip(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return _(this,n.MEDIA_VOLUME,ep)}set mediaVolume(e){L(this,n.MEDIA_VOLUME,e)}get mediaMuted(){return C(this,n.MEDIA_MUTED)}set mediaMuted(e){b(this,n.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return M(this,n.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){T(this,n.MEDIA_VOLUME_UNAVAILABLE,e)}};ns=new WeakMap;l.customElements.get("media-volume-range")||l.customElements.define("media-volume-range",dl);function ap(t){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${n.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `}function op(){return h("Loop")}var lo=class extends Q{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.container=((e=this.shadowRoot)==null?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=h("Loop"))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return C(this,n.MEDIA_LOOP)}set mediaLoop(e){b(this,n.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,i=new l.CustomEvent(u.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};lo.getSlotTemplateHTML=ap;lo.getTooltipContentHTML=op;l.customElements.get("media-loop-button")||l.customElements.define("media-loop-button",lo);var Mc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},U=(t,e,i)=>(Mc(t,e,"read from private field"),i?i.call(t):e.get(t)),je=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ut=(t,e,i,a)=>(Mc(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Wi,ls,ei,Ao,Bt,yt,Dt,ti,Vi,ds,Le,Cc=1,bc=0,rp=1,sp={processCallback(t,e,i){if(i){for(let[a,o]of e)if(a in i){let r=i[a];typeof r=="boolean"&&o instanceof Xe&&typeof o.element[o.attributeName]=="boolean"?o.booleanValue=r:typeof r=="function"&&o instanceof Xe?o.element[o.attributeName]=r:o.value=r}}}},ii=class extends l.DocumentFragment{constructor(e,i,a=sp){var o;super(),je(this,Wi,void 0),je(this,ls,void 0),this.append(e.content.cloneNode(!0)),ut(this,Wi,Tc(this)),ut(this,ls,a),(o=a.createCallback)==null||o.call(a,this,U(this,Wi),i),a.processCallback(this,U(this,Wi),i)}update(e){U(this,ls).processCallback(this,U(this,Wi),e)}};Wi=new WeakMap;ls=new WeakMap;var Tc=(t,e=[])=>{let i,a;for(let o of t.attributes||[])if(o.value.includes("{{")){let r=new Al;for([i,a]of kc(o.value))if(!i)r.append(a);else{let s=new Xe(t,o.name,o.namespaceURI);r.append(s),e.push([a,s])}o.value=r.toString()}for(let o of t.childNodes)if(o.nodeType===Cc&&!(o instanceof HTMLTemplateElement))Tc(o,e);else{let r=o.data;if(o.nodeType===Cc||r.includes("{{")){let s=[];if(r)for([i,a]of kc(r))if(!i)s.push(new Text(a));else{let d=new cs(t);s.push(d),e.push([a,d])}else if(o instanceof HTMLTemplateElement){let d=new co(t,o);s.push(d),e.push([d.expression,d])}o.replaceWith(...s.flatMap(d=>d.replacementNodes||[d]))}}return e},wc={},kc=t=>{let e="",i=0,a=wc[t],o=0,r;if(a)return a;for(a=[];r=t[o];o++)r==="{"&&t[o+1]==="{"&&t[o-1]!=="\\"&&t[o+2]&&++i==1?(e&&a.push([bc,e]),e="",o++):r==="}"&&t[o+1]==="}"&&t[o-1]!=="\\"&&!--i?(a.push([rp,e.trim()]),e="",o++):e+=r||"";return e&&a.push([bc,(i>0?"{{":"")+e]),wc[t]=a},np=11,As=class{get value(){return""}set value(e){}toString(){return this.value}},Sc=new WeakMap,Al=class{constructor(){je(this,ei,[])}[Symbol.iterator](){return U(this,ei).values()}get length(){return U(this,ei).length}item(e){return U(this,ei)[e]}append(...e){for(let i of e)i instanceof Xe&&Sc.set(i,this),U(this,ei).push(i)}toString(){return U(this,ei).join("")}};ei=new WeakMap;var Xe=class extends As{constructor(e,i,a){super(),je(this,ti),je(this,Ao,""),je(this,Bt,void 0),je(this,yt,void 0),je(this,Dt,void 0),ut(this,Bt,e),ut(this,yt,i),ut(this,Dt,a)}get attributeName(){return U(this,yt)}get attributeNamespace(){return U(this,Dt)}get element(){return U(this,Bt)}get value(){return U(this,Ao)}set value(e){U(this,Ao)!==e&&(ut(this,Ao,e),!U(this,ti,Vi)||U(this,ti,Vi).length===1?e==null?U(this,Bt).removeAttributeNS(U(this,Dt),U(this,yt)):U(this,Bt).setAttributeNS(U(this,Dt),U(this,yt),e):U(this,Bt).setAttributeNS(U(this,Dt),U(this,yt),U(this,ti,Vi).toString()))}get booleanValue(){return U(this,Bt).hasAttributeNS(U(this,Dt),U(this,yt))}set booleanValue(e){if(!U(this,ti,Vi)||U(this,ti,Vi).length===1)this.value=e?"":null;else throw new DOMException("Value is not fully templatized")}};Ao=new WeakMap;Bt=new WeakMap;yt=new WeakMap;Dt=new WeakMap;ti=new WeakSet;Vi=function(){return Sc.get(this)};var cs=class extends As{constructor(e,i){super(),je(this,ds,void 0),je(this,Le,void 0),ut(this,ds,e),ut(this,Le,i?[...i]:[new Text])}get replacementNodes(){return U(this,Le)}get parentNode(){return U(this,ds)}get nextSibling(){return U(this,Le)[U(this,Le).length-1].nextSibling}get previousSibling(){return U(this,Le)[0].previousSibling}get value(){return U(this,Le).map(e=>e.textContent).join("")}set value(e){this.replace(e)}replace(...e){let i=e.flat().flatMap(a=>a==null?[new Text]:a.forEach?[...a]:a.nodeType===np?[...a.childNodes]:a.nodeType?[a]:[new Text(a)]);i.length||i.push(new Text),ut(this,Le,lp(U(this,Le)[0].parentNode,U(this,Le),i,this.nextSibling))}};ds=new WeakMap;Le=new WeakMap;var co=class extends cs{constructor(e,i){let a=i.getAttribute("directive")||i.getAttribute("type"),o=i.getAttribute("expression")||i.getAttribute(a)||"";o.startsWith("{{")&&(o=o.trim().slice(2,-2).trim()),super(e),this.expression=o,this.template=i,this.directive=a}};function lp(t,e,i,a=null){let o=0,r,s,d,A=i.length,c=e.length;for(;o<A&&o<c&&e[o]==i[o];)o++;for(;o<A&&o<c&&i[A-1]==e[c-1];)a=i[--c,--A];if(o==c)for(;o<A;)t.insertBefore(i[o++],a);if(o==A)for(;o<c;)t.removeChild(e[o++]);else{for(r=e[o];o<A;)d=i[o++],s=r?r.nextSibling:a,r==d?r=s:o<A&&i[o]==s?(t.replaceChild(d,r),r=s):t.insertBefore(d,r);for(;r!=a;)s=r.nextSibling,t.removeChild(r),r=s}return i}var Bc={string:t=>String(t)},us=class{constructor(e){this.template=e,this.state=void 0}},ai=new WeakMap,oi=new WeakMap,cl={partial:(t,e)=>{e[t.expression]=new us(t.template)},if:(t,e)=>{var i;if(Dc(t.expression,e))if(ai.get(t)!==t.template){ai.set(t,t.template);let a=new ii(t.template,e,ms);t.replace(a),oi.set(t,a)}else(i=oi.get(t))==null||i.update(e);else t.replace(""),ai.delete(t),oi.delete(t)}},dp=Object.keys(cl),ms={processCallback(t,e,i){var a,o;if(i)for(let[r,s]of e){if(s instanceof co){if(!s.directive){let A=dp.find(c=>s.template.hasAttribute(c));A&&(s.directive=A,s.expression=s.template.getAttribute(A))}(a=cl[s.directive])==null||a.call(cl,s,i);continue}let d=Dc(r,i);if(d instanceof us){ai.get(s)!==d.template?(ai.set(s,d.template),d=new ii(d.template,d.state,ms),s.value=d,oi.set(s,d)):(o=oi.get(s))==null||o.update(d.state);continue}d?(s instanceof Xe&&s.attributeName.startsWith("aria-")&&(d=String(d)),s instanceof Xe?typeof d=="boolean"?s.booleanValue=d:typeof d=="function"?s.element[s.attributeName]=d:s.value=d:(s.value=d,ai.delete(s),oi.delete(s))):s instanceof Xe?s.value=void 0:(s.value=void 0,ai.delete(s),oi.delete(s))}}},yc={"!":t=>!t,"!!":t=>!!t,"==":(t,e)=>t==e,"!=":(t,e)=>t!=e,">":(t,e)=>t>e,">=":(t,e)=>t>=e,"<":(t,e)=>t<e,"<=":(t,e)=>t<=e,"??":(t,e)=>t??e,"|":(t,e)=>{var i;return(i=Bc[e])==null?void 0:i.call(Bc,t)}};function Ap(t){return cp(t,{boolean:/true|false/,number:/-?\d+\.?\d*/,string:/(["'])((?:\\.|[^\\])*?)\1/,operator:/[!=><][=!]?|\?\?|\|/,ws:/\s+/,param:/[$a-z_][$\w]*/i}).filter(({type:e})=>e!=="ws")}function Dc(t,e={}){var i,a,o,r,s,d,A;let c=Ap(t);if(c.length===0||c.some(({type:p})=>!p))return ho(t);if(((i=c[0])==null?void 0:i.token)===">"){let p=e[(a=c[1])==null?void 0:a.token];if(!p)return ho(t);let f={...e};p.state=f;let E=c.slice(2);for(let g=0;g<E.length;g+=3){let k=(o=E[g])==null?void 0:o.token,v=(r=E[g+1])==null?void 0:r.token,D=(s=E[g+2])==null?void 0:s.token;k&&v==="="&&(f[k]=uo(D,e))}return p}if(c.length===1)return hs(c[0])?uo(c[0].token,e):ho(t);if(c.length===2){let p=(d=c[0])==null?void 0:d.token,f=yc[p];if(!f||!hs(c[1]))return ho(t);let E=uo(c[1].token,e);return f(E)}if(c.length===3){let p=(A=c[1])==null?void 0:A.token,f=yc[p];if(!f||!hs(c[0])||!hs(c[2]))return ho(t);let E=uo(c[0].token,e);if(p==="|")return f(E,c[2].token);let g=uo(c[2].token,e);return f(E,g)}}function ho(t){return console.warn(`Warning: invalid expression \`${t}\``),!1}function hs({type:t}){return["number","boolean","string","param"].includes(t)}function uo(t,e){let i=t[0],a=t.slice(-1);return t==="true"||t==="false"?t==="true":i===a&&["'",'"'].includes(i)?t.slice(1,-1):Fo(t)?parseFloat(t):e[t]}function cp(t,e){let i,a,o,r=[];for(;t;){o=null,i=t.length;for(let s in e)a=e[s].exec(t),a&&a.index<i&&(o={token:a[0],type:s,matches:a.slice(1)},i=a.index);i&&r.push({token:t.substr(0,i),type:void 0}),o&&r.push(o),t=t.substr(i+(o?o.token.length:0))}return r}var gl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},_t=(t,e,i)=>(gl(t,e,"read from private field"),i?i.call(t):e.get(t)),ri=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},mt=(t,e,i,a)=>(gl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),hl=(t,e,i)=>(gl(t,e,"access private method"),i),qi,ps,zi,Ji,ml,_c,gs,pl,mo,ul={mediatargetlivewindow:"targetlivewindow",mediastreamtype:"streamtype"},Uc=O.createElement("template");Uc.innerHTML=`
  <style>
    :host {
      display: inline-block;
      line-height: 0;
    }

    media-controller {
      width: 100%;
      height: 100%;
    }

    media-captions-button:not([mediasubtitleslist]),
    media-captions-menu:not([mediasubtitleslist]),
    media-captions-menu-button:not([mediasubtitleslist]),
    media-audio-track-menu[mediaaudiotrackunavailable],
    media-audio-track-menu-button[mediaaudiotrackunavailable],
    media-rendition-menu[mediarenditionunavailable],
    media-rendition-menu-button[mediarenditionunavailable],
    media-volume-range[mediavolumeunavailable],
    media-airplay-button[mediaairplayunavailable],
    media-fullscreen-button[mediafullscreenunavailable],
    media-cast-button[mediacastunavailable],
    media-pip-button[mediapipunavailable] {
      display: none;
    }
  </style>
`;var si=class extends l.HTMLElement{constructor(){super(),ri(this,ml),ri(this,gs),ri(this,qi,void 0),ri(this,ps,void 0),ri(this,zi,void 0),ri(this,Ji,void 0),ri(this,mo,void 0),this.shadowRoot?this.renderRoot=this.shadowRoot:(this.renderRoot=this.attachShadow({mode:"open"}),this.createRenderer()),mt(this,Ji,new MutationObserver(e=>{var i;this.mediaController&&!((i=this.mediaController)!=null&&i.breakpointsComputed)||e.some(a=>{let o=a.target;return o===this?!0:o.localName!=="media-controller"?!1:!!(ul[a.attributeName]||a.attributeName.startsWith("breakpoint"))})&&this.render()})),mt(this,mo,this.render.bind(this)),hl(this,ml,_c).call(this,"template")}get mediaController(){return this.renderRoot.querySelector("media-controller")}get template(){var e;return(e=_t(this,qi))!=null?e:this.constructor.template}set template(e){if(e===null){this.removeAttribute("template");return}typeof e=="string"?this.setAttribute("template",e):e instanceof HTMLTemplateElement&&(mt(this,qi,e),mt(this,zi,null),this.createRenderer())}get props(){var e,i,a;let o=[...Array.from((i=(e=this.mediaController)==null?void 0:e.attributes)!=null?i:[]).filter(({name:s})=>ul[s]||s.startsWith("breakpoint")),...Array.from(this.attributes)],r={};for(let s of o){let d=(a=ul[s.name])!=null?a:Hd(s.name),{value:A}=s;A!=null?(Fo(A)&&(A=parseFloat(A)),r[d]=A===""?!0:A):r[d]=!1}return r}attributeChangedCallback(e,i,a){e==="template"&&i!=a&&hl(this,gs,pl).call(this)}connectedCallback(){this.addEventListener(Qe.BREAKPOINTS_COMPUTED,_t(this,mo)),_t(this,Ji).observe(this,{attributes:!0}),_t(this,Ji).observe(this.renderRoot,{attributes:!0,subtree:!0}),hl(this,gs,pl).call(this)}disconnectedCallback(){this.removeEventListener(Qe.BREAKPOINTS_COMPUTED,_t(this,mo)),_t(this,Ji).disconnect()}createRenderer(){this.template instanceof HTMLTemplateElement&&this.template!==_t(this,ps)&&(mt(this,ps,this.template),this.renderer=new ii(this.template,this.props,this.constructor.processor),this.renderRoot.textContent="",this.renderRoot.append(Uc.content.cloneNode(!0),this.renderer))}render(){var e;(e=this.renderer)==null||e.update(this.props)}};qi=new WeakMap;ps=new WeakMap;zi=new WeakMap;Ji=new WeakMap;ml=new WeakSet;_c=function(t){if(Object.prototype.hasOwnProperty.call(this,t)){let e=this[t];delete this[t],this[t]=e}};gs=new WeakSet;pl=function(){var t;let e=this.getAttribute("template");if(!e||e===_t(this,zi))return;let i=this.getRootNode(),a=(t=i?.getElementById)==null?void 0:t.call(i,e);if(a){mt(this,zi,e),mt(this,qi,a),this.createRenderer();return}hp(e)&&(mt(this,zi,e),up(e).then(o=>{let r=O.createElement("template");r.innerHTML=o,mt(this,qi,r),this.createRenderer()}).catch(console.error))};mo=new WeakMap;si.observedAttributes=["template"];si.processor=ms;function hp(t){if(!/^(\/|\.\/|https?:\/\/)/.test(t))return!1;let e=/^https?:\/\//.test(t)?void 0:location.origin;try{new URL(t,e)}catch{return!1}return!0}async function up(t){let e=await fetch(t);if(e.status!==200)throw new Error(`Failed to load resource: the server responded with a status of ${e.status}`);return e.text()}l.customElements.get("media-theme")||l.customElements.define("media-theme",si);function Lc({anchor:t,floating:e,placement:i}){let a=mp({anchor:t,floating:e}),{x:o,y:r}=gp(a,i);return{x:o,y:r}}function mp({anchor:t,floating:e}){return{anchor:pp(t,e.offsetParent),floating:{x:0,y:0,width:e.offsetWidth,height:e.offsetHeight}}}function pp(t,e){var i;let a=t.getBoundingClientRect(),o=(i=e?.getBoundingClientRect())!=null?i:{x:0,y:0};return{x:a.x-o.x,y:a.y-o.y,width:a.width,height:a.height}}function gp({anchor:t,floating:e},i){let a=Ep(i)==="x"?"y":"x",o=a==="y"?"height":"width",r=xc(i),s=t.x+t.width/2-e.width/2,d=t.y+t.height/2-e.height/2,A=t[o]/2-e[o]/2,c;switch(r){case"top":c={x:s,y:t.y-e.height};break;case"bottom":c={x:s,y:t.y+t.height};break;case"right":c={x:t.x+t.width,y:d};break;case"left":c={x:t.x-e.width,y:d};break;default:c={x:t.x,y:t.y}}switch(i.split("-")[1]){case"start":c[a]-=A;break;case"end":c[a]+=A;break}return c}function xc(t){return t.split("-")[0]}function Ep(t){return["top","bottom"].includes(xc(t))?"y":"x"}var Ut=class extends Event{constructor({action:e="auto",relatedTarget:i,...a}){super("invoke",a),this.action=e,this.relatedTarget=i}},Es=class extends Event{constructor({newState:e,oldState:i,...a}){super("toggle",a),this.newState=e,this.oldState=i}};var Bl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},R=(t,e,i)=>(Bl(t,e,"read from private field"),i?i.call(t):e.get(t)),K=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},$e=(t,e,i,a)=>(Bl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),H=(t,e,i)=>(Bl(t,e,"access private method"),i),et,li,Lt,fs,po,di,fo,El,Qc,Cs,yl,bs,vs,fl,vl,Rc,Il,Fc,Cl,Oc,Zi,ji,Xi,vo,ws,Dl,bl,Kc,_l,Hc,wl,Nc,Ul,Gc,kl,Yc,Ml,Pc,go,ks,Tl,Wc,Eo,Ms,Is,Sl;function tt({type:t,text:e,value:i,checked:a}){let o=O.createElement("media-chrome-menu-item");o.type=t??"",o.part.add("menu-item"),t&&o.part.add(t),o.value=i,o.checked=a;let r=O.createElement("span");return r.textContent=e,o.append(r),o}function xe(t,e){let i=t.querySelector(`:scope > [slot="${e}"]`);if(i?.nodeName=="SLOT"&&(i=i.assignedElements({flatten:!0})[0]),i)return i=i.cloneNode(!0),i;let a=t.shadowRoot.querySelector(`[name="${e}"] > svg`);return a?a.cloneNode(!0):""}function fp(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-menu-background, var(--media-control-background, var(--media-secondary-color, var(--_menu-bg))));
        border-radius: var(--media-menu-border-radius);
        border: var(--media-menu-border, none);
        display: var(--media-menu-display, inline-flex) !important;
        
        transition: var(--media-menu-transition-in,
          visibility 0s,
          opacity .2s ease-out,
          transform .15s ease-out,
          left .2s ease-in-out,
          min-width .2s ease-in-out,
          min-height .2s ease-in-out
        ) !important;
        
        visibility: var(--media-menu-visibility, visible);
        opacity: var(--media-menu-opacity, 1);
        max-height: var(--media-menu-max-height, var(--_menu-max-height, 300px));
        transform: var(--media-menu-transform-in, translateY(0) scale(1));
        flex-direction: column;
        
        min-height: 0;
        position: relative;
        bottom: var(--_menu-bottom);
        box-sizing: border-box;
      } 

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([hidden]) {
        transition: var(--media-menu-transition-out,
          visibility .15s ease-in,
          opacity .15s ease-in,
          transform .15s ease-in
        ) !important;
        visibility: var(--media-menu-hidden-visibility, hidden);
        opacity: var(--media-menu-hidden-opacity, 0);
        max-height: var(--media-menu-hidden-max-height,
          var(--media-menu-max-height, var(--_menu-max-height, 300px)));
        transform: var(--media-menu-transform-out, translateY(2px) scale(.99));
        pointer-events: none;
      }

      :host([slot="submenu"]) {
        background: none;
        width: 100%;
        min-height: 100%;
        position: absolute;
        bottom: 0;
        right: -100%;
      }

      #container {
        display: flex;
        flex-direction: column;
        min-height: 0;
        transition: transform .2s ease-out;
        transform: translate(0, 0);
      }

      #container.has-expanded {
        transition: transform .2s ease-in;
        transform: translate(-100%, 0);
      }

      button {
        background: none;
        color: inherit;
        border: none;
        padding: 0;
        font: inherit;
        outline: inherit;
        display: inline-flex;
        align-items: center;
      }

      slot[name="header"][hidden] {
        display: none;
      }

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .7em;
        border-bottom: 1px solid rgb(255 255 255 / .25);
        cursor: var(--media-cursor, default);
      }

      slot[name="header"] > button[part~="back"],
      slot[name="header"]::slotted(button[part~="back"]) {
        cursor: var(--media-cursor, pointer);
      }

      svg[part~="back"] {
        height: var(--media-menu-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
        margin-right: .5ch;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap);
        flex-direction: var(--media-menu-flex-direction, column);
        overflow: var(--media-menu-overflow, hidden auto);
        display: flex;
        min-height: 0;
      }

      :host([role="menu"]) slot:not([name]) {
        padding-block: .4em;
      }

      slot:not([name])::slotted([role="menu"]) {
        background: none;
      }

      media-chrome-menu-item > span {
        margin-right: .5ch;
        max-width: var(--media-menu-item-max-width);
        text-overflow: ellipsis;
        overflow: hidden;
      }
    </style>
    <style id="layout-row" media="width:0">

      slot[name="header"] > *,
      slot[name="header"]::slotted(*) {
        padding: .4em .5em;
      }

      slot:not([name]) {
        gap: var(--media-menu-gap, .25em);
        flex-direction: var(--media-menu-flex-direction, row);
        padding-inline: .5em;
      }

      media-chrome-menu-item {
        padding: .3em .5em;
      }

      media-chrome-menu-item[aria-checked="true"] {
        background: var(--media-menu-item-checked-background, rgb(255 255 255 / .2));
      }

      
      media-chrome-menu-item::part(checked-indicator) {
        display: var(--media-menu-item-checked-indicator-display, none);
      }
    </style>
    <div id="container" part="container">
      <slot name="header" hidden>
        <button part="back button" aria-label="Back to previous menu">
          <slot name="back-icon">
            <svg aria-hidden="true" viewBox="0 0 20 24" part="back indicator">
              <path d="m11.88 17.585.742-.669-4.2-4.665 4.2-4.666-.743-.669-4.803 5.335 4.803 5.334Z"/>
            </svg>
          </slot>
          <slot name="title"></slot>
        </button>
      </slot>
      <slot></slot>
    </div>
    <slot name="checked-indicator" hidden></slot>
  `}var ni={STYLE:"style",HIDDEN:"hidden",DISABLED:"disabled",ANCHOR:"anchor"},j=class extends l.HTMLElement{constructor(){if(super(),K(this,El),K(this,Cs),K(this,vs),K(this,vl),K(this,Il),K(this,Cl),K(this,Xi),K(this,ws),K(this,bl),K(this,_l),K(this,wl),K(this,Ul),K(this,kl),K(this,Ml),K(this,go),K(this,Tl),K(this,Eo),K(this,Is),K(this,et,null),K(this,li,null),K(this,Lt,null),K(this,fs,new Set),K(this,po,void 0),K(this,di,!1),K(this,fo,null),K(this,bs,()=>{let e=R(this,fs),i=new Set(this.items);for(let a of e)i.has(a)||this.dispatchEvent(new CustomEvent("removemenuitem",{detail:a}));for(let a of i)e.has(a)||this.dispatchEvent(new CustomEvent("addmenuitem",{detail:a}));$e(this,fs,i)}),K(this,Zi,()=>{H(this,Xi,vo).call(this),H(this,ws,Dl).call(this,!1)}),K(this,ji,()=>{H(this,Xi,vo).call(this)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.container=this.shadowRoot.querySelector("#container"),this.defaultSlot=this.shadowRoot.querySelector("slot:not([name])"),$e(this,po,new MutationObserver(R(this,bs)))}static get observedAttributes(){return[ni.DISABLED,ni.HIDDEN,ni.STYLE,ni.ANCHOR,B.MEDIA_CONTROLLER]}static formatMenuItemText(e,i){return e}enable(){this.addEventListener("click",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this),this.addEventListener("invoke",this),this.addEventListener("toggle",this)}disable(){this.removeEventListener("click",this),this.removeEventListener("focusout",this),this.removeEventListener("keyup",this),this.removeEventListener("invoke",this),this.removeEventListener("toggle",this)}handleEvent(e){switch(e.type){case"slotchange":H(this,El,Qc).call(this,e);break;case"invoke":H(this,vl,Rc).call(this,e);break;case"click":H(this,bl,Kc).call(this,e);break;case"toggle":H(this,wl,Nc).call(this,e);break;case"focusout":H(this,kl,Yc).call(this,e);break;case"keydown":H(this,Ml,Pc).call(this,e);break}}connectedCallback(){var e,i;R(this,po).observe(this.defaultSlot,{childList:!0}),$e(this,fo,wa(this.shadowRoot,":host")),H(this,vs,fl).call(this),this.hasAttribute("disabled")||this.enable(),this.role||(this.role="menu"),$e(this,et,Go(this)),(i=(e=R(this,et))==null?void 0:e.associateElement)==null||i.call(e,this),this.hidden||(lt(Io(this),R(this,Zi)),lt(this,R(this,ji))),H(this,Cs,yl).call(this),this.shadowRoot.addEventListener("slotchange",this)}disconnectedCallback(){var e,i;R(this,po).disconnect(),dt(Io(this),R(this,Zi)),dt(this,R(this,ji)),this.disable(),(i=(e=R(this,et))==null?void 0:e.unassociateElement)==null||i.call(e,this),$e(this,et,null),this.shadowRoot.removeEventListener("slotchange",this)}attributeChangedCallback(e,i,a){var o,r,s,d;e===ni.HIDDEN&&a!==i?(R(this,di)||$e(this,di,!0),this.hidden?H(this,Cl,Oc).call(this):H(this,Il,Fc).call(this),this.dispatchEvent(new Es({oldState:this.hidden?"open":"closed",newState:this.hidden?"closed":"open",bubbles:!0}))):e===B.MEDIA_CONTROLLER?(i&&((r=(o=R(this,et))==null?void 0:o.unassociateElement)==null||r.call(o,this),$e(this,et,null)),a&&this.isConnected&&($e(this,et,Go(this)),(d=(s=R(this,et))==null?void 0:s.associateElement)==null||d.call(s,this))):e===ni.DISABLED&&a!==i?a==null?this.enable():this.disable():e===ni.STYLE&&a!==i&&H(this,vs,fl).call(this)}formatMenuItemText(e,i){return this.constructor.formatMenuItemText(e,i)}get anchor(){return this.getAttribute("anchor")}set anchor(e){this.setAttribute("anchor",`${e}`)}get anchorElement(){var e;return this.anchor?(e=Ot(this))==null?void 0:e.querySelector(`#${this.anchor}`):null}get items(){return this.defaultSlot.assignedElements({flatten:!0}).filter(vp)}get radioGroupItems(){return this.items.filter(e=>e.role==="menuitemradio")}get checkedItems(){return this.items.filter(e=>e.checked)}get value(){var e,i;return(i=(e=this.checkedItems[0])==null?void 0:e.value)!=null?i:""}set value(e){let i=this.items.find(a=>a.value===e);i&&H(this,Is,Sl).call(this,i)}focus(){if($e(this,li,ba()),this.items.length){H(this,Eo,Ms).call(this,this.items[0]),this.items[0].focus();return}let e=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');e?.focus()}handleSelect(e){var i;let a=H(this,go,ks).call(this,e);a&&(H(this,Is,Sl).call(this,a,a.type==="checkbox"),R(this,Lt)&&!this.hidden&&((i=R(this,li))==null||i.focus(),this.hidden=!0))}get keysUsed(){return["Enter","Escape","Tab"," ","ArrowDown","ArrowUp","Home","End"]}handleMove(e){var i,a;let{key:o}=e,r=this.items,s=(a=(i=H(this,go,ks).call(this,e))!=null?i:H(this,Tl,Wc).call(this))!=null?a:r[0],d=r.indexOf(s),A=Math.max(0,d);o==="ArrowDown"?A++:o==="ArrowUp"?A--:e.key==="Home"?A=0:e.key==="End"&&(A=r.length-1),A<0&&(A=r.length-1),A>r.length-1&&(A=0),H(this,Eo,Ms).call(this,r[A]),r[A].focus()}};et=new WeakMap;li=new WeakMap;Lt=new WeakMap;fs=new WeakMap;po=new WeakMap;di=new WeakMap;fo=new WeakMap;El=new WeakSet;Qc=function(t){let e=t.target;for(let i of e.assignedNodes({flatten:!0}))i.nodeType===3&&i.textContent.trim()===""&&i.remove();["header","title"].includes(e.name)&&H(this,Cs,yl).call(this),e.name||R(this,bs).call(this)};Cs=new WeakSet;yl=function(){let t=this.shadowRoot.querySelector('slot[name="header"]'),e=this.shadowRoot.querySelector('slot[name="title"]');t.hidden=e.assignedNodes().length===0&&t.assignedNodes().length===0};bs=new WeakMap;vs=new WeakSet;fl=function(){var t;let e=this.shadowRoot.querySelector("#layout-row"),i=(t=getComputedStyle(this).getPropertyValue("--media-menu-layout"))==null?void 0:t.trim();e.setAttribute("media",i==="row"?"":"width:0")};vl=new WeakSet;Rc=function(t){$e(this,Lt,t.relatedTarget),de(this,t.relatedTarget)||(this.hidden=!this.hidden)};Il=new WeakSet;Fc=function(){var t;(t=R(this,Lt))==null||t.setAttribute("aria-expanded","true"),this.addEventListener("transitionend",()=>this.focus(),{once:!0}),lt(Io(this),R(this,Zi)),lt(this,R(this,ji))};Cl=new WeakSet;Oc=function(){var t;(t=R(this,Lt))==null||t.setAttribute("aria-expanded","false"),dt(Io(this),R(this,Zi)),dt(this,R(this,ji))};Zi=new WeakMap;ji=new WeakMap;Xi=new WeakSet;vo=function(t){if(this.hasAttribute("mediacontroller")&&!this.anchor||this.hidden||!this.anchorElement)return;let{x:e,y:i}=Lc({anchor:this.anchorElement,floating:this,placement:"top-start"});t??(t=this.offsetWidth);let o=Io(this).getBoundingClientRect(),r=o.width-e-t,s=o.height-i-this.offsetHeight,{style:d}=R(this,fo);d.setProperty("position","absolute"),d.setProperty("right",`${Math.max(0,r)}px`),d.setProperty("--_menu-bottom",`${s}px`);let A=getComputedStyle(this),p=d.getPropertyValue("--_menu-bottom")===A.bottom?s:parseFloat(A.bottom),f=o.height-p-parseFloat(A.marginBottom);this.style.setProperty("--_menu-max-height",`${f}px`)};ws=new WeakSet;Dl=function(t){let e=this.querySelector('[role="menuitem"][aria-haspopup][aria-expanded="true"]'),i=e?.querySelector('[role="menu"]'),{style:a}=R(this,fo);if(t||a.setProperty("--media-menu-transition-in","none"),i){let o=i.offsetHeight,r=Math.max(i.offsetWidth,e.offsetWidth);this.style.setProperty("min-width",`${r}px`),this.style.setProperty("min-height",`${o}px`),H(this,Xi,vo).call(this,r)}else this.style.removeProperty("min-width"),this.style.removeProperty("min-height"),H(this,Xi,vo).call(this);a.removeProperty("--media-menu-transition-in")};bl=new WeakSet;Kc=function(t){var e;if(t.stopPropagation(),t.composedPath().includes(R(this,_l,Hc))){(e=R(this,li))==null||e.focus(),this.hidden=!0;return}let i=H(this,go,ks).call(this,t);!i||i.hasAttribute("disabled")||(H(this,Eo,Ms).call(this,i),this.handleSelect(t))};_l=new WeakSet;Hc=function(){var t;return(t=this.shadowRoot.querySelector('slot[name="header"]').assignedElements({flatten:!0}))==null?void 0:t.find(i=>i.matches('button[part~="back"]'))};wl=new WeakSet;Nc=function(t){if(t.target===this)return;H(this,Ul,Gc).call(this);let e=Array.from(this.querySelectorAll('[role="menuitem"][aria-haspopup]'));for(let i of e)i.invokeTargetElement!=t.target&&t.newState=="open"&&i.getAttribute("aria-expanded")=="true"&&!i.invokeTargetElement.hidden&&i.invokeTargetElement.dispatchEvent(new Ut({relatedTarget:i}));for(let i of e)i.setAttribute("aria-expanded",`${!i.submenuElement.hidden}`);H(this,ws,Dl).call(this,!0)};Ul=new WeakSet;Gc=function(){let e=this.querySelector('[role="menuitem"] > [role="menu"]:not([hidden])');this.container.classList.toggle("has-expanded",!!e)};kl=new WeakSet;Yc=function(t){var e;de(this,t.relatedTarget)||(R(this,di)&&((e=R(this,li))==null||e.focus()),R(this,Lt)&&R(this,Lt)!==t.relatedTarget&&!this.hidden&&(this.hidden=!0))};Ml=new WeakSet;Pc=function(t){var e,i,a,o,r;let{key:s,ctrlKey:d,altKey:A,metaKey:c}=t;if(!(d||A||c)&&this.keysUsed.includes(s))if(t.preventDefault(),t.stopPropagation(),s==="Tab"){if(R(this,di)){this.hidden=!0;return}t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(o=(a=this.nextElementSibling)==null?void 0:a.focus)==null||o.call(a),this.blur()}else s==="Escape"?((r=R(this,li))==null||r.focus(),R(this,di)&&(this.hidden=!0)):s==="Enter"||s===" "?this.handleSelect(t):this.handleMove(t)};go=new WeakSet;ks=function(t){return t.composedPath().find(e=>["menuitemradio","menuitemcheckbox"].includes(e.role))};Tl=new WeakSet;Wc=function(){return this.items.find(t=>t.tabIndex===0)};Eo=new WeakSet;Ms=function(t){for(let e of this.items)e.tabIndex=e===t?0:-1};Is=new WeakSet;Sl=function(t,e){let i=[...this.checkedItems];t.type==="radio"&&this.radioGroupItems.forEach(a=>a.checked=!1),e?t.checked=!t.checked:t.checked=!0,this.checkedItems.some((a,o)=>a!=i[o])&&this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))};j.shadowRootOptions={mode:"open"};j.getTemplateHTML=fp;function vp(t){return["menuitem","menuitemradio","menuitemcheckbox"].includes(t?.role)}function Io(t){var e;return(e=t.getAttribute("bounds")?Re(t,`#${t.getAttribute("bounds")}`):G(t)||t.parentElement)!=null?e:t}l.customElements.get("media-chrome-menu")||l.customElements.define("media-chrome-menu",j);var Ol=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ce=(t,e,i)=>(Ol(t,e,"read from private field"),i?i.call(t):e.get(t)),pt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ll=(t,e,i,a)=>(Ol(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),ea=(t,e,i)=>(Ol(t,e,"access private method"),i),Ts,bo,xl,Vc,Bs,Kl,Hl,Jc,it,$i,Ql,Ss,Rl;function Ip(t){return`
    <style>
      :host {
        transition: var(--media-menu-item-transition,
          background .15s linear,
          opacity .2s ease-in-out
        );
        outline: var(--media-menu-item-outline, 0);
        outline-offset: var(--media-menu-item-outline-offset, -1px);
        cursor: var(--media-cursor, pointer);
        display: flex;
        align-items: center;
        align-self: stretch;
        justify-self: stretch;
        white-space: nowrap;
        white-space-collapse: collapse;
        text-wrap: nowrap;
        padding: .4em .8em .4em 1em;
      }

      :host(:focus-visible) {
        box-shadow: var(--media-menu-item-focus-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: var(--media-menu-item-hover-outline, 0);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host(:hover) {
        cursor: var(--media-cursor, pointer);
        background: var(--media-menu-item-hover-background, rgb(92 92 102 / .5));
        outline: var(--media-menu-item-hover-outline);
        outline-offset: var(--media-menu-item-hover-outline-offset,  var(--media-menu-item-outline-offset, -1px));
      }

      :host([aria-checked="true"]) {
        background: var(--media-menu-item-checked-background);
      }

      :host([hidden]) {
        display: none;
      }

      :host([disabled]) {
        pointer-events: none;
        color: rgba(255, 255, 255, .3);
      }

      slot:not([name]) {
        width: 100%;
      }

      slot:not([name="submenu"]) {
        display: inline-flex;
        align-items: center;
        transition: inherit;
        opacity: var(--media-menu-item-opacity, 1);
      }

      slot[name="description"] {
        justify-content: end;
      }

      slot[name="description"] > span {
        display: inline-block;
        margin-inline: 1em .2em;
        max-width: var(--media-menu-item-description-max-width, 100px);
        text-overflow: ellipsis;
        overflow: hidden;
        font-size: .8em;
        font-weight: 400;
        text-align: right;
        position: relative;
        top: .04em;
      }

      slot[name="checked-indicator"] {
        display: none;
      }

      :host(:is([role="menuitemradio"],[role="menuitemcheckbox"])) slot[name="checked-indicator"] {
        display: var(--media-menu-item-checked-indicator-display, inline-block);
      }

      
      svg, img, ::slotted(svg), ::slotted(img) {
        height: var(--media-menu-item-icon-height, var(--media-control-height, 24px));
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        display: block;
      }

      
      [part~="indicator"],
      ::slotted([part~="indicator"]) {
        fill: var(--media-menu-item-indicator-fill,
          var(--media-icon-color, var(--media-primary-color, rgb(238 238 238))));
        height: var(--media-menu-item-indicator-height, 1.25em);
        margin-right: .5ch;
      }

      [part~="checked-indicator"] {
        visibility: hidden;
      }

      :host([aria-checked="true"]) [part~="checked-indicator"] {
        visibility: visible;
      }
    </style>
    <slot name="checked-indicator">
      <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
        <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
      </svg>
    </slot>
    <slot name="prefix"></slot>
    <slot></slot>
    <slot name="description"></slot>
    <slot name="suffix">
      ${this.getSuffixSlotInnerHTML(t)}
    </slot>
    <slot name="submenu"></slot>
  `}function Cp(t){return""}var we={TYPE:"type",VALUE:"value",CHECKED:"checked",DISABLED:"disabled"},ve=class extends l.HTMLElement{constructor(){if(super(),pt(this,xl),pt(this,Bs),pt(this,Hl),pt(this,Ss),pt(this,Ts,!1),pt(this,bo,void 0),pt(this,it,()=>{var e,i;this.submenuElement.items&&this.setAttribute("submenusize",`${this.submenuElement.items.length}`);let a=this.shadowRoot.querySelector('slot[name="description"]'),o=(e=this.submenuElement.checkedItems)==null?void 0:e[0],r=(i=o?.dataset.description)!=null?i:o?.text,s=O.createElement("span");s.textContent=r??"",a.replaceChildren(s)}),pt(this,$i,e=>{let{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",ce(this,$i));return}this.handleClick(e)}),pt(this,Ql,e=>{let{metaKey:i,altKey:a,key:o}=e;if(i||a||!this.keysUsed.includes(o)){this.removeEventListener("keyup",ce(this,$i));return}this.addEventListener("keyup",ce(this,$i),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=P(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[we.TYPE,we.DISABLED,we.CHECKED,we.VALUE]}enable(){this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),Co(this)&&!this.hasAttribute("aria-checked")&&this.setAttribute("aria-checked","false"),this.addEventListener("click",this),this.addEventListener("keydown",this)}disable(){this.removeAttribute("tabindex"),this.removeEventListener("click",this),this.removeEventListener("keydown",this),this.removeEventListener("keyup",this)}handleEvent(e){switch(e.type){case"slotchange":ea(this,xl,Vc).call(this,e);break;case"click":this.handleClick(e);break;case"keydown":ce(this,Ql).call(this,e);break;case"keyup":ce(this,$i).call(this,e);break}}attributeChangedCallback(e,i,a){e===we.CHECKED&&Co(this)&&!ce(this,Ts)?this.setAttribute("aria-checked",a!=null?"true":"false"):e===we.TYPE&&a!==i?this.role="menuitem"+a:e===we.DISABLED&&a!==i&&(a==null?this.enable():this.disable())}connectedCallback(){this.hasAttribute(we.DISABLED)||this.enable(),this.role="menuitem"+this.type,Ll(this,bo,Fl(this,this.parentNode)),ea(this,Ss,Rl).call(this),this.submenuElement&&ea(this,Bs,Kl).call(this),this.shadowRoot.addEventListener("slotchange",this)}disconnectedCallback(){this.disable(),ea(this,Ss,Rl).call(this),Ll(this,bo,null),this.shadowRoot.removeEventListener("slotchange",this)}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(e){this.setAttribute("invoketarget",`${e}`)}get invokeTargetElement(){var e;return this.invokeTarget?(e=Ot(this))==null?void 0:e.querySelector(`#${this.invokeTarget}`):this.submenuElement}get submenuElement(){return this.shadowRoot.querySelector('slot[name="submenu"]').assignedElements({flatten:!0})[0]}get type(){var e;return(e=this.getAttribute(we.TYPE))!=null?e:""}set type(e){this.setAttribute(we.TYPE,`${e}`)}get value(){var e;return(e=this.getAttribute(we.VALUE))!=null?e:this.text}set value(e){this.setAttribute(we.VALUE,e)}get text(){var e;return((e=this.textContent)!=null?e:"").trim()}get checked(){if(Co(this))return this.getAttribute("aria-checked")==="true"}set checked(e){Co(this)&&(Ll(this,Ts,!0),this.setAttribute("aria-checked",e?"true":"false"),e?this.part.add("checked"):this.part.remove("checked"))}handleClick(e){Co(this)||this.invokeTargetElement&&de(this,e.target)&&this.invokeTargetElement.dispatchEvent(new Ut({relatedTarget:this}))}get keysUsed(){return["Enter"," "]}};Ts=new WeakMap;bo=new WeakMap;xl=new WeakSet;Vc=function(t){let e=t.target;if(!e?.name)for(let a of e.assignedNodes({flatten:!0}))a instanceof Text&&a.textContent.trim()===""&&a.remove();e.name==="submenu"&&(this.submenuElement?ea(this,Bs,Kl).call(this):ea(this,Hl,Jc).call(this))};Bs=new WeakSet;Kl=async function(){this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",`${!this.submenuElement.hidden}`),this.submenuElement.addEventListener("change",ce(this,it)),this.submenuElement.addEventListener("addmenuitem",ce(this,it)),this.submenuElement.addEventListener("removemenuitem",ce(this,it)),ce(this,it).call(this)};Hl=new WeakSet;Jc=function(){this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"),this.submenuElement.removeEventListener("change",ce(this,it)),this.submenuElement.removeEventListener("addmenuitem",ce(this,it)),this.submenuElement.removeEventListener("removemenuitem",ce(this,it)),ce(this,it).call(this)};it=new WeakMap;$i=new WeakMap;Ql=new WeakMap;Ss=new WeakSet;Rl=function(){var t;let e=(t=ce(this,bo))==null?void 0:t.radioGroupItems;if(!e)return;let i=e.filter(a=>a.getAttribute("aria-checked")==="true").pop();i||(i=e[0]);for(let a of e)a.setAttribute("aria-checked","false");i?.setAttribute("aria-checked","true")};ve.shadowRootOptions={mode:"open"};ve.getTemplateHTML=Ip;ve.getSuffixSlotInnerHTML=Cp;function Co(t){return t.type==="radio"||t.type==="checkbox"}function Fl(t,e){if(!t)return null;let{host:i}=t.getRootNode();return!e&&i?Fl(t,i):e?.items?e:Fl(e,e?.parentNode)}l.customElements.get("media-chrome-menu-item")||l.customElements.define("media-chrome-menu-item",ve);function bp(t){return`
    ${j.getTemplateHTML(t)}
    <style>
      :host {
        --_menu-bg: rgb(20 20 30 / .8);
        background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
        min-width: var(--media-settings-menu-min-width, 170px);
        border-radius: 2px 2px 0 0;
        overflow: hidden;
      }

      @-moz-document url-prefix() {
        :host{
          --_menu-bg: rgb(20 20 30);
        }
      }

      :host([role="menu"]) {
        
        justify-content: end;
      }

      slot:not([name]) {
        justify-content: var(--media-settings-menu-justify-content);
        flex-direction: var(--media-settings-menu-flex-direction, column);
        overflow: visible;
      }

      #container.has-expanded {
        --media-settings-menu-item-opacity: 0;
      }
    </style>
  `}var wo=class extends j{get anchorElement(){return this.anchor!=="auto"?super.anchorElement:G(this).querySelector("media-settings-menu-button")}};wo.getTemplateHTML=bp;l.customElements.get("media-settings-menu")||l.customElements.define("media-settings-menu",wo);function wp(t){return`
    ${ve.getTemplateHTML.call(this,t)}
    <style>
      slot:not([name="submenu"]) {
        opacity: var(--media-settings-menu-item-opacity, var(--media-menu-item-opacity));
      }

      :host([aria-expanded="true"]:hover) {
        background: transparent;
      }
    </style>
  `}function kp(t){return`
    <svg aria-hidden="true" viewBox="0 0 20 24">
      <path d="m8.12 17.585-.742-.669 4.2-4.665-4.2-4.666.743-.669 4.803 5.335-4.803 5.334Z"/>
    </svg>
  `}var Ai=class extends ve{};Ai.shadowRootOptions={mode:"open"};Ai.getTemplateHTML=wp;Ai.getSuffixSlotInnerHTML=kp;l.customElements.get("media-settings-menu-item")||l.customElements.define("media-settings-menu-item",Ai);var pe=class extends Q{connectedCallback(){super.connectedCallback(),this.invokeTargetElement&&this.setAttribute("aria-haspopup","menu")}get invokeTarget(){return this.getAttribute("invoketarget")}set invokeTarget(e){this.setAttribute("invoketarget",`${e}`)}get invokeTargetElement(){var e;return this.invokeTarget?(e=Ot(this))==null?void 0:e.querySelector(`#${this.invokeTarget}`):null}handleClick(){var e;(e=this.invokeTargetElement)==null||e.dispatchEvent(new Ut({relatedTarget:this}))}};l.customElements.get("media-chrome-menu-button")||l.customElements.define("media-chrome-menu-button",pe);function Mp(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4.5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm7.5 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
      </svg>
    </slot>
  `}function Tp(){return h("Settings")}var ta=class extends pe{static get observedAttributes(){return[...super.observedAttributes,"target"]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",h("settings"))}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:G(this).querySelector("media-settings-menu")}};ta.getSlotTemplateHTML=Mp;ta.getTooltipContentHTML=Tp;l.customElements.get("media-settings-menu-button")||l.customElements.define("media-settings-menu-button",ta);var Pl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},qc=(t,e,i)=>(Pl(t,e,"read from private field"),i?i.call(t):e.get(t)),ys=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Nl=(t,e,i,a)=>(Pl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ds=(t,e,i)=>(Pl(t,e,"access private method"),i),ko,Ls,_s,Gl,Us,Yl,xs=class extends j{constructor(){super(...arguments),ys(this,_s),ys(this,Us),ys(this,ko,[]),ys(this,Ls,void 0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_AUDIO_TRACK_LIST,n.MEDIA_AUDIO_TRACK_ENABLED,n.MEDIA_AUDIO_TRACK_UNAVAILABLE]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_AUDIO_TRACK_ENABLED&&i!==a?this.value=a:e===n.MEDIA_AUDIO_TRACK_LIST&&i!==a&&(Nl(this,ko,Kd(a??"")),Ds(this,_s,Gl).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",Ds(this,Us,Yl))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",Ds(this,Us,Yl))}get anchorElement(){var e;return this.anchor!=="auto"?super.anchorElement:(e=G(this))==null?void 0:e.querySelector("media-audio-track-menu-button")}get mediaAudioTrackList(){return qc(this,ko)}set mediaAudioTrackList(e){Nl(this,ko,e),Ds(this,_s,Gl).call(this)}get mediaAudioTrackEnabled(){var e;return(e=M(this,n.MEDIA_AUDIO_TRACK_ENABLED))!=null?e:""}set mediaAudioTrackEnabled(e){T(this,n.MEDIA_AUDIO_TRACK_ENABLED,e)}};ko=new WeakMap;Ls=new WeakMap;_s=new WeakSet;Gl=function(){if(qc(this,Ls)===JSON.stringify(this.mediaAudioTrackList))return;Nl(this,Ls,JSON.stringify(this.mediaAudioTrackList));let t=this.mediaAudioTrackList;this.defaultSlot.textContent="",t.sort((e,i)=>e.id.localeCompare(i.id,void 0,{numeric:!0}));for(let e of t){let i=this.formatMenuItemText(e.label,e),a=tt({type:"radio",text:i,value:`${e.id}`,checked:e.enabled});a.prepend(xe(this,"checked-indicator")),this.defaultSlot.append(a)}};Us=new WeakSet;Yl=function(){if(this.value==null)return;let t=new l.CustomEvent(u.MEDIA_AUDIO_TRACK_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(t)};l.customElements.get("media-audio-track-menu")||l.customElements.define("media-audio-track-menu",xs);var Sp=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M11 17H9.5V7H11v10Zm-3-3H6.5v-4H8v4Zm6-5h-1.5v6H14V9Zm3 7h-1.5V8H17v8Z"/>
  <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0Z"/>
</svg>`;function Bp(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${Sp}</slot>
  `}function yp(){return h("Audio")}var zc=t=>{let e=h("Audio");t.setAttribute("aria-label",e)},ia=class extends pe{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_AUDIO_TRACK_ENABLED,n.MEDIA_AUDIO_TRACK_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),zc(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_LANG&&zc(this)}get invokeTargetElement(){var e;return this.invokeTarget!=null?super.invokeTargetElement:(e=G(this))==null?void 0:e.querySelector("media-audio-track-menu")}get mediaAudioTrackEnabled(){var e;return(e=M(this,n.MEDIA_AUDIO_TRACK_ENABLED))!=null?e:""}set mediaAudioTrackEnabled(e){T(this,n.MEDIA_AUDIO_TRACK_ENABLED,e)}};ia.getSlotTemplateHTML=Bp;ia.getTooltipContentHTML=yp;l.customElements.get("media-audio-track-menu-button")||l.customElements.define("media-audio-track-menu-button",ia);var ql=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Dp=(t,e,i)=>(ql(t,e,"read from private field"),i?i.call(t):e.get(t)),Wl=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},_p=(t,e,i,a)=>(ql(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Qs=(t,e,i)=>(ql(t,e,"access private method"),i),Os,Rs,Vl,Fs,Jl,Up=`
  <svg aria-hidden="true" viewBox="0 0 26 24" part="captions-indicator indicator">
    <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
  </svg>`;function Lp(t){return`
    ${j.getTemplateHTML(t)}
    <slot name="captions-indicator" hidden>${Up}</slot>
  `}var Mo=class extends j{constructor(){super(...arguments),Wl(this,Rs),Wl(this,Fs),Wl(this,Os,void 0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_SUBTITLES_LIST,n.MEDIA_SUBTITLES_SHOWING]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_SUBTITLES_LIST&&i!==a?Qs(this,Rs,Vl).call(this):e===n.MEDIA_SUBTITLES_SHOWING&&i!==a&&(this.value=a||"",Qs(this,Rs,Vl).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",Qs(this,Fs,Jl))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",Qs(this,Fs,Jl))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:G(this).querySelector("media-captions-menu-button")}get mediaSubtitlesList(){return Zc(this,n.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){jc(this,n.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Zc(this,n.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){jc(this,n.MEDIA_SUBTITLES_SHOWING,e)}};Os=new WeakMap;Rs=new WeakSet;Vl=function(){var t;let e=Dp(this,Os)!==JSON.stringify(this.mediaSubtitlesList),i=this.value!==this.getAttribute(n.MEDIA_SUBTITLES_SHOWING);if(!e&&!i)return;_p(this,Os,JSON.stringify(this.mediaSubtitlesList)),this.defaultSlot.textContent="";let a=!this.value,o=tt({type:"radio",text:this.formatMenuItemText(h("Off")),value:"off",checked:a});o.prepend(xe(this,"checked-indicator")),this.defaultSlot.append(o);let r=this.mediaSubtitlesList;for(let s of r){let d=tt({type:"radio",text:this.formatMenuItemText(s.label,s),value:tr(s),checked:this.value==tr(s)});d.prepend(xe(this,"checked-indicator")),((t=s.kind)!=null?t:"subs")==="captions"&&d.append(xe(this,"captions-indicator")),this.defaultSlot.append(d)}};Fs=new WeakSet;Jl=function(){let t=this.mediaSubtitlesShowing,e=this.getAttribute(n.MEDIA_SUBTITLES_SHOWING),i=this.value!==e;if(t?.length&&i&&this.dispatchEvent(new l.CustomEvent(u.MEDIA_DISABLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:t})),!this.value||!i)return;let a=new l.CustomEvent(u.MEDIA_SHOW_SUBTITLES_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(a)};Mo.getTemplateHTML=Lp;var Zc=(t,e)=>{let i=t.getAttribute(e);return i?Nt(i):[]},jc=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}let a=ct(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-menu")||l.customElements.define("media-captions-menu",Mo);var xp=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Qp=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;function Rp(){return`
    <style>
      :host([data-captions-enabled="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([data-captions-enabled="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${xp}</slot>
      <slot name="off">${Qp}</slot>
    </slot>
  `}function Fp(){return h("Captions")}var Xc=t=>{t.setAttribute("data-captions-enabled",ir(t).toString())},$c=t=>{t.setAttribute("aria-label",h("closed captions"))},aa=class extends pe{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_SUBTITLES_LIST,n.MEDIA_SUBTITLES_SHOWING,n.MEDIA_LANG]}connectedCallback(){super.connectedCallback(),$c(this),Xc(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_SUBTITLES_SHOWING?Xc(this):e===n.MEDIA_LANG&&$c(this)}get invokeTargetElement(){var e;return this.invokeTarget!=null?super.invokeTargetElement:(e=G(this))==null?void 0:e.querySelector("media-captions-menu")}get mediaSubtitlesList(){return eh(this,n.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){th(this,n.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return eh(this,n.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){th(this,n.MEDIA_SUBTITLES_SHOWING,e)}};aa.getSlotTemplateHTML=Rp;aa.getTooltipContentHTML=Fp;var eh=(t,e)=>{let i=t.getAttribute(e);return i?Nt(i):[]},th=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}let a=ct(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-menu-button")||l.customElements.define("media-captions-menu-button",aa);var ih=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ra=(t,e,i)=>(ih(t,e,"read from private field"),i?i.call(t):e.get(t)),zl=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},oa=(t,e,i)=>(ih(t,e,"access private method"),i),xt,sa,To,Ks,jl,Zl={RATES:"rates"},Hs=class extends j{constructor(){super(),zl(this,sa),zl(this,Ks),zl(this,xt,new vt(this,Zl.RATES,{defaultValue:Pn})),oa(this,sa,To).call(this)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PLAYBACK_RATE,Zl.RATES]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_PLAYBACK_RATE&&i!=a?(this.value=a,oa(this,sa,To).call(this)):e===Zl.RATES&&i!=a&&(ra(this,xt).value=a,oa(this,sa,To).call(this))}connectedCallback(){super.connectedCallback(),this.addEventListener("change",oa(this,Ks,jl))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",oa(this,Ks,jl))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:G(this).querySelector("media-playback-rate-menu-button")}get rates(){return ra(this,xt)}set rates(e){e?Array.isArray(e)?ra(this,xt).value=e.join(" "):typeof e=="string"&&(ra(this,xt).value=e):ra(this,xt).value="",oa(this,sa,To).call(this)}get mediaPlaybackRate(){return _(this,n.MEDIA_PLAYBACK_RATE,Zt)}set mediaPlaybackRate(e){L(this,n.MEDIA_PLAYBACK_RATE,e)}};xt=new WeakMap;sa=new WeakSet;To=function(){this.defaultSlot.textContent="";let t=this.mediaPlaybackRate,e=new Set(Array.from(ra(this,xt)).map(a=>Number(a)));t>0&&!e.has(t)&&e.add(t);let i=Array.from(e).sort((a,o)=>a-o);for(let a of i){let o=tt({type:"radio",text:this.formatMenuItemText(`${a}x`,a),value:a.toString(),checked:t===a});o.prepend(xe(this,"checked-indicator")),this.defaultSlot.append(o)}};Ks=new WeakSet;jl=function(){if(!this.value)return;let t=new l.CustomEvent(u.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(t)};l.customElements.get("media-playback-rate-menu")||l.customElements.define("media-playback-rate-menu",Hs);var Ns=1;function Op(t){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
      
      :host([aria-expanded="true"]) slot {
        display: block;
      }

      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${t.mediaplaybackrate||Ns}x</slot>
  `}function Kp(){return h("Playback rate")}var na=class extends pe{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PLAYBACK_RATE]}constructor(){var e;super(),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${(e=this.mediaPlaybackRate)!=null?e:Ns}x`}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),e===n.MEDIA_PLAYBACK_RATE){let o=a?+a:Number.NaN,r=Number.isNaN(o)?Ns:o;this.container.innerHTML=`${r}x`,this.setAttribute("aria-label",h("Playback rate {playbackRate}",{playbackRate:r}))}}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:G(this).querySelector("media-playback-rate-menu")}get mediaPlaybackRate(){return _(this,n.MEDIA_PLAYBACK_RATE,Ns)}set mediaPlaybackRate(e){L(this,n.MEDIA_PLAYBACK_RATE,e)}};na.getSlotTemplateHTML=Op;na.getTooltipContentHTML=Kp;l.customElements.get("media-playback-rate-menu-button")||l.customElements.define("media-playback-rate-menu-button",na);var $l=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},So=(t,e,i)=>($l(t,e,"read from private field"),i?i.call(t):e.get(t)),Gs=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ah=(t,e,i,a)=>($l(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),la=(t,e,i)=>($l(t,e,"access private method"),i),Bo,Aa,da,yo,Ys,Xl,Ps=class extends j{constructor(){super(...arguments),Gs(this,da),Gs(this,Ys),Gs(this,Bo,[]),Gs(this,Aa,{})}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_RENDITION_LIST,n.MEDIA_RENDITION_SELECTED,n.MEDIA_RENDITION_UNAVAILABLE,n.MEDIA_HEIGHT]}static formatMenuItemText(e,i){return super.formatMenuItemText(e,i)}static formatRendition(e,{showBitrate:i=!1}={}){let a=`${Math.min(e.width,e.height)}p`;if(i&&e.bitrate){let o=e.bitrate/1e6,r=`${o.toFixed(o<1?1:0)} Mbps`;return`${a} (${r})`}return this.formatMenuItemText(a,e)}static compareRendition(e,i){var a,o;return i.height===e.height?((a=i.bitrate)!=null?a:0)-((o=e.bitrate)!=null?o:0):i.height-e.height}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_RENDITION_SELECTED&&i!==a?(this.value=a??"auto",la(this,da,yo).call(this)):e===n.MEDIA_RENDITION_LIST&&i!==a?(ah(this,Bo,Fd(a)),la(this,da,yo).call(this)):e===n.MEDIA_HEIGHT&&i!==a&&la(this,da,yo).call(this)}connectedCallback(){super.connectedCallback(),this.addEventListener("change",la(this,Ys,Xl))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("change",la(this,Ys,Xl))}get anchorElement(){return this.anchor!=="auto"?super.anchorElement:G(this).querySelector("media-rendition-menu-button")}get mediaRenditionList(){return So(this,Bo)}set mediaRenditionList(e){ah(this,Bo,e),la(this,da,yo).call(this)}get mediaRenditionSelected(){return M(this,n.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){T(this,n.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return _(this,n.MEDIA_HEIGHT)}set mediaHeight(e){L(this,n.MEDIA_HEIGHT,e)}compareRendition(e,i){return this.constructor.compareRendition(e,i)}formatMenuItemText(e,i){return this.constructor.formatMenuItemText(e,i)}formatRendition(e,i){return this.constructor.formatRendition(e,i)}showRenditionBitrate(e){return this.mediaRenditionList.some(i=>i!==e&&i.height===e.height&&i.bitrate!==e.bitrate)}};Bo=new WeakMap;Aa=new WeakMap;da=new WeakSet;yo=function(){if(So(this,Aa).mediaRenditionList===JSON.stringify(this.mediaRenditionList)&&So(this,Aa).mediaHeight===this.mediaHeight)return;So(this,Aa).mediaRenditionList=JSON.stringify(this.mediaRenditionList),So(this,Aa).mediaHeight=this.mediaHeight;let t=this.mediaRenditionList.sort(this.compareRendition.bind(this)),e=t.find(s=>s.id===this.mediaRenditionSelected);for(let s of t)s.selected=s===e;this.defaultSlot.textContent="";let i=!this.mediaRenditionSelected;for(let s of t){let d=this.formatRendition(s,{showBitrate:this.showRenditionBitrate(s)}),A=tt({type:"radio",text:d,value:`${s.id}`,checked:s.selected&&!i});A.prepend(xe(this,"checked-indicator")),this.defaultSlot.append(A)}let a=e&&this.showRenditionBitrate(e),o=i?e?this.formatMenuItemText(`${h("Auto")} \u2022 ${this.formatRendition(e,{showBitrate:a})}`,e):this.formatMenuItemText(`${h("Auto")} (${this.mediaHeight}p)`):this.formatMenuItemText(h("Auto")),r=tt({type:"radio",text:o,value:"auto",checked:i});r.dataset.description=o,r.prepend(xe(this,"checked-indicator")),this.defaultSlot.append(r)};Ys=new WeakSet;Xl=function(){if(this.value==null)return;let t=new l.CustomEvent(u.MEDIA_RENDITION_REQUEST,{composed:!0,bubbles:!0,detail:this.value});this.dispatchEvent(t)};l.customElements.get("media-rendition-menu")||l.customElements.define("media-rendition-menu",Ps);var Hp=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M13.5 2.5h2v6h-2v-2h-11v-2h11v-2Zm4 2h4v2h-4v-2Zm-12 4h2v6h-2v-2h-3v-2h3v-2Zm4 2h12v2h-12v-2Zm1 4h2v6h-2v-2h-8v-2h8v-2Zm4 2h7v2h-7v-2Z" />
</svg>`;function Np(){return`
    <style>
      :host([aria-expanded="true"]) slot[name=tooltip] {
        display: none;
      }
    </style>
    <slot name="icon">${Hp}</slot>
  `}function Gp(){return h("Quality")}var ca=class extends pe{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_RENDITION_SELECTED,n.MEDIA_RENDITION_UNAVAILABLE,n.MEDIA_HEIGHT]}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-label",h("quality"))}get invokeTargetElement(){return this.invokeTarget!=null?super.invokeTargetElement:G(this).querySelector("media-rendition-menu")}get mediaRenditionSelected(){return M(this,n.MEDIA_RENDITION_SELECTED)}set mediaRenditionSelected(e){T(this,n.MEDIA_RENDITION_SELECTED,e)}get mediaHeight(){return _(this,n.MEDIA_HEIGHT)}set mediaHeight(e){L(this,n.MEDIA_HEIGHT,e)}};ca.getSlotTemplateHTML=Np;ca.getTooltipContentHTML=Gp;l.customElements.get("media-rendition-menu-button")||l.customElements.define("media-rendition-menu-button",ca);var id=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ot=(t,e,i)=>(id(t,e,"read from private field"),i?i.call(t):e.get(t)),at=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},oh=(t,e,i,a)=>(id(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),ke=(t,e,i)=>(id(t,e,"access private method"),i),ua,Do,Zs,ci,ha,ad,rh,Ws,ed,Vs,td,sh,qs,zs,Js;function Yp(t){return`
      ${j.getTemplateHTML(t)}
      <style>
        :host {
          --_menu-bg: rgb(20 20 30 / .8);
          background: var(--media-settings-menu-background,
            var(--media-menu-background,
              var(--media-control-background,
                var(--media-secondary-color, var(--_menu-bg)))));
          min-width: var(--media-settings-menu-min-width, 170px);
          border-radius: 2px;
          overflow: hidden;
        }
      </style>
    `}var _o=class extends j{constructor(){super(),at(this,Do),at(this,ci),at(this,ad),at(this,Ws),at(this,td),at(this,ua,!1),at(this,Vs,e=>{let i=e.target,a=i?.nodeName==="VIDEO",o=ke(this,Ws,ed).call(this,i);(a||o)&&(ot(this,ua)?ke(this,ci,ha).call(this):ke(this,td,sh).call(this,e))}),at(this,qs,e=>{let i=e.target,a=this.contains(i),o=e.button===2,r=i?.nodeName==="VIDEO",s=ke(this,Ws,ed).call(this,i);a||o&&(r||s)||ke(this,ci,ha).call(this)}),at(this,zs,e=>{e.key==="Escape"&&ke(this,ci,ha).call(this)}),at(this,Js,e=>{var i,a;let o=e.target;if((i=o.matches)!=null&&i.call(o,'button[invoke="copy"]')){let r=(a=o.closest("media-context-menu-item"))==null?void 0:a.querySelector('input[slot="copy"]');r&&navigator.clipboard.writeText(r.value)}ke(this,ci,ha).call(this)}),this.setAttribute("noautohide",""),ke(this,Do,Zs).call(this)}connectedCallback(){super.connectedCallback(),G(this).addEventListener("contextmenu",ot(this,Vs)),this.addEventListener("click",ot(this,Js))}disconnectedCallback(){super.disconnectedCallback(),G(this).removeEventListener("contextmenu",ot(this,Vs)),this.removeEventListener("click",ot(this,Js)),document.removeEventListener("mousedown",ot(this,qs)),document.removeEventListener("keydown",ot(this,zs))}};ua=new WeakMap;Do=new WeakSet;Zs=function(){this.hidden=!ot(this,ua)};ci=new WeakSet;ha=function(){oh(this,ua,!1),ke(this,Do,Zs).call(this)};ad=new WeakSet;rh=function(){document.querySelectorAll("media-context-menu").forEach(e=>{var i;e!==this&&ke(i=e,ci,ha).call(i)})};Ws=new WeakSet;ed=function(t){return t?t.hasAttribute("slot")&&t.getAttribute("slot")==="media"?!0:t.nodeName.includes("-")&&t.tagName.includes("-")?t.hasAttribute("src")||t.hasAttribute("poster")||t.hasAttribute("preload")||t.hasAttribute("playsinline"):!1:!1};Vs=new WeakMap;td=new WeakSet;sh=function(t){t.preventDefault(),ke(this,ad,rh).call(this),oh(this,ua,!0),this.style.position="fixed",this.style.left=`${t.clientX}px`,this.style.top=`${t.clientY}px`,ke(this,Do,Zs).call(this),document.addEventListener("mousedown",ot(this,qs),{once:!0}),document.addEventListener("keydown",ot(this,zs),{once:!0})};qs=new WeakMap;zs=new WeakMap;Js=new WeakMap;_o.getTemplateHTML=Yp;l.customElements.get("media-context-menu")||l.customElements.define("media-context-menu",_o);function Pp(t){return`
    ${ve.getTemplateHTML.call(this,t)}
    <style>
        ::slotted(*) {
            color: var(--media-text-color, white);
            text-decoration: none;
            border: none;
            background: none;
            cursor: pointer;
            padding: 0;
            min-height: var(--media-control-height, 24px);
        }
    </style>
  `}var ma=class extends ve{};ma.shadowRootOptions={mode:"open"};ma.getTemplateHTML=Pp;l.customElements.get("media-context-menu-item")||l.customElements.define("media-context-menu-item",ma);var od=l.document?.createElement?.("template");od&&(od.innerHTML=String.raw`
    <style>
      :host {
        --media-range-background: transparent;

        --media-range-track-height: 1px;
        --media-range-track-background: transparent;

        --media-preview-time-background: transparent;
        --media-preview-time-margin: 0;
        --media-preview-time-padding: 0;
        --media-tooltip-display: none;

        --_c-buttons-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIgAAAAkCAMAAABluoL1AAAA51BMVEUICBDv//+9ztatvcattcaXqLkAxv+ElKV7jJx7hJRje4RSa3NSY3NKWms5OVo4OFo4OFk4N1g3N1c2NlY2NlU1NlQ2NVQ2NVM1NVQ0NFM0NFEzNFE0M1I0M1EzM1AyMk8xMk0yMU4xMU4xMU0wMEsvMEswL0wwL0svL0ouLkktLkguLUgtLUcsLEYsLEUrLEQsK0YsK0QsK0MrK0QqKkMqKUIqKUEpKUAoKD8nKD4oJz4nJz0mJjslJjsmJTwmJTslJTokJDkjJDgkIzgkIzcjIzYiIjUiITQiITMhITQgIDMgHzIfHzEp3zRgAAACSklEQVR42s2WUW7bMBBEh1ypFULwvwfoFXqBfvf+52gB1dCHxa1LkdhoPSksCKnzAmSNx8VoIgmBMTA+f+f6G9dfuf7CNbcR6z0YA9fgOh7a5nYAAhxRQuF6PaSVa2bHEPFEEozYVEptVmnaNk2nG31ULWi+Y8kWYrqTloSG+WWuR9sAStdWBaaXZe6jsqL5StNGu57XaYE1QXRHnmVXJeIIxTXxPXYnkfdQXqXgCAJrQnrsTwbWw73XCxJ+P3BFgjVxATpjY0awO9KVodgxz9aPsIJS4MONYMAXCVdwrte+rXgQv30N2JMMezTWZGA1EFz0owjr0Vnc2QDXhNYwjj8a3mOGYzBPns7sasRmXZY4QUNmF+MYuMYhrcdCRIgeuFauC9fhUEjSWOCIZZAx4J7CdTy0rVz/AiP8UEBRQlEFtEQtgF4FuuJmUaD1ByvCFXWrag3tU13TAkD1piNWWaEaVoRSj/CX179/4sPwMjleEp7CJJ7J+rmC76DNTjI1MDV4P5neQZu1Isjon5r2vIMmFjn3Joh4HksGkBd0JulF66wDptlfgxt1+O0GD9m02bzRdk3vhmmAFMnZBsm+0+jZZsUgRWg0cLpIhivi8EWQeTRwtkiGLwLjrghoRgU4WSTDF8mNzQ4PfgkWnIAmyOXtLwzjBZzLZRxxjsvoLjoaAPzLKuyuipx/WeX1y5pAsSI3xGdYjTNFxAY+UdCXpV1wG6athvsfUIffbvAQkX8Uif016Y+qDdNo+Odbh99u8BDTnPR/9Rt35A8/0DaYkTiICwAAAABJRU5ErkJggg==');
        --_monoster-image: url('data:image/png;base64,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');

        image-rendering: pixelated;
      }

      media-time-range,
      media-time-range:active,
      media-time-range:hover {
        --media-range-thumb-width: 28px;
        --media-range-thumb-height: 10px;
        --media-range-thumb-border-radius: 0;
        --media-range-thumb-background: 58px 0 url('data:image/png;base64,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');
      }

      media-volume-range,
      media-volume-range:active,
      media-volume-range:hover {
        --media-range-thumb-width: 14px;
        --media-range-thumb-height: 10px;
        --media-range-thumb-border-radius: 0;
        --media-range-thumb-background: 53px 443px url('data:image/png;base64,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');
      }

      .wrapper {
        position: relative;
        width: 275px;
        height: 116px;
        background: url('data:image/png;base64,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');
        -webkit-user-select: none;
        -moz-user-select: none;
        user-select: none;
      }

      .controls {
        position: absolute;
        top: 88px;
        left: 16px;
        display: flex;
      }

      media-seek-backward-button {
        display: block;
        overflow: hidden;
        padding: 0;
        width: 23px;
        height: 18px;
      }

      media-seek-backward-button div[slot='icon'] {
        width: 23px;
        height: 18px;
        background: 136px 0 var(--_c-buttons-image);
      }

      media-seek-backward-button:active div[slot='icon'] {
        width: 23px;
        height: 18px;
        background: 136px 18px var(--_c-buttons-image);
      }

      media-play-button {
        display: block;
        overflow: hidden;
        padding: 0;
        width: 23px;
        height: 18px;
      }

      media-play-button.play div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 114px 0 var(--_c-buttons-image);
      }

      media-play-button.play div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 114px 0 var(--_c-buttons-image);
      }

      media-play-button.play:active div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 114px 18px var(--_c-buttons-image);
      }

      media-play-button.play:active div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 114px 18px var(--_c-buttons-image);
      }

      media-play-button.pause div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 91px 0 var(--_c-buttons-image);
      }

      media-play-button.pause div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 91px 0 var(--_c-buttons-image);
      }

      media-play-button.pause:active div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 91px 18px var(--_c-buttons-image);
      }

      media-play-button.pause:active div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 91px 18px var(--_c-buttons-image);
      }

      media-play-button.stop div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 68px 0 var(--_c-buttons-image);
      }

      media-play-button.stop div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 68px 0 var(--_c-buttons-image);
      }

      media-play-button.stop:active div[slot='play'] {
        width: 23px;
        height: 18px;
        background: 68px 18px var(--_c-buttons-image);
      }

      media-play-button.stop:active div[slot='pause'] {
        width: 23px;
        height: 18px;
        background: 68px 18px var(--_c-buttons-image);
      }

      media-seek-forward-button {
        display: block;
        overflow: hidden;
        padding: 0;
        width: 23px;
        height: 18px;
      }

      media-seek-forward-button div[slot='icon'] {
        width: 23px;
        height: 18px;
        background: 45px 0 var(--_c-buttons-image);
      }

      media-seek-forward-button:active div[slot='icon'] {
        width: 23px;
        height: 18px;
        background: 45px 18px var(--_c-buttons-image);
      }

      media-fullscreen-button {
        display: block;
        overflow: hidden;
        padding: 0;
        margin-top: 1px;
        margin-left: 6px;
        width: 22px;
        height: 16px;
      }

      media-fullscreen-button div[slot='enter'] {
        width: 23px;
        height: 16px;
        background: 22px 0 var(--_c-buttons-image);
      }

      media-fullscreen-button:active div[slot='enter'] {
        width: 23px;
        height: 16px;
        background: 22px 20px var(--_c-buttons-image);
      }

      media-time-display {
        position: absolute;
        background: black;
        line-height: 20px;
        top: 23px;
        left: 61px;
        padding: 0;
        color: #00e201;
        letter-spacing: -0.04rem;
        font-family: 'winamp-numbers', monaco;
        font-size: 83%;
        font-smooth: never;
        -webkit-font-smoothing: none;
      }

      media-time-range {
        --media-range-bar-color: transparent;
        --media-time-range-buffered-color: transparent;
        position: absolute;
        top: 71px;
        left: 17px;
        background: transparent;
        height: 12px;
        width: 248px;
        padding: 0;
      }

      media-volume-range {
        --media-range-bar-color: transparent;
        position: absolute;
        top: 58px;
        left: 108px;
        background: 0 -2px url('data:image/png;base64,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');
        height: 10px;
        width: 68px;
        padding: 0;
      }

      .balance {
        position: absolute;
        top: 58px;
        left: 177px;
        background: -9px -2px url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEQAAAGxCAMAAADs5eCeAAAC2VBMVEUBAQH////a5+rg2zfIxdPB4kbb1jXJ3D7I2z694TjhzD7G2jCp40bF2TDgyTDD1T7Zxj6k4jij4Ti/0zCa4z6k20XZwzCtvMSS4TCb2jnJxDHhtjeF4jfFwCrgsiixv17fsSiC3D7ZsTeyxDHCs1ymxzG/uyrJtDGawmBz3D7ZrCd/1T562jCuwCqUyjiprI/FsSpw1T6QxzF30zBp2TDhmTeEwF2XrI+KxDCyriuBxyrJoCnZlDfgkih0xzGXtDFyxyrFnCOerivCk1etkouho1DZjieEtDGGoYhixDGynCqEq1VrwCqTk6LbhC9lvjd3tCvgfC5cwCrAhFOOjp6fmyzJhSmMjJzZfB+Li5xauiiIoDFnsSvJgSCOmyzFgCNrpU2Nmizgch6fkCyHh5iLmCx3oDHZbx7gZy7Cb1OpfErGeA97hJRCtiZWqypnoCzDciOGi0J+fpKfgSe/dRB9fZJ9fZCydiV8fJB8e457epCbfiduj0PgXB6/bRtPpCPgWC5cmyw0shWLfjjFZRtRmyygaTquag2RbkKfbCfJVyLgTB5MlSWeayawYh9uboSbaSdMi0CuV0bFURtbgTYunBKeYhLgPCZxci6KYzYomRybXSFHhie3RUuRWj2XXCGfVyHFQxsujhaOWxeyRx6JVi6RTT3gLBVIcy2fSSEYkgsvgBx3VCngHyYchRKfPiFKWmumNDeKRC1TUm/FJxKRODkVfwpPU0SyKBbgDhV0QiRJSWOfKhseaRY7TkFRQkCKKSjFDBKyERafFht3JSI5OVpSMT44OFk4OFc3OFg3OFc4N1g4N1c3N1c2NlY2NlU1NlQ1NlM2NVQ2NVM1NVQ0NFM0NFEzNFIzNFE0M1I0M1EzM1AyMk8yMU4xMU42NyExMU0vL0kvL0QpOCE5LSA4Jh0ZLhwjIzg5Gh0fHzIZICobGysYGCYXGCUYFyUXFyQWFiMLDxYAAADQa0lTAAAAAXRSTlMAQObYZgAABOJJREFUeNrt1utbk3Ucx3EkIzuYpmlhJ9FQU7LMSkzTstSEDlYmRRZYmUWGhzQr6ShFmYIQGFZmGBUFGRWlQWAYueEaQ9gW27CSDjYscfsL+t2bHLqu2+/nlz7KPu/Bg/vBPtfu7bfXtYiuLBbbdxabxWaz2Y0aGhwNDkdTk7Oxudnlcbk8brfX52uNkLOo1EK9td5q322sqJkmR5NTpVY8nhZjxAdHbKGs9WohvKFWGhv3uJpdLrXi9np9rWjkZ/+fB1V/HTTqUH+qQx2Huuo4sH+fG92O//dqVFsVeiUHqr9EleSgV7K/eutHcltz56CRfTWlb8jl3pCERhosn+c8tSzcimUrjJ7o7EnV4w/clFSFRmw2i3FKbLvtRg5VkzpqzU7jrHncLcYH3Nq6F42oiXqr1W7/Xh0SlRpxGrmM0+pt8ala98KR0HlVE8aGXW04nM7GPcaIx+P9wWtsaIwc/t5YQ+c1fDtqInQzbrevcwQfe6stfDPhDacx4gp9b7xer3E3P6KR3lpFmEUKAAWlctU1GhRsKZDbokFBacELcgU6FOQ+KpdKCkgBKTDJ/0vJW3IlGhSUrH1Wbm0upqAkPVkuPVWHglvkUieQAlJACkwpeFFOi4L05NukktM1KMiddbncLB0KUsddJDXuSlJACkiBOQXPy2lRMO9GuXkZmIL8KePjpMZPSdShYEyM1BhSQApIwZEoWCylS8E1UpoUxJ0rFadDwbbUGHEkhhSQgv8dBSELfJiCxaD8mipEQf7sq0CzM3IgBfFng+IT52AKos8Uix41IekYKTAsuKuKFJCC44yC/AdBOhTMjL9MLH4mpiBjbPSAM4QGRI/VoCBx0Glig0ZdQgpIASkgBaSAFJACs/w/Fd4NKtwGKSicGguauhRTEHsyKHY6pmD6iaALSAEpIAWmFCyYf6/Q/AU6FEy7GDQNU7B0+MC+pwr1HThch4J+fU4S6tOPFJACUkAKSAEpIAWkgBSQAlJACkgBKSAFgII7QDoUTBxxntiIiZiC1UOiok4QiooaokOB2hBXLiQFpIAUmFJwP6hwB6Yg4VJQggYFIwefLjZ4pA4F/U8R608KSAEpIAWkgBSQAlJACkgBKThi/l/LVj0mtkqLgmtBCasxBZNGDz1faOjoSRoUpA07R2wYKSAFpMCcgvXrXhFat74MU1C2MgW08mVIwca5M64WmzE3DVKwI23yFWKTr7ueFJACUkAKSAEpIAVm+X+r3Pym2GYdCrKfAWVvhBS8t+RO0BINCl66GXQ7KSAFpMCUgndBlZiCyg1ZoA2YgrKs5Y+ILc/SoSDlHrGUNFJACkiBKQXvgMo0KMjOBGW/jX8VZC68T2xhpg4Ft4L4q4AUkAJzCj4EVe7CFBS/BirGFHy25mnQGg0K8h4CPUwKSAEpMKHgj7pPQFoUFIGK38cUFL0KKsqDFOzKew5ECkgBKTCn4GtQHaagbnsFaPsXkIJvKj4AVWhQ8OnroDxSQApIgSkF34J0KNhZC9qpQUHtV6DaTRoUfAzaRAr+ixT0huEi2mA4NNKuU0RboEfqWT0vtUcCkd2pp6nL7gK6I8HIYGflwWBbMPKszhaVB49hJGA8/vVIL+Nx/Iwcrrw98M83NnDUI4u60h8JlHenzknPS/2RtvZAe3tA/R/9ie31N7YGHsipeNLZAAAAAElFTkSuQmCC');
        height: 10px;
        width: 37px;
        padding: 0;
      }

      .monoster {
        position: absolute;
        left: 215px;
        top: 40px;
        width: 50px;
        height: 15px;
        display: flex;
      }

      .monoster :first-child {
        width: 24px;
        height: 13px;
        background: 24px 13px var(--_monoster-image);
      }

      .monoster :last-child {
        width: 26px;
        height: 13px;
        background: 0px 25px var(--_monoster-image);
      }

      marquee {
        position: absolute;
        left: 111px;
        top: 27px;
        width: 153px;
        letter-spacing: 0.02rem;
        font-family: winamp, monaco;
        font-size: 6px;
        line-height: 1;
        color: #00e201;
        font-smooth: never;
        -webkit-font-smoothing: none;
        text-transform: uppercase;
      }

      .kbps {
        position: absolute;
        left: 111px;
        top: 43px;
        width: 153px;
        letter-spacing: 0.02rem;
        font-family: winamp, monaco;
        font-size: 6px;
        line-height: 1;
        color: #00e201;
        font-smooth: never;
        -webkit-font-smoothing: none;
      }

      .khz {
        position: absolute;
        left: 156px;
        top: 43px;
        width: 153px;
        letter-spacing: 0.02rem;
        font-family: winamp, monaco;
        font-size: 6px;
        line-height: 1;
        color: #00e201;
        font-smooth: never;
        -webkit-font-smoothing: none;
      }

      media-play-button.play-pause-indicator {
        display: block;
        overflow: hidden;
        background: none;
        position: absolute;
        top: 28px;
        left: 24px;
        padding: 0;
        width: 9px;
        height: 9px;
      }

      media-play-button.play-pause-indicator div[slot='play'] {
        width: 9px;
        height: 9px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJAgMAAACd/+6DAAAACVBMVEUAAAAA6AAYISlH3xqZAAAAGUlEQVQI12Po6GhgAIHWkAYG1hBUGgSA8gCN1wfe41RVhgAAAABJRU5ErkJggg==');
      }

      media-play-button.play-pause-indicator div[slot='pause'] {
        width: 9px;
        height: 9px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJAgMAAACd/+6DAAAACVBMVEUAAAAA6AAYISlH3xqZAAAAH0lEQVQI12Po8GhgYAhgYOgIAdKhQDrUAUKHQMU9GgCL+gfA1jUO8AAAAABJRU5ErkJggg==');
      }

      media-play-button.vu-meter {
        display: block;
        overflow: hidden;
        background: none;
        position: absolute;
        top: 40px;
        left: 20px;
        padding: 0;
        width: 88px;
        height: 22px;
      }

      media-play-button.vu-meter div[slot='play'] {
        width: 88px;
        height: 22px;
        background: none;
      }

      media-play-button.vu-meter div[slot='pause'] {
        width: 88px;
        height: 22px;
        background: 0 0 url('data:image/gif;base64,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');
      }

      .display {
        position: absolute;
        left: 10px;
        top: 22px;
      }

      .eq {
        position: absolute;
        left: 220px;
        top: 57px;
        width: 22px;
        height: 12px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAMBAMAAAB7FTvLAAAAIVBMVEUA1gArK0QvN01KWmtSY3N7hJSElKWttca9ztbV3vLv//9R/wqlAAAAT0lEQVQI12Moh4MyAYaqVTBQAuR0QEF7MIhjbNzRpNGkAeEYcHZodGg0wTlKGjCO5UyQDFQZEAD1QGTg9gA55amhUADkpBjDgQCDIAIIAAAWsDNHmvvPEQAAAABJRU5ErkJggg==');
      }

      .pl {
        position: absolute;
        left: 243px;
        top: 57px;
        width: 22px;
        height: 12px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAMBAMAAAB7FTvLAAAAIVBMVEUA1gArK0QvN01KWmtSY3N7hJSElKWttca9ztbV3vLv//9R/wqlAAAASklEQVQI12Moh4MyAYaqVTBQAuR0QEF7MIhjbNyhpKEB5RhwdmggcxAyljM7NDpgHCDQAMqBOXB7gJzy1FAoAHJSjOFAgEEQAQQAwMcyRToQk0kAAAAASUVORK5CYII=');
      }

      .loop {
        position: absolute;
        left: 211px;
        top: 89px;
        width: 28px;
        height: 14px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAPCAMAAADAkV+TAAAAeFBMVEUQWgAoKD8pKUApKkEqKUEqKkEqKkMrK0QsK0MsK0QsLEUsLEYtLUcuLUcuLUguLkkvL0ovN00wL0swL0wwMEsxMU01NlQ2NVM2NVQ2NlU2NlY3N1c3N1g3OFg4N1g4OFlKWmtSY3N7hJSElKWttca9ztbV3vLv//8ki4GoAAAAgUlEQVQYGQXBMQ7CUAwFMP+SzkgoO1vvfyQOgJBYWKB52OsOQpIVSJaZTdTnCgAAIDUuAACAcwoDAAAyKfCFHQBAAQ+OyO8NGlAAkL3Bs4Fa4AAvGgAqsAfQAKAWAPQTNKACgNYAoBYBAAAozgQAAFAyAQAAWLeRNSQRmS3j3GTCH4ZgNtlEi15VAAAAAElFTkSuQmCC');
      }

      media-captions-button {
        position: absolute;
        left: 165px;
        top: 89px;
        width: 46px;
        height: 14px;
        padding: 0;
        overflow: hidden;
      }

      media-captions-button div[slot='on'] {
        width: 46px;
        height: 14px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAPCAMAAABDVWaoAAAAilBMVEUQWgAqKUIqKkEqKkMrK0QsK0MsK0QsLEUsLEYtLUcuLUcuLUguLkkvL0ovN00wL0swL0wwMEsxMU0xMU4yMU4yMk8zM1A0M1E0M1I0NFE0NFM1NVQ1NlQ2NVM2NlU2NlY3N1c3N1g3OFc4N1g4OFk5OVpKWmtSY3N7hJSElKWttca9ztbV3vLv///LbncEAAAAqklEQVQoz5WSsQ7CMBBD37WpGPgDpJtY+/8fAxLLfUbVM0OiNgKG4CGKL45jRbYbiSUIkBAiMZJEqI2EMjGYynVhHHoWmIfle1IEOeqeogCwAQwFq3oesIoADyfaAt4mBHivb/Av5h8nRQCslQVOHPrK/Nif/ouaSdDd+OlvXYDD2qOP1r9j98s8/p/5KlarMIoCu/SPXvmf/yb2SQJkotZD087Z2VrcBIM3KB9V4lGQbMMAAAAASUVORK5CYII=') no-repeat;
      }

      media-captions-button div[slot='off'] {
        width: 46px;
        height: 14px;
        background: 0 0 url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC8AAAAPCAMAAABDVWaoAAAAilBMVEUQWgAqKUIqKkEqKkMrK0QsK0MsK0QsLEUsLEYtLUcuLUcuLUguLkkvL0ovN00wL0swL0wwMEsxMU0xMU4yMU4yMk8zM1A0M1E0M1I0NFE0NFM1NVQ1NlQ2NVM2NlU2NlY3N1c3N1g3OFc4N1g4OFk5OVpKWmtSY3N7hJSElKWttca9ztbV3vLv///LbncEAAAAqklEQVQoz5WSsQ7CMBBD37WpGPgDpJtY+/8fAxLLfUbVM0OiNgKG4CGKL45jRbYbiSUIkBAiMZJEqI2EMjGYynVhHHoWmIfle1IEOeqeogCwAQwFq3oesIoADyfaAt4mBHivb/Av5h8nRQCslQVOHPrK/Nif/ouaSdDd+OlvXYDD2qOP1r9j98s8/p/5KlarMIoCu/SPXvmf/yb2SQJkotZD087Z2VrcBIM3KB9V4lGQbMMAAAAASUVORK5CYII=') no-repeat;
      }

      .container {
        width: 275px;
        margin: 0 auto;
        display: flex;
        flex-flow: column-reverse wrap;
      }

      .window {
        width: 275px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .window .top,
      .window .bottom {
        width: 100%;
        height: 20px;
        flex: none;
        display: flex;
        flex: none;
      }

      .window .top :nth-child(1) {
        width: 25px;
        height: 20px;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAUCAYAAAB4d5a9AAAB4ElEQVRIS61Vu04DMRDc3WuQqEBIVKlAQkKioEZU1PkVpHzhXZX8RUCiTpUjojs04/XrcjyUxFF09p3t8c7OjnU2exikaiqqmt6wryY6iLCrxg5+aGp4Wh77WszjDMwFyHw+r2GwEb9jmm+GycXmEYhgFjaM8/fWRZCuXYaj8kweTbExI4gbqYpxnIFThFxj+UBlJG27DFQ4DE9anb4Y+yYJhNSoqMWD/ATSrSIxKZJtv67TdeAo5SREoqJD4Ljv1/LydCO3s7MDt87LEsg4J/3nmywWr0cDkP6U+G4l0LKnXQByeXF+YhCoC1lxmQIEdJ2iTdAlzEu/e5f7u2t5frw6GqcG8QrFA3Ww+/o4GqDOCeny5iqD7vkP9ZzrZqJOyDTs5bdipLpEZNtv9guSi8MBcuXnwvMP2SmSE4y8awwyrnzaSGmMlc2MDTLazR8gMM1sM7Rb5im4cuHCUZFuQdlQs9ftJT7SBZCOVuNUaSNmOGEjhnfsF5R5Tho1GSpjLax+TBdB2pWXTsPUmzXBYV0M6JvfN3R8CZTGdxRM6cLTIMH+UTe8nCJl1jh1iDJSmNVVglBt1X1SqCtE4rIeSdpIHaIK9FF4BmKjOAA88Nv/InHgcJXmeyJTN3X91ur6BrqJo0MRJOhhAAAAAElFTkSuQmCC');
      }

      .window .top :nth-child(2) {
        height: 20px;
        width: 100%;
        flex-grow: 1;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAAUCAIAAAAhuU7jAAAABGdBTUEAALGPC/xhBQAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAABE6ADAAQAAAABAAAAFAAAAABe1RhtAAAAzklEQVR4Ae3aMQrCQBAFUFemEE8QBQlEEYwIprIW6/TewJOm9hLWOYN6hNn6bf1/85iFZZnSn+4LhwCBpECM45isiBMgsIhpemMgQCArsMwW5AkQ+AmUtu1AECCQFYjX85ztyBMgEOvNgwIBAlmBMlwv2Y48AQIx9A0FAgSyAnHYrbIdeQIESrc/UiBAICsQ2+aW7cgTIBDz/KFAgEBWwA5BVkyewF/Axqc5IFAjYOOzRk2HgNeaGSBQI+Dm1KjpEHBzzACBGgG/0jVqOgS+t24QncAVfQgAAAAASUVORK5CYII=');
        background-repeat: no-repeat;
      }

      .window .top :nth-child(3) {
        width: 25px;
        height: 20px;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAUCAMAAABPqWaPAAABYlBMVEULFRIMDAweHS4eHi8fHyIfHzAfHzIgHzEgHzIhIDIhITMhITQiITQiIjUiIyYjIjYkIzckIzgkJDklJDomJTkmJTsmJTwmJjsnJj0oJj0oJz4oKD8oKEApKEApKUApKkEqKUAqKUEqKkEqKkIrKUIrKkMrK0QsK0QsLEMsLEUsLEYtLUYuLUcuLUguLkcvJwgvLkkvL0ovMSUwL0kwL0owMEsxL0wxMC0xMEwxMU4yMU0yMU4zMk8zMlA0MlA0M1E1M1I1NFM2NFM2NVQ2Nhg3KxA3NlU3NlY4NVU4NlU4N1c5N1g5OFo6OFk6OVo7OVw7Ols7Olw8OVs8Olw8O11GQh9JRjlORDBQPx5dVztiWkVqanprXUFra3xsa3xsbH5tbX9tboBubX9vboFvb4JwTyxwb4Nxb4RxcIVxcYZycYZzcodzcoh0c4l0c4p1dIt1dIx2dY13dY6Gd02QkJCZc0LWhhB9AAABJUlEQVQYGT3BvWqUYRRG0X2++bRSGxsVhBls0oidP3W8gYCFXoW3JV6DVgmxslBbIQELJRAQA0Kc9zzbmcBkrVrZrTEaYuylEXs+EK/EEKNo4HA+SVf0n2mTMTqJcc00TTeBoGwUBZMINXPteTL2fn2E/XvHg/ktOz/fP4Ve7ZerU2Cqaw/YePdndXd1+qEWzIfsrKGbXNy+OCPN/IhrX1nI7+XFw3OqnO+z8wOa17dOz86XL79L3WHn7zMz9r59gSePP62pgxrG0bG1L23TraRWI24kRGNilv3iqJiaAgQRtEAomF+JIYRotPGIrfkki3UcncTkcqQHsjEtGEBRVeRymIBsTBYb3lCaqTqJbE0lG5WqVHrEyJX586A12omj45tj2foP9wDyBsXxPvcAAAAASUVORK5CYII=');
      }

      .window .bottom :nth-child(1) {
        width: 125px;
        height: 14px;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH0AAAAOCAMAAAA16ON4AAABfVBMVEUdHS0dHS4dHi4eHS4eHi8fHzAfHzIgHzEgHzIhIDIhITMhITQiITQiIjUjIjYkIzckIzgkJDckJDklJDomJTsmJTwmJjsnJj0oJj0oJz4oKD8oKEApKEApKUApKkEqKUAqKUEqKkEqKkIrKUIrKkMrK0QrLEQsK0MsK0QsLEUsLEYtLUYtLUgtLkctLkguLUcuLUguLkcvLkkvL0ovMEowL0kwL0owMEsxL0wxMEwxMU4yMU0yMU4zMk8zMlA0MlA0M1E0NFE1M1I1NFM1NFQ2NFM2NFQ2NVQ3NlU3NlY4NVU4NlU4N1c5N1g5OFk5OFo6N1k6OFk6OVo7OVw7Ols7Olw8OVs8OVw8Olw8O109O149O2A9PF89PGA+O18+O2A+PF8+PGBqanpra3xsa3xsbH1sbH5tbX9ubX9ubYBuboBvboFvb4Jwb4Nxb4RxcIVxcYZycYZzcYhzcodzcoh0c4l0c4p1dIt1dIx2dY13dY53do54dY94do94d5Ap3ahhAAACBUlEQVQYGQXBAQEYNRAEwNlLig3E4KTCcFK81AZ8bpmJn7/89vOX3z+BgBAEgQyBNARCIEHS2YEICIEAIR0BUsEF8OcvxhhwKxiXKQNxZDCBMGJ0mL3OmhpJwxHBfacmzA4u333+gAGAMQk6PqlkL7tYrnOSWca2CaCb1g5vqESDReG8+koHcOdcHwYAI6SVPWcL+RgMvmA6kEQLdOrMDHYAOHaFxxl3Hxafz6Y9ywAQEZWKTEgVwQB9igVJqkbtpkA84Jl56tjNiaM78F1mtsMAaLSrxWjKTgIB4DQs1Wg13U5p0W3nALrS7TPd/x4MYHZzggGIBmlEvUrYizwLfWvBCAVNNB3zhMYDTo5xfpzPMQ4Bxk7+/f77GEDfiYyXYh3RrO+z3xgcqmWsgkjaRuweNSbn0VIv+rmM82jB4vtxzuUCf5OKQUBgEAiSgATSIBiCwGww0hAkHRyEA0BgAFSwAsDA7iaQAECRYUYCMDvMUBJoAp51AARw4c+/AASIRgTSmEYCIkAIIQ1iEAQEIg0CqVMBBBfrn67rHZEBmWCa+913YcLhwAghaSJx1umI2RwBZ08a15c5zyGBS3NoDGtekTFMmXNm26i6TsyMOk+2BkAlgjUZTM+8tiV7FJ9rzXlPAZv0CQGAMDUNBIaOkCbSEAIiMAEERo1UCCSB67vOOwBR8T8KSRhI0bzb7AAAAABJRU5ErkJggg==');
      }

      .window .bottom :nth-child(2) {
        height: 14px;
        width: 100%;
        flex-grow: 1;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAAOCAIAAACD9G8eAAAABGdBTUEAALGPC/xhBQAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAABE6ADAAQAAAABAAAADgAAAAB0hZdOAAAAjklEQVRoBe3asQ2AMAwEwICyXuaBMVgKanaghhmAEezWl9rfnGw5ijKty9YcAgSCAv3Yz2BEOQECbWZAgEBCwOQk0EQI2Dl6gEBKwM5JsQmVFzA55VsAQErA5KTYhMoL9Pu5yiMAIBAWsHPCZAIEPoE+xgBBgEBUwB+CqJh6Ar+A25o+IJAR8EKQUZMh8AINfgy+mvVOQwAAAABJRU5ErkJggg==');
        background-repeat: no-repeat;
      }

      .window .bottom :nth-child(3) {
        width: 125px;
        height: 14px;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH0AAAAOCAMAAAA16ON4AAABfVBMVEUdHS0dHS4dHi4eHS4eHi8fHzAfHzIgHzEgHzIhIDIhITMhITQiITQiIjUjIjYkIzckIzgkJDklJDomJTkmJTsmJTwmJjsnJj0oJj0oJz4oKD8oKEApKEApKUApKkEqKUAqKUEqKkEqKkIrKUIrKkMrK0QrLEQsK0MsK0QsLEMsLEUsLEYtLUYuLUcuLUguLkcvLkkvL0ovMEowL0owMEsxL0wxMEwyMU0yMU4zMk8zMlA0Mk80MlA0M1E0NFE1M1I1NFM1NFQ2NFM2NFQ2NVQ3NlU3NlY4NVU4NlU4N1c5N1g5OFk5OFo6N1k6OFk6OVo7OVw7Ols7Olw8OVs8OVw8Olw8O109O149O2A9PF89PGA+O18+O2A+PF8+PGBAP1BAQFFAQFJfX3Fqanpra3xrbHxsa3xsbH1sbH5tbX9ubYBuboBvboFvb4Jwb4Nxb4RxcIVxcYZycYZzcYhzcodzcoh0c4l0c4p1dIt1dIx2dY13dY54dY94do94d5CUuEDKAAACKUlEQVQYGQXBwZFdRRAEwKyev3ZwwQ8gFisgdMIPzFlhhLhih2THvukiM3+jqRRolgIKpUAV2KZoU6WgaQGrKQoK3VQBvvH7Nz9e39nZ7ezsPJoFrni8PvOgNNUV91y7s21xqaaqWM2dy5qVLS12Ps3q1sL7v2Awd/u6Y56XmHB7N4960mOKVDO1uSwlSgsKjNQeZuhKStg9lkwM3i8wcPblwIOGfbzdFy6bfQFbaXtqZg+ROxEqBJ0ai91AUTvjhZox3u8HMKg8l31AlrfxibfXMHPQclzJubnWbTasVChFsFPQQXTgU6GM9/vxBRikk6zxAuHOcfAElAjS7dUTkxjOGBBgl1nAYjMLbxYhftt/vlxgIIfBA8rJTXa9WstC3UwS4s6dAl2ECjS7xI6Kxk6wDcT+0q9/7gcwwNnxvEAHV9t5PkPbCeFYHfSsG6gUGEV0UGMiomkhCeLXfvzZr1+A/ExTAFw8xwVdKIU1XdhZilIKFKWxpdGdsqBA2Ub565sfgzQAwHMu0AIKTAErSAMAKNJt0AoMAHsVLeD1B1QKaNEoqIJCUWiVpkpTTaEFbKooFLUACsDrO2zhARaXDg+3zNWUS+fiZnVn6ZaiTVk2FyzZplqWO4srzTaes2NgZ7AvUNyj1kOHc0mDmTjIIo2aCTQpRrOCDSvbbcApbaapcd2s13/QFMDlOXmgNtqURq1Ys3aWRosWUAW1qaZZDQuF7qkt+Gke/wNCVMxEPwTsWgAAAABJRU5ErkJggg==');
      }

      .window .center {
        width: 100%;
        height: 108px;
        display: flex;
      }

      .window .center .center-left {
        width: 11px;
        height: 100%;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAADICAIAAABTbpcSAAAABGdBTUEAALGPC/xhBQAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAADKADAAQAAAABAAAAyAAAAAAsUZZ8AAAAd0lEQVRYCe3WIQqAMBxG8aFpQZbENPAC3mjR0xtlB9A/gtlg/Nk2lh7vezjWurW29z7O85rzVMryHp+b8zyG9OHzKEEAQYIAgjuXWgABCwwh/py0AAIWGIIWBAEtgIAFhhAEtAACFhhCENACCFhgCEFACyD41YIL8IYMJjuV7wcAAAAASUVORK5CYII=');
        background-repeat: no-repeat;
        background-position: 0 0;
      }

      .window .center .center-middle {
        width: 100%;
        height: 100%;
        flex-grow: 1;
        overflow: hidden;
      }

      .window .center .center-middle media-controller {
        display: block;
        width: 100%;
        height: 100%;
        background: black;
      }

      .window .center .center-right {
        width: 8px;
        height: 100%;
        flex: none;
        background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAADICAIAAABahTdoAAAABGdBTUEAALGPC/xhBQAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAACKADAAQAAAABAAAAyAAAAABfWbGzAAAAdklEQVRYCe3SsQmAMAAFUTGNFpbpXUoLR8gIzq29gvxrJBtcCPyDdI+U1s77KrWu79324+tpXsahc3z4wUgiCQJ+BigSkkSClQSKhCSRYCWBIiFJJFhJoEhIEglWEigSkkSClQSKhCSRYCWBIiFJJFhJoEh0SR7wHQi5M8fjfgAAAABJRU5ErkJggg==');
      }
    </style>

    <div class="container">
      <div class="window">
        <div class="top">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div class="center">
          <div class="center-left"></div>
          <div class="center-middle">
            <div style="width: 100%; height: 100%; background: green">
              <media-controller id="controller">
                <slot name="media" slot="media"></slot>
                <slot name="poster" slot="poster"></slot>
              </media-controller>
            </div>
          </div>
          <div class="center-right"></div>
        </div>
        <div class="bottom">
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
      <div class="wrapper">
        <div class="controls">
          <media-seek-backward-button mediacontroller="controller">
            <div slot="icon"></div>
          </media-seek-backward-button>
          <media-play-button class="play" mediacontroller="controller">
            <div slot="play"></div>
            <div slot="pause"></div>
          </media-play-button>
          <media-play-button class="pause" mediacontroller="controller">
            <div slot="play"></div>
            <div slot="pause"></div>
          </media-play-button>
          <media-play-button class="stop" mediacontroller="controller">
            <div slot="play"></div>
            <div slot="pause"></div>
          </media-play-button>
          <media-seek-forward-button mediacontroller="controller">
            <div slot="icon"></div>
          </media-seek-forward-button>
          <media-fullscreen-button mediacontroller="controller">
            <div slot="enter"></div>
          </media-fullscreen-button>
        </div>
        <media-time-display mediacontroller="controller"></media-time-display>
        <media-time-range mediacontroller="controller">
          <div slot="preview"></div>
        </media-time-range>
        <media-volume-range mediacontroller="controller"></media-volume-range>
        <img class="header" src="data:image/png;base64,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" />
        <img class="display" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAArCAMAAABy6TkhAAAAElBMVEUYGCkAAAgAAAAzPEkQECFgYGpXZ2SXAAAAUklEQVR42p2PgQrAIBBCXdb//3Iuxw4aEsyC4uG9CLgcoDm6eJmQJjq4CLUDgco/PMrXHDwkH8LX3AJxOXgO/+pF7BFx0PdOIoqn1ni9Xp5xZwKw3QJzzz7CJgAAAABJRU5ErkJggg==" />
        <div class="eq"></div>
        <div class="pl"></div>
        <div class="loop"></div>
        <media-captions-button mediacontroller="controller">
          <div slot="on"></div>
          <div slot="off"></div>
        </media-captions-button>
        <div class="balance"></div>
        <div class="monoster">
          <div></div>
          <div></div>
        </div>
        <marquee scrolldelay="200">Media Chrome, it really whips the llama's ass!</marquee>
        <div class="kbps">192</div>
        <div class="khz">44</div>
        <media-play-button mediacontroller="controller" class="play-pause-indicator">
          <div slot="play"></div>
          <div slot="pause"></div>
        </media-play-button>
        <media-play-button mediacontroller="controller" class="vu-meter">
          <div slot="play"></div>
          <div slot="pause"></div>
        </media-play-button>
      </div>
    </div>

  `);var rd=class extends si{static template=od};l.customElements&&!l.customElements.get("media-theme-winamp")&&l.customElements.define("media-theme-winamp",rd);var js="https://pub-253937541e654a4584ad79958b1ed95e.r2.dev";var nh=[{id:"owe-me-nothing",order:1,title:"Owe Me Nothing",audioFile:"Owe Me Nothing.mp3",embedUrl:"https://untitled.stream/library/project/second-life-01",leadIn:{type:"breathing-ring",durationMs:8800}},{id:"let-there-be-ghosts",order:2,title:"Let There Be Ghosts (ft. Killian Black)",audioFile:"Let There Be Ghosts (feat. Killian Black).mp3",embedUrl:"https://untitled.stream/library/project/second-life-02",leadIn:{type:"align-dots",durationMs:9200,driftSpeed:"normal"}},{id:"forest-lullaby",order:3,title:"Forest Lullaby",audioFile:"Forest Lullaby.mp3",embedUrl:"https://untitled.stream/library/project/second-life-03",leadIn:{type:"breathing-ring",durationMs:8600}},{id:"same-body-different-spirit",order:4,title:"Same Body, Different Spirit",audioFile:"Same Body, Different Spirit.mp3",embedUrl:"https://untitled.stream/library/project/second-life-04",leadIn:{type:"align-dots",durationMs:9800,driftSpeed:"slow"}},{id:"healing",order:5,title:"Healing",audioFile:"Healing.mp3",embedUrl:"https://untitled.stream/library/project/second-life-05",leadIn:{type:"breathing-ring",durationMs:11200}},{id:"ethics-of-sampling",order:6,title:"Ethics of Sampling",audioFile:"Ethics of Sampling.mp3",embedUrl:"https://untitled.stream/library/project/second-life-06",leadIn:{type:"align-dots",durationMs:8900,driftSpeed:"fast"}}];function lh(t){return`${js.endsWith("/")?js.slice(0,-1):js}/${encodeURIComponent(t.audioFile)}`}var Qt=2*Math.PI,N=["#121d19","#1f3028","#2b4135","#3c5443","#536c54","#70876a","#95a383","#bec2a2"];function J(t){let e=Math.sin(t*127.1+311.7)*43758.5453;return e-Math.floor(e)}function W(t,e,i,a=1,o=1){t.fillRect(Math.round(e),Math.round(i),a,o)}function hi(t,e,i,a,o,r=!1){for(let s=-o;s<=o;s++){let d=Math.round(a*Math.sqrt(1-(s/o)**2));r&&Math.abs(s)<o?(W(t,e-d,i+s,2),W(t,e+d-1,i+s,2)):W(t,e-d,i+s,d*2+1)}}var Wp=(t,e,i,a)=>{t.fillStyle=N[1],t.fillRect(0,0,e,i),t.fillStyle=N[2];for(let o=0;o<e;o++)W(t,J(o)*e+2*Math.sin(Qt*(a+J(o+75))),J(o+42)*i,2+Math.floor(J(o+9)*7));for(let o=0;o<12;o++){let r=(a*3+J(o+2))%1,s=Math.round(2+r*13);t.fillStyle=r>.65?N[2]:N[3],hi(t,J(o+60)*e,J(o+76)*i,s,Math.max(1,Math.round(s/3)),!0)}for(let o=0;o<27;o++){let r=o%4,s=[.09,.82,.96,.28][r]*e+(J(o+17)-.5)*e*.22,d=[.28,.74,.18,.93][r]*i+(J(o+94)-.5)*i*.2+Math.sin(Qt*a+o),A=4+Math.round(J(o+56)*7),c=Math.round(A*.45);t.fillStyle=N[0],hi(t,s+1,d+2,A,c),t.fillStyle=N[o%3+3],hi(t,s,d,A,c),t.fillStyle=N[1];for(let p=1;p<=A;p++)W(t,s+p,d+Math.floor(p/5),1,1+Math.floor(p/5));o%9===0&&(t.fillStyle=N[6],W(t,s-3,d-3,4,2),W(t,s-2,d-4,2,4))}},Vp=(t,e,i,a)=>{t.fillStyle=N[2],t.fillRect(0,0,e,i),t.fillStyle=N[3],hi(t,e*.73,i*.25,12,12);for(let o=0;o<e*.62;o++){let r=J(o)*e,s=Math.round(i*(.16+.58*J(o+7)+.18*Math.cos(r/e*Qt))),d=3*Math.sin(Qt*a+r/32)+5*Math.sin(o);t.fillStyle=N[o%3===0?1:3+o%2];for(let A=0;A<s;A++){let c=A/s,p=r+d*c*c;W(t,p,i-A),o%4===0&&c>.75&&c<.95&&W(t,p-1,i-A,3),c>.18&&c<.58&&W(t,p+(c-.18)*17*(o%2?1:-1),i-A)}}t.fillStyle=N[6];for(let o=0;o<18;o++)W(t,(J(o+90)+a)%1*(e+6)-3,i*J(o+42)+3*Math.sin(Qt*a+o),2)};function sd(t,e,i,a,o){for(let r=0;r<e;r++){let s=Math.round(i*a+Math.sin(r/e*8+o)*i*.05+Math.sin(r/e*19+o)*i*.014);t.fillRect(r,s,1,i-s)}}var Jp=(t,e,i,a)=>{t.fillStyle=N[3],t.fillRect(0,0,e,i),t.fillStyle=N[4],hi(t,e*.17,i*.29,13,13),t.fillStyle=N[2],sd(t,e,i,.73,3),t.fillStyle=N[1],sd(t,e,i,.84,5),t.fillStyle=N[0],sd(t,e,i,.95,7);for(let o=0;o<24;o++){let r=Qt*a,s=o*.22,d=e*(.5+.43*Math.sin(r-s))+8*(J(o)-.5),A=i*(.32+.16*Math.sin(2*r-s)+.12*(J(o+3)-.5)),c=Math.round(2*Math.sin(8*r+o));t.fillStyle=N[0],W(t,d,A,2),W(t,d-2,A+Math.sign(c),2),W(t,d+2,A+Math.sign(c),2),W(t,d-3,A+c),W(t,d+4,A+c)}},qp=(t,e,i,a)=>{t.fillStyle=N[4],t.fillRect(0,0,e,i);for(let o=0;o<3;o++){t.fillStyle=N[3-o];let r=5+o*4;for(let s=-1;s<e/r+1;s++){let d=s*r,A=Math.round(i*(.32+o*.27)+Math.sin(d/e*9+o*2)*i*.09),c=Math.round((.06+.13*J(s+o*91))*i);for(let p=0;p<c;p++){let f=Math.floor((p+1)/c*r*.95)-(p%5===0?1:0);W(t,d-Math.max(0,f),A-c+p,Math.max(1,2*f+1))}W(t,d-r/2,A-1,r+1,i-A+1)}if(o<2){t.fillStyle=N[4-o];for(let s=0;s<100;s++){let d=(J(s+33*o)+a)%1*(e+26)-26;W(t,d,i*(.31+o*.25+.09*J(s+12))+2*Math.sin(Qt*a+s),9+s%17)}}}},zp=(t,e,i,a)=>{t.fillStyle=N[0],t.fillRect(0,0,e,i),t.fillStyle=N[2];for(let s=0;s<70;s++)W(t,J(s)*e,J(s+9)*i);let o=e*.77,r=i*.23;t.fillStyle=N[5],hi(t,o,r,9,9),t.fillStyle=N[0],hi(t,o-4,r-2,8,8);for(let s=0;s<32;s++){let d=J(s+13)*e,A=i*(.04+.18*J(s));t.fillStyle=N[1+s%2];for(let c=0;c<A;c++){let p=d+c*.22;if(W(t,p,i-c),c%4===1)for(let f=1;f<(1-c/A)*7+1;f++)W(t,p+f,i-c-f),W(t,p-f,i-c-f)}}for(let s=0;s<10;s++){let d=Qt*a,A=J(s+2)*e+14*Math.sin(d+s)+5*Math.sin(3*d-s),c=(.14+J(s+41)*.65)*i+9*Math.cos(2*d+s),p=Math.sin(d*12+s)>0?2:1;t.fillStyle=N[s%2+4],W(t,A-p,c-1,p,2),W(t,A+1,c-1,p,2),t.fillStyle=N[6],W(t,A,c,1,2)}},dh={pond:Wp,reeds:Vp,swallows:Jp,pines:qp,moths:zp};var Ah="data:font/woff2;base64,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";var ch="data:font/woff2;base64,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";var hh='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22">%0A  <defs id="defs3051">%0A    <style type="text/css" id="current-color-scheme">%0A      .ColorScheme-Text {%0A        color:%23232629;%0A      }%0A      </style>%0A  </defs>%0A    <path%0A       style="fill:currentColor"%0A       d="M 3 3 L 3 4 L 3 19 L 4 19 L 19 19 L 19 18 L 19 5 L 12 5 L 10 3 L 10 3 L 10 3 L 4 3 L 3 3 z M 4 4 L 7 4 L 9.6 4 L 10.6 5 L 6.6 9 L 6.6 9 L 4 9 L 4 4 z M 9 8 L 18 8 L 18 18 L 4 18 L 4 10 L 5.6 10 L 7 10 L 7 10 L 7 10 L 9 8 z "%0A       class="ColorScheme-Text" />%0A</svg>%0A';var uh='data:image/svg+xml,<?xml version="1.0" encoding="UTF-8" standalone="no"?>%0A%0A<!-- Created with Inkscape (http://www.inkscape.org/) -->%0A<svg width="22" version="1.1" xmlns="http://www.w3.org/2000/svg" height="22" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape">%0A <defs id="defs3871"/>%0A <metadata id="metadata3874"/>%0A <g inkscape:label="Capa 1" inkscape:groupmode="layer" id="layer1" transform="matrix(1 0 0 1 -326 -534.3622)">%0A  <rect width="8" x="329" y="537.36218" height="1.00002" style="fill:%236c7a89" id="rect4279"/>%0A  <rect width="16" x="329" y="541.36218" height="1" style="fill:%236c7a89" id="rect4281"/>%0A  <rect width="16" x="329" y="548.36218" height="1" style="fill:%236c7a89" id="rect4283"/>%0A  <rect width="8" x="329" y="545.36218" height="1" style="fill:%236c7a89" id="rect4285"/>%0A  <rect width="12" x="329" y="552.36218" height="0.999983" style="fill:%236c7a89" id="rect4287"/>%0A </g>%0A</svg>%0A';var mh='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22">%0A    <style type="text/css" id="current-color-scheme">%0A        .ColorScheme-Text {%0A            color:%23232629;%0A        }%0A    </style>%0A    <path d="m3 3v16l16-8z" class="ColorScheme-Text" fill="currentColor"/>%0A</svg>%0A';var S=t=>document.getElementById(t),oe=S("audio"),Xs=S("player"),gh={name:"Second Life",artist:"FRNGE",tracks:[...nh].sort((t,e)=>t.order-e.order).map(t=>({name:t.audioFile,title:t.title,url:lh(t)}))},Uo=null,ge=gh,ne=null,rt=-1,$s=0,Lo="ready";for(let[t,e]of[["Chamber Pixel",Ah],["Chamber Plex",ch]]){let i=new FontFace(t,"url("+e+")");document.fonts.add(i),i.load().catch(()=>{})}for(let[t,e]of[["--folder",hh],["--file",uh],["--player-icon",mh]])document.documentElement.style.setProperty(t,'url("'+e.replaceAll('"',"%22")+'")');function Eh(){let t=S("wallpaper");t.width=Math.ceil(innerWidth/4),t.height=Math.ceil(innerHeight/4),dh.reeds(t.getContext("2d"),t.width,t.height,.2)}Eh();window.addEventListener("resize",Eh);function fh(t){let e=document.createElement("li");return e.append(t),e}function pa(){S("folder-name").textContent=ge?.name??"releases",S("root").disabled=!ge,S("crumb").textContent=ge?" / "+ge.name:"";let t=[gh,Uo].filter(Boolean),e=ge?.tracks??t;S("folder-info").textContent=e.length+(ge?e.length===1?" file":" files":e.length===1?" folder":" folders"),S("entries").replaceChildren(...e.map((i,a)=>{let o=document.createElement("button");o.className="row";let r=document.createElement("span");r.className=ge?"file-icon":"folder-icon",r.setAttribute("aria-hidden","true");let s=document.createElement("span");if(s.textContent=i.name,o.append(r,s),ge&&ne===ge&&rt===a){o.setAttribute("aria-current","true");let d=document.createElement("small");d.textContent="selected",o.append(d)}return o.onclick=()=>{ge?ga(ge,a,!0):(ge=i,pa(),S("entries").querySelector("button")?.focus())},fh(o)}))}function tg(){S("queue-count").textContent="("+ne.tracks.length+")",S("queue-list").replaceChildren(...ne.tracks.map((t,e)=>{let i=document.createElement("button");return i.textContent=String(e+1).padStart(2,"0")+"\u3000"+t.title,e===rt&&i.setAttribute("aria-current","true"),i.onclick=()=>{ga(ne,e,!1),S("queue-list").querySelector("[aria-current]")?.focus()},fh(i)}))}function vh(){Xs.hidden=!1,S("restore").hidden=!0,S("player-title").focus({preventScroll:!0}),matchMedia("(max-width: 700px)").matches&&Xs.scrollIntoView({block:"start"})}function en(t){S("notice").hidden=!t,S("notice").textContent=t}async function Ih(){let t=$s;try{await oe.play()}catch(e){t===$s&&e.name==="NotAllowedError"&&en("Press play to start the track.")}}function ga(t,e,i){$s++,ne=t,rt=e;let a=t.tracks[e];S("release").textContent=[t.artist,t.name].filter(Boolean).join(" / "),S("position").textContent=e+1+" / "+t.tracks.length,S("track").textContent=S("classic-track").textContent=a.title,S("prev").disabled=e===0,S("next").disabled=e===t.tracks.length-1,en(""),Lo="loading",oe.src=a.url,xo(),pa(),tg(),i&&vh(),Ih()}function ph(t){let e=Math.floor(t);return Math.floor(e/60)+":"+String(e%60).padStart(2,"0")}function xo(){S("elapsed").textContent=ph(oe.currentTime||0),S("total").textContent=Number.isFinite(oe.duration)?"/ "+ph(oe.duration):"",S("state").textContent=Lo}function ig(){S("entries").querySelector("[aria-current], button")?.focus({preventScroll:!0})}S("root").onclick=()=>{ge=null,pa(),S("entries").querySelector("button")?.focus()};S("restore").onclick=vh;S("min").onclick=()=>{Xs.hidden=!0,S("restore").hidden=!1,S("restore").focus()};S("close").onclick=()=>{$s++,ne=null,rt=-1,oe.pause(),oe.removeAttribute("src"),oe.load(),Xs.hidden=!0,S("restore").hidden=!0,pa(),ig()};S("prev").onclick=()=>{rt>0&&ga(ne,rt-1,!1)};S("next").onclick=()=>{ne&&rt+1<ne.tracks.length&&ga(ne,rt+1,!1)};S("skin").onchange=t=>{let e=t.target.value==="classic",i=!oe.paused&&!oe.ended,a=S(e?"winamp":"deck");a.moveBefore?a.moveBefore(oe,null):a.append(oe),S("classic").hidden=!e,S("chamber").hidden=e,i&&Ih()};S("pick").onclick=()=>S("local").click();S("local").onchange=t=>{let e=[...t.target.files];if(!e.length)return;let i=Uo;Uo={name:"local files",tracks:e.map(a=>({name:a.name,title:a.name.replace(/\.[^.]+$/,""),url:URL.createObjectURL(a)}))},ge=Uo,ne&&ne===i?ga(Uo,0,!0):pa(),i?.tracks.forEach(a=>URL.revokeObjectURL(a.url)),t.target.value=""};for(let t of["loadedmetadata","durationchange","timeupdate"])oe.addEventListener(t,xo);for(let[t,e]of[["playing","playing"],["pause","paused"],["waiting","buffering"]])oe.addEventListener(t,()=>{!ne||oe.error||(Lo=e,t==="playing"&&en(""),xo())});oe.addEventListener("ended",()=>{ne&&(rt+1<ne.tracks.length?ga(ne,rt+1,!1):(Lo="finished",xo()))});oe.addEventListener("error",()=>{!ne||!oe.getAttribute("src")||(Lo="unavailable",en("This file could not play. Select the file again to retry, or open local audio."),xo())});pa();})();

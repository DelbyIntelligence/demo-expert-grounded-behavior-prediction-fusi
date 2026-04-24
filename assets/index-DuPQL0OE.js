(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const f of c.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&a(f)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function r_(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var sh={exports:{}},Uo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function sS(){if(Fv)return Uo;Fv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(a,l,c){var f=null;if(c!==void 0&&(f=""+c),l.key!==void 0&&(f=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:a,key:f,ref:l!==void 0?l:null,props:c}}return Uo.Fragment=t,Uo.jsx=i,Uo.jsxs=i,Uo}var Hv;function rS(){return Hv||(Hv=1,sh.exports=sS()),sh.exports}var C=rS(),rh={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gv;function oS(){if(Gv)return ne;Gv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.iterator;function S(z){return z===null||typeof z!="object"?null:(z=x&&z[x]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,M={};function _(z,nt,yt){this.props=z,this.context=nt,this.refs=M,this.updater=yt||E}_.prototype.isReactComponent={},_.prototype.setState=function(z,nt){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,nt,"setState")},_.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function U(){}U.prototype=_.prototype;function N(z,nt,yt){this.props=z,this.context=nt,this.refs=M,this.updater=yt||E}var w=N.prototype=new U;w.constructor=N,b(w,_.prototype),w.isPureReactComponent=!0;var J=Array.isArray;function F(){}var P={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function L(z,nt,yt){var Q=yt.ref;return{$$typeof:o,type:z,key:nt,ref:Q!==void 0?Q:null,props:yt}}function D(z,nt){return L(z.type,nt,z.props)}function V(z){return typeof z=="object"&&z!==null&&z.$$typeof===o}function ct(z){var nt={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return nt[yt]})}var rt=/\/+/g;function pt(z,nt){return typeof z=="object"&&z!==null&&z.key!=null?ct(""+z.key):nt.toString(36)}function _t(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(F,F):(z.status="pending",z.then(function(nt){z.status==="pending"&&(z.status="fulfilled",z.value=nt)},function(nt){z.status==="pending"&&(z.status="rejected",z.reason=nt)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,nt,yt,Q,ut){var bt=typeof z;(bt==="undefined"||bt==="boolean")&&(z=null);var St=!1;if(z===null)St=!0;else switch(bt){case"bigint":case"string":case"number":St=!0;break;case"object":switch(z.$$typeof){case o:case t:St=!0;break;case g:return St=z._init,B(St(z._payload),nt,yt,Q,ut)}}if(St)return ut=ut(z),St=Q===""?"."+pt(z,0):Q,J(ut)?(yt="",St!=null&&(yt=St.replace(rt,"$&/")+"/"),B(ut,nt,yt,"",function(ie){return ie})):ut!=null&&(V(ut)&&(ut=D(ut,yt+(ut.key==null||z&&z.key===ut.key?"":(""+ut.key).replace(rt,"$&/")+"/")+St)),nt.push(ut)),1;St=0;var Gt=Q===""?".":Q+":";if(J(z))for(var Ht=0;Ht<z.length;Ht++)Q=z[Ht],bt=Gt+pt(Q,Ht),St+=B(Q,nt,yt,bt,ut);else if(Ht=S(z),typeof Ht=="function")for(z=Ht.call(z),Ht=0;!(Q=z.next()).done;)Q=Q.value,bt=Gt+pt(Q,Ht++),St+=B(Q,nt,yt,bt,ut);else if(bt==="object"){if(typeof z.then=="function")return B(_t(z),nt,yt,Q,ut);throw nt=String(z),Error("Objects are not valid as a React child (found: "+(nt==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":nt)+"). If you meant to render a collection of children, use an array instead.")}return St}function k(z,nt,yt){if(z==null)return z;var Q=[],ut=0;return B(z,Q,"","",function(bt){return nt.call(yt,bt,ut++)}),Q}function X(z){if(z._status===-1){var nt=z._result;nt=nt(),nt.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=nt)}if(z._status===1)return z._result.default;throw z._result}var mt=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var nt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(nt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},Mt={map:k,forEach:function(z,nt,yt){k(z,function(){nt.apply(this,arguments)},yt)},count:function(z){var nt=0;return k(z,function(){nt++}),nt},toArray:function(z){return k(z,function(nt){return nt})||[]},only:function(z){if(!V(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return ne.Activity=v,ne.Children=Mt,ne.Component=_,ne.Fragment=i,ne.Profiler=l,ne.PureComponent=N,ne.StrictMode=a,ne.Suspense=p,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ne.__COMPILER_RUNTIME={__proto__:null,c:function(z){return P.H.useMemoCache(z)}},ne.cache=function(z){return function(){return z.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(z,nt,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Q=b({},z.props),ut=z.key;if(nt!=null)for(bt in nt.key!==void 0&&(ut=""+nt.key),nt)!W.call(nt,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&nt.ref===void 0||(Q[bt]=nt[bt]);var bt=arguments.length-2;if(bt===1)Q.children=yt;else if(1<bt){for(var St=Array(bt),Gt=0;Gt<bt;Gt++)St[Gt]=arguments[Gt+2];Q.children=St}return L(z.type,ut,Q)},ne.createContext=function(z){return z={$$typeof:f,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},ne.createElement=function(z,nt,yt){var Q,ut={},bt=null;if(nt!=null)for(Q in nt.key!==void 0&&(bt=""+nt.key),nt)W.call(nt,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ut[Q]=nt[Q]);var St=arguments.length-2;if(St===1)ut.children=yt;else if(1<St){for(var Gt=Array(St),Ht=0;Ht<St;Ht++)Gt[Ht]=arguments[Ht+2];ut.children=Gt}if(z&&z.defaultProps)for(Q in St=z.defaultProps,St)ut[Q]===void 0&&(ut[Q]=St[Q]);return L(z,bt,ut)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(z){return{$$typeof:d,render:z}},ne.isValidElement=V,ne.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:X}},ne.memo=function(z,nt){return{$$typeof:m,type:z,compare:nt===void 0?null:nt}},ne.startTransition=function(z){var nt=P.T,yt={};P.T=yt;try{var Q=z(),ut=P.S;ut!==null&&ut(yt,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(F,mt)}catch(bt){mt(bt)}finally{nt!==null&&yt.types!==null&&(nt.types=yt.types),P.T=nt}},ne.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ne.use=function(z){return P.H.use(z)},ne.useActionState=function(z,nt,yt){return P.H.useActionState(z,nt,yt)},ne.useCallback=function(z,nt){return P.H.useCallback(z,nt)},ne.useContext=function(z){return P.H.useContext(z)},ne.useDebugValue=function(){},ne.useDeferredValue=function(z,nt){return P.H.useDeferredValue(z,nt)},ne.useEffect=function(z,nt){return P.H.useEffect(z,nt)},ne.useEffectEvent=function(z){return P.H.useEffectEvent(z)},ne.useId=function(){return P.H.useId()},ne.useImperativeHandle=function(z,nt,yt){return P.H.useImperativeHandle(z,nt,yt)},ne.useInsertionEffect=function(z,nt){return P.H.useInsertionEffect(z,nt)},ne.useLayoutEffect=function(z,nt){return P.H.useLayoutEffect(z,nt)},ne.useMemo=function(z,nt){return P.H.useMemo(z,nt)},ne.useOptimistic=function(z,nt){return P.H.useOptimistic(z,nt)},ne.useReducer=function(z,nt,yt){return P.H.useReducer(z,nt,yt)},ne.useRef=function(z){return P.H.useRef(z)},ne.useState=function(z){return P.H.useState(z)},ne.useSyncExternalStore=function(z,nt,yt){return P.H.useSyncExternalStore(z,nt,yt)},ne.useTransition=function(){return P.H.useTransition()},ne.version="19.2.5",ne}var Vv;function Fd(){return Vv||(Vv=1,rh.exports=oS()),rh.exports}var be=Fd();const lS=r_(be);var oh={exports:{}},Lo={},lh={exports:{}},ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;function cS(){return kv||(kv=1,(function(o){function t(B,k){var X=B.length;B.push(k);t:for(;0<X;){var mt=X-1>>>1,Mt=B[mt];if(0<l(Mt,k))B[mt]=k,B[X]=Mt,X=mt;else break t}}function i(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var k=B[0],X=B.pop();if(X!==k){B[0]=X;t:for(var mt=0,Mt=B.length,z=Mt>>>1;mt<z;){var nt=2*(mt+1)-1,yt=B[nt],Q=nt+1,ut=B[Q];if(0>l(yt,X))Q<Mt&&0>l(ut,yt)?(B[mt]=ut,B[Q]=X,mt=Q):(B[mt]=yt,B[nt]=X,mt=nt);else if(Q<Mt&&0>l(ut,X))B[mt]=ut,B[Q]=X,mt=Q;else break t}}return k}function l(B,k){var X=B.sortIndex-k.sortIndex;return X!==0?X:B.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var f=Date,d=f.now();o.unstable_now=function(){return f.now()-d}}var p=[],m=[],g=1,v=null,x=3,S=!1,E=!1,b=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var k=i(m);k!==null;){if(k.callback===null)a(m);else if(k.startTime<=B)a(m),k.sortIndex=k.expirationTime,t(p,k);else break;k=i(m)}}function J(B){if(b=!1,w(B),!E)if(i(p)!==null)E=!0,F||(F=!0,ct());else{var k=i(m);k!==null&&_t(J,k.startTime-B)}}var F=!1,P=-1,W=5,L=-1;function D(){return M?!0:!(o.unstable_now()-L<W)}function V(){if(M=!1,F){var B=o.unstable_now();L=B;var k=!0;try{t:{E=!1,b&&(b=!1,U(P),P=-1),S=!0;var X=x;try{e:{for(w(B),v=i(p);v!==null&&!(v.expirationTime>B&&D());){var mt=v.callback;if(typeof mt=="function"){v.callback=null,x=v.priorityLevel;var Mt=mt(v.expirationTime<=B);if(B=o.unstable_now(),typeof Mt=="function"){v.callback=Mt,w(B),k=!0;break e}v===i(p)&&a(p),w(B)}else a(p);v=i(p)}if(v!==null)k=!0;else{var z=i(m);z!==null&&_t(J,z.startTime-B),k=!1}}break t}finally{v=null,x=X,S=!1}k=void 0}}finally{k?ct():F=!1}}}var ct;if(typeof N=="function")ct=function(){N(V)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,pt=rt.port2;rt.port1.onmessage=V,ct=function(){pt.postMessage(null)}}else ct=function(){_(V,0)};function _t(B,k){P=_(function(){B(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(B){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var X=x;x=k;try{return B()}finally{x=X}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(B,k){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var X=x;x=B;try{return k()}finally{x=X}},o.unstable_scheduleCallback=function(B,k,X){var mt=o.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?mt+X:mt):X=mt,B){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=X+Mt,B={id:g++,callback:k,priorityLevel:B,startTime:X,expirationTime:Mt,sortIndex:-1},X>mt?(B.sortIndex=X,t(m,B),i(p)===null&&B===i(m)&&(b?(U(P),P=-1):b=!0,_t(J,X-mt))):(B.sortIndex=Mt,t(p,B),E||S||(E=!0,F||(F=!0,ct()))),B},o.unstable_shouldYield=D,o.unstable_wrapCallback=function(B){var k=x;return function(){var X=x;x=k;try{return B.apply(this,arguments)}finally{x=X}}}})(ch)),ch}var Xv;function uS(){return Xv||(Xv=1,lh.exports=cS()),lh.exports}var uh={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function fS(){if(jv)return Cn;jv=1;var o=Fd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var a={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:v==null?null:""+v,children:p,containerInfo:m,implementation:g}}var f=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Cn.createPortal=function(p,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,g)},Cn.flushSync=function(p){var m=f.T,g=a.p;try{if(f.T=null,a.p=2,p)return p()}finally{f.T=m,a.p=g,a.d.f()}},Cn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,a.d.C(p,m))},Cn.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},Cn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var g=m.as,v=d(g,m.crossOrigin),x=typeof m.integrity=="string"?m.integrity:void 0,S=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?a.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:S}):g==="script"&&a.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:S,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=d(m.as,m.crossOrigin);a.d.M(p,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&a.d.M(p)},Cn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,v=d(g,m.crossOrigin);a.d.L(p,g,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(p,m){if(typeof p=="string")if(m){var g=d(m.as,m.crossOrigin);a.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else a.d.m(p)},Cn.requestFormReset=function(p){a.d.r(p)},Cn.unstable_batchedUpdates=function(p,m){return p(m)},Cn.useFormState=function(p,m,g){return f.H.useFormState(p,m,g)},Cn.useFormStatus=function(){return f.H.useHostTransitionStatus()},Cn.version="19.2.5",Cn}var Wv;function hS(){if(Wv)return uh.exports;Wv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),uh.exports=fS(),uh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function dS(){if(qv)return Lo;qv=1;var o=uS(),t=Fd(),i=hS();function a(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)n+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,s=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(s=n.return),e=n.return;while(e)}return n.tag===3?s:null}function f(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(a(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(a(188));return n!==e?null:e}for(var s=e,r=n;;){var u=s.return;if(u===null)break;var h=u.alternate;if(h===null){if(r=u.return,r!==null){s=r;continue}break}if(u.child===h.child){for(h=u.child;h;){if(h===s)return p(u),e;if(h===r)return p(u),n;h=h.sibling}throw Error(a(188))}if(s.return!==r.return)s=u,r=h;else{for(var y=!1,T=u.child;T;){if(T===s){y=!0,s=u,r=h;break}if(T===r){y=!0,r=u,s=h;break}T=T.sibling}if(!y){for(T=h.child;T;){if(T===s){y=!0,s=h,r=u;break}if(T===r){y=!0,r=h,s=u;break}T=T.sibling}if(!y)throw Error(a(189))}}if(s.alternate!==r)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}var v=Object.assign,x=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),N=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),L=Symbol.for("react.activity"),D=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function ct(e){return e===null||typeof e!="object"?null:(e=V&&e[V]||e["@@iterator"],typeof e=="function"?e:null)}var rt=Symbol.for("react.client.reference");function pt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===rt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case b:return"Fragment";case _:return"Profiler";case M:return"StrictMode";case J:return"Suspense";case F:return"SuspenseList";case L:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case N:return e.displayName||"Context";case U:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case P:return n=e.displayName||null,n!==null?n:pt(e.type)||"Memo";case W:n=e._payload,e=e._init;try{return pt(e(n))}catch{}}return null}var _t=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},mt=[],Mt=-1;function z(e){return{current:e}}function nt(e){0>Mt||(e.current=mt[Mt],mt[Mt]=null,Mt--)}function yt(e,n){Mt++,mt[Mt]=e.current,e.current=n}var Q=z(null),ut=z(null),bt=z(null),St=z(null);function Gt(e,n){switch(yt(bt,n),yt(ut,e),yt(Q,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?lv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=lv(n),e=cv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(Q),yt(Q,e)}function Ht(){nt(Q),nt(ut),nt(bt)}function ie(e){e.memoizedState!==null&&yt(St,e);var n=Q.current,s=cv(n,e.type);n!==s&&(yt(ut,e),yt(Q,s))}function Le(e){ut.current===e&&(nt(Q),nt(ut)),St.current===e&&(nt(St),Co._currentValue=X)}var fe,We;function Z(e){if(fe===void 0)try{throw Error()}catch(s){var n=s.stack.trim().match(/\n( *(at )?)/);fe=n&&n[1]||"",We=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+fe+e+We}var Tn=!1;function ue(e,n){if(!e||Tn)return"";Tn=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(ot){var et=ot}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(ot){et=ot}e.call(vt.prototype)}}else{try{throw Error()}catch(ot){et=ot}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(ot){if(ot&&et&&typeof ot.stack=="string")return[ot.stack,et.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=r.DetermineComponentFrameRoot(),y=h[0],T=h[1];if(y&&T){var I=y.split(`
`),tt=T.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<tt.length&&!tt[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===tt.length)for(r=I.length-1,u=tt.length-1;1<=r&&0<=u&&I[r]!==tt[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==tt[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==tt[u]){var ft=`
`+I[r].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=r&&0<=u);break}}}finally{Tn=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?Z(s):""}function me(e,n){switch(e.tag){case 26:case 27:case 5:return Z(e.type);case 16:return Z("Lazy");case 13:return e.child!==n&&n!==null?Z("Suspense Fallback"):Z("Suspense");case 19:return Z("SuspenseList");case 0:case 15:return ue(e.type,!1);case 11:return ue(e.type.render,!1);case 1:return ue(e.type,!0);case 31:return Z("Activity");default:return""}}function Kt(e){try{var n="",s=null;do n+=me(e,s),s=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var we=Object.prototype.hasOwnProperty,Yt=o.unstable_scheduleCallback,O=o.unstable_cancelCallback,A=o.unstable_shouldYield,it=o.unstable_requestPaint,ht=o.unstable_now,Et=o.unstable_getCurrentPriorityLevel,gt=o.unstable_ImmediatePriority,jt=o.unstable_UserBlockingPriority,Nt=o.unstable_NormalPriority,Pt=o.unstable_LowPriority,ge=o.unstable_IdlePriority,At=o.log,Bt=o.unstable_setDisableYieldValue,Zt=null,Wt=null;function Ot(e){if(typeof At=="function"&&Bt(e),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(Zt,e)}catch{}}var $t=Math.clz32?Math.clz32:j,se=Math.log,Oe=Math.LN2;function j(e){return e>>>=0,e===0?32:31-(se(e)/Oe|0)|0}var Rt=256,lt=262144,xt=4194304;function Ct(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ut(e,n,s){var r=e.pendingLanes;if(r===0)return 0;var u=0,h=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var T=r&134217727;return T!==0?(r=T&~h,r!==0?u=Ct(r):(y&=T,y!==0?u=Ct(y):s||(s=T&~e,s!==0&&(u=Ct(s))))):(T=r&~h,T!==0?u=Ct(T):y!==0?u=Ct(y):s||(s=r&~e,s!==0&&(u=Ct(s)))),u===0?0:n!==0&&n!==u&&(n&h)===0&&(h=u&-u,s=n&-n,h>=s||h===32&&(s&4194048)!==0)?n:u}function te(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function qe(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function on(){var e=xt;return xt<<=1,(xt&62914560)===0&&(xt=4194304),e}function Me(e){for(var n=[],s=0;31>s;s++)n.push(e);return n}function vn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pi(e,n,s,r,u,h){var y=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var T=e.entanglements,I=e.expirationTimes,tt=e.hiddenUpdates;for(s=y&~s;0<s;){var ft=31-$t(s),vt=1<<ft;T[ft]=0,I[ft]=-1;var et=tt[ft];if(et!==null)for(tt[ft]=null,ft=0;ft<et.length;ft++){var ot=et[ft];ot!==null&&(ot.lane&=-536870913)}s&=~vt}r!==0&&Hr(e,r,0),h!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=h&~(y&~n))}function Hr(e,n,s){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-$t(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|s&261930}function Gr(e,n){var s=e.entangledLanes|=n;for(e=e.entanglements;s;){var r=31-$t(s),u=1<<r;u&n|e[r]&n&&(e[r]|=n),s&=~u}}function Ai(e,n){var s=n&-n;return s=(s&42)!==0?1:Qa(s),(s&(e.suspendedLanes|n))!==0?0:s}function Qa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ds(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vr(){var e=k.p;return e!==0?e:(e=window.event,e===void 0?32:Uv(e.type))}function Ja(e,n){var s=k.p;try{return k.p=e,n()}finally{k.p=s}}var mi=Math.random().toString(36).slice(2),Ke="__reactFiber$"+mi,_n="__reactProps$"+mi,Pi="__reactContainer$"+mi,kr="__reactEvents$"+mi,Jc="__reactListeners$"+mi,$c="__reactHandles$"+mi,R="__reactResources$"+mi,q="__reactMarker$"+mi;function st(e){delete e[Ke],delete e[_n],delete e[kr],delete e[Jc],delete e[$c]}function at(e){var n=e[Ke];if(n)return n;for(var s=e.parentNode;s;){if(n=s[Pi]||s[Ke]){if(s=n.alternate,n.child!==null||s!==null&&s.child!==null)for(e=gv(e);e!==null;){if(s=e[Ke])return s;e=gv(e)}return n}e=s,s=e.parentNode}return null}function Y(e){if(e=e[Ke]||e[Pi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(a(33))}function wt(e){var n=e[R];return n||(n=e[R]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Dt(e){e[q]=!0}var Vt=new Set,ee={};function Jt(e,n){It(e,n),It(e+"Capture",n)}function It(e,n){for(ee[e]=n,e=0;e<n.length;e++)Vt.add(n[e])}var Se=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),De={},ze={};function An(e){return we.call(ze,e)?!0:we.call(De,e)?!1:Se.test(e)?ze[e]=!0:(De[e]=!0,!1)}function xe(e,n,s){if(An(n))if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+s)}}function kt(e,n,s){if(s===null)e.removeAttribute(n);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+s)}}function ln(e,n,s,r){if(r===null)e.removeAttribute(s);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(n,s,""+r)}}function ae(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function zn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function da(e,n,s){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,h=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){s=""+y,h.call(this,y)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return s},setValue:function(y){s=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function xn(e){if(!e._valueTracker){var n=zn(e)?"checked":"value";e._valueTracker=da(e,n,""+e[n])}}function pa(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var s=n.getValue(),r="";return e&&(r=zn(e)?e.checked?"true":"false":e.value),e=r,e!==s?(n.setValue(e),!0):!1}function Ce(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ei=/[\n"\\]/g;function dn(e){return e.replace(ei,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Rn(e,n,s,r,u,h,y,T){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ae(n)):e.value!==""+ae(n)&&(e.value=""+ae(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?ni(e,y,ae(n)):s!=null?ni(e,y,ae(s)):r!=null&&e.removeAttribute("value"),u==null&&h!=null&&(e.defaultChecked=!!h),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?e.name=""+ae(T):e.removeAttribute("name")}function gi(e,n,s,r,u,h,y,T){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),n!=null||s!=null){if(!(h!=="submit"&&h!=="reset"||n!=null)){xn(e);return}s=s!=null?""+ae(s):"",n=n!=null?""+ae(n):s,T||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=T?e.checked:!!r,e.defaultChecked=!!r,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),xn(e)}function ni(e,n,s){n==="number"&&Ce(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function Bi(e,n,s,r){if(e=e.options,n){n={};for(var u=0;u<s.length;u++)n["$"+s[u]]=!0;for(s=0;s<e.length;s++)u=n.hasOwnProperty("$"+e[s].value),e[s].selected!==u&&(e[s].selected=u),u&&r&&(e[s].defaultSelected=!0)}else{for(s=""+ae(s),n=null,u=0;u<e.length;u++){if(e[u].value===s){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ip(e,n,s){if(n!=null&&(n=""+ae(n),n!==e.value&&(e.value=n),s==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=s!=null?""+ae(s):""}function ap(e,n,s,r){if(n==null){if(r!=null){if(s!=null)throw Error(a(92));if(_t(r)){if(1<r.length)throw Error(a(93));r=r[0]}s=r}s==null&&(s=""),n=s}s=ae(n),e.defaultValue=s,r=e.textContent,r===s&&r!==""&&r!==null&&(e.value=r),xn(e)}function Ns(e,n){if(n){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=n;return}}e.textContent=n}var tx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function sp(e,n,s){var r=n.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,s):typeof s!="number"||s===0||tx.has(n)?n==="float"?e.cssFloat=s:e[n]=(""+s).trim():e[n]=s+"px"}function rp(e,n,s){if(n!=null&&typeof n!="object")throw Error(a(62));if(e=e.style,s!=null){for(var r in s)!s.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&s[u]!==r&&sp(e,u,r)}else for(var h in n)n.hasOwnProperty(h)&&sp(e,h,n[h])}function tu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ex=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),nx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $o(e){return nx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ii(){}var eu=null;function nu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Us=null,Ls=null;function op(e){var n=Y(e);if(n&&(e=n.stateNode)){var s=e[_n]||null;t:switch(e=n.stateNode,n.type){case"input":if(Rn(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),n=s.name,s.type==="radio"&&n!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+dn(""+n)+'"][type="radio"]'),n=0;n<s.length;n++){var r=s[n];if(r!==e&&r.form===e.form){var u=r[_n]||null;if(!u)throw Error(a(90));Rn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<s.length;n++)r=s[n],r.form===e.form&&pa(r)}break t;case"textarea":ip(e,s.value,s.defaultValue);break t;case"select":n=s.value,n!=null&&Bi(e,!!s.multiple,n,!1)}}}var iu=!1;function lp(e,n,s){if(iu)return e(n,s);iu=!0;try{var r=e(n);return r}finally{if(iu=!1,(Us!==null||Ls!==null)&&(Hl(),Us&&(n=Us,e=Ls,Ls=Us=null,op(n),e)))for(n=0;n<e.length;n++)op(e[n])}}function Xr(e,n){var s=e.stateNode;if(s===null)return null;var r=s[_n]||null;if(r===null)return null;s=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,n,typeof s));return s}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),au=!1;if(Fi)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){au=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{au=!1}var ma=null,su=null,tl=null;function cp(){if(tl)return tl;var e,n=su,s=n.length,r,u="value"in ma?ma.value:ma.textContent,h=u.length;for(e=0;e<s&&n[e]===u[e];e++);var y=s-e;for(r=1;r<=y&&n[s-r]===u[h-r];r++);return tl=u.slice(e,1<r?1-r:void 0)}function el(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function nl(){return!0}function up(){return!1}function Pn(e){function n(s,r,u,h,y){this._reactName=s,this._targetInst=u,this.type=r,this.nativeEvent=h,this.target=y,this.currentTarget=null;for(var T in e)e.hasOwnProperty(T)&&(s=e[T],this[T]=s?s(h):h[T]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?nl:up,this.isPropagationStopped=up,this}return v(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=nl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=nl)},persist:function(){},isPersistent:nl}),n}var $a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},il=Pn($a),Wr=v({},$a,{view:0,detail:0}),ix=Pn(Wr),ru,ou,qr,al=v({},Wr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(ru=e.screenX-qr.screenX,ou=e.screenY-qr.screenY):ou=ru=0,qr=e),ru)},movementY:function(e){return"movementY"in e?e.movementY:ou}}),fp=Pn(al),ax=v({},al,{dataTransfer:0}),sx=Pn(ax),rx=v({},Wr,{relatedTarget:0}),lu=Pn(rx),ox=v({},$a,{animationName:0,elapsedTime:0,pseudoElement:0}),lx=Pn(ox),cx=v({},$a,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ux=Pn(cx),fx=v({},$a,{data:0}),hp=Pn(fx),hx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},px={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=px[e])?!!n[e]:!1}function cu(){return mx}var gx=v({},Wr,{key:function(e){if(e.key){var n=hx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=el(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?dx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cu,charCode:function(e){return e.type==="keypress"?el(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?el(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vx=Pn(gx),_x=v({},al,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),dp=Pn(_x),xx=v({},Wr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cu}),yx=Pn(xx),Sx=v({},$a,{propertyName:0,elapsedTime:0,pseudoElement:0}),Mx=Pn(Sx),Ex=v({},al,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bx=Pn(Ex),Tx=v({},$a,{newState:0,oldState:0}),Ax=Pn(Tx),Rx=[9,13,27,32],uu=Fi&&"CompositionEvent"in window,Yr=null;Fi&&"documentMode"in document&&(Yr=document.documentMode);var Cx=Fi&&"TextEvent"in window&&!Yr,pp=Fi&&(!uu||Yr&&8<Yr&&11>=Yr),mp=" ",gp=!1;function vp(e,n){switch(e){case"keyup":return Rx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _p(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Os=!1;function wx(e,n){switch(e){case"compositionend":return _p(n);case"keypress":return n.which!==32?null:(gp=!0,mp);case"textInput":return e=n.data,e===mp&&gp?null:e;default:return null}}function Dx(e,n){if(Os)return e==="compositionend"||!uu&&vp(e,n)?(e=cp(),tl=su=ma=null,Os=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return pp&&n.locale!=="ko"?null:n.data;default:return null}}var Nx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function xp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Nx[e.type]:n==="textarea"}function yp(e,n,s,r){Us?Ls?Ls.push(r):Ls=[r]:Us=r,n=ql(n,"onChange"),0<n.length&&(s=new il("onChange","change",null,s,r),e.push({event:s,listeners:n}))}var Zr=null,Kr=null;function Ux(e){nv(e,0)}function sl(e){var n=Tt(e);if(pa(n))return e}function Sp(e,n){if(e==="change")return n}var Mp=!1;if(Fi){var fu;if(Fi){var hu="oninput"in document;if(!hu){var Ep=document.createElement("div");Ep.setAttribute("oninput","return;"),hu=typeof Ep.oninput=="function"}fu=hu}else fu=!1;Mp=fu&&(!document.documentMode||9<document.documentMode)}function bp(){Zr&&(Zr.detachEvent("onpropertychange",Tp),Kr=Zr=null)}function Tp(e){if(e.propertyName==="value"&&sl(Kr)){var n=[];yp(n,Kr,e,nu(e)),lp(Ux,n)}}function Lx(e,n,s){e==="focusin"?(bp(),Zr=n,Kr=s,Zr.attachEvent("onpropertychange",Tp)):e==="focusout"&&bp()}function Ox(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return sl(Kr)}function zx(e,n){if(e==="click")return sl(n)}function Px(e,n){if(e==="input"||e==="change")return sl(n)}function Bx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var jn=typeof Object.is=="function"?Object.is:Bx;function Qr(e,n){if(jn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var s=Object.keys(e),r=Object.keys(n);if(s.length!==r.length)return!1;for(r=0;r<s.length;r++){var u=s[r];if(!we.call(n,u)||!jn(e[u],n[u]))return!1}return!0}function Ap(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rp(e,n){var s=Ap(e);e=0;for(var r;s;){if(s.nodeType===3){if(r=e+s.textContent.length,e<=n&&r>=n)return{node:s,offset:n-e};e=r}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=Ap(s)}}function Cp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Cp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function wp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ce(e.document);n instanceof e.HTMLIFrameElement;){try{var s=typeof n.contentWindow.location.href=="string"}catch{s=!1}if(s)e=n.contentWindow;else break;n=Ce(e.document)}return n}function du(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Ix=Fi&&"documentMode"in document&&11>=document.documentMode,zs=null,pu=null,Jr=null,mu=!1;function Dp(e,n,s){var r=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;mu||zs==null||zs!==Ce(r)||(r=zs,"selectionStart"in r&&du(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Jr&&Qr(Jr,r)||(Jr=r,r=ql(pu,"onSelect"),0<r.length&&(n=new il("onSelect","select",null,n,s),e.push({event:n,listeners:r}),n.target=zs)))}function ts(e,n){var s={};return s[e.toLowerCase()]=n.toLowerCase(),s["Webkit"+e]="webkit"+n,s["Moz"+e]="moz"+n,s}var Ps={animationend:ts("Animation","AnimationEnd"),animationiteration:ts("Animation","AnimationIteration"),animationstart:ts("Animation","AnimationStart"),transitionrun:ts("Transition","TransitionRun"),transitionstart:ts("Transition","TransitionStart"),transitioncancel:ts("Transition","TransitionCancel"),transitionend:ts("Transition","TransitionEnd")},gu={},Np={};Fi&&(Np=document.createElement("div").style,"AnimationEvent"in window||(delete Ps.animationend.animation,delete Ps.animationiteration.animation,delete Ps.animationstart.animation),"TransitionEvent"in window||delete Ps.transitionend.transition);function es(e){if(gu[e])return gu[e];if(!Ps[e])return e;var n=Ps[e],s;for(s in n)if(n.hasOwnProperty(s)&&s in Np)return gu[e]=n[s];return e}var Up=es("animationend"),Lp=es("animationiteration"),Op=es("animationstart"),Fx=es("transitionrun"),Hx=es("transitionstart"),Gx=es("transitioncancel"),zp=es("transitionend"),Pp=new Map,vu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");vu.push("scrollEnd");function vi(e,n){Pp.set(e,n),Jt(n,[e])}var rl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ii=[],Bs=0,_u=0;function ol(){for(var e=Bs,n=_u=Bs=0;n<e;){var s=ii[n];ii[n++]=null;var r=ii[n];ii[n++]=null;var u=ii[n];ii[n++]=null;var h=ii[n];if(ii[n++]=null,r!==null&&u!==null){var y=r.pending;y===null?u.next=u:(u.next=y.next,y.next=u),r.pending=u}h!==0&&Bp(s,u,h)}}function ll(e,n,s,r){ii[Bs++]=e,ii[Bs++]=n,ii[Bs++]=s,ii[Bs++]=r,_u|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function xu(e,n,s,r){return ll(e,n,s,r),cl(e)}function ns(e,n){return ll(e,null,null,n),cl(e)}function Bp(e,n,s){e.lanes|=s;var r=e.alternate;r!==null&&(r.lanes|=s);for(var u=!1,h=e.return;h!==null;)h.childLanes|=s,r=h.alternate,r!==null&&(r.childLanes|=s),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(u=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,u&&n!==null&&(u=31-$t(s),e=h.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=s|536870912),h):null}function cl(e){if(50<So)throw So=0,wf=null,Error(a(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Is={};function Vx(e,n,s,r){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,n,s,r){return new Vx(e,n,s,r)}function yu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,n){var s=e.alternate;return s===null?(s=Wn(e.tag,n,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=n,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,n=e.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Ip(e,n){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,n=s.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function ul(e,n,s,r,u,h){var y=0;if(r=e,typeof e=="function")yu(e)&&(y=1);else if(typeof e=="string")y=qy(e,s,Q.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case L:return e=Wn(31,s,n,u),e.elementType=L,e.lanes=h,e;case b:return is(s.children,u,h,n);case M:y=8,u|=24;break;case _:return e=Wn(12,s,n,u|2),e.elementType=_,e.lanes=h,e;case J:return e=Wn(13,s,n,u),e.elementType=J,e.lanes=h,e;case F:return e=Wn(19,s,n,u),e.elementType=F,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case N:y=10;break t;case U:y=9;break t;case w:y=11;break t;case P:y=14;break t;case W:y=16,r=null;break t}y=29,s=Error(a(130,e===null?"null":typeof e,"")),r=null}return n=Wn(y,s,n,u),n.elementType=e,n.type=r,n.lanes=h,n}function is(e,n,s,r){return e=Wn(7,e,r,n),e.lanes=s,e}function Su(e,n,s){return e=Wn(6,e,null,n),e.lanes=s,e}function Fp(e){var n=Wn(18,null,null,0);return n.stateNode=e,n}function Mu(e,n,s){return n=Wn(4,e.children!==null?e.children:[],e.key,n),n.lanes=s,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Hp=new WeakMap;function ai(e,n){if(typeof e=="object"&&e!==null){var s=Hp.get(e);return s!==void 0?s:(n={value:e,source:n,stack:Kt(n)},Hp.set(e,n),n)}return{value:e,source:n,stack:Kt(n)}}var Fs=[],Hs=0,fl=null,$r=0,si=[],ri=0,ga=null,Ri=1,Ci="";function Gi(e,n){Fs[Hs++]=$r,Fs[Hs++]=fl,fl=e,$r=n}function Gp(e,n,s){si[ri++]=Ri,si[ri++]=Ci,si[ri++]=ga,ga=e;var r=Ri;e=Ci;var u=32-$t(r)-1;r&=~(1<<u),s+=1;var h=32-$t(n)+u;if(30<h){var y=u-u%5;h=(r&(1<<y)-1).toString(32),r>>=y,u-=y,Ri=1<<32-$t(n)+u|s<<u|r,Ci=h+e}else Ri=1<<h|s<<u|r,Ci=e}function Eu(e){e.return!==null&&(Gi(e,1),Gp(e,1,0))}function bu(e){for(;e===fl;)fl=Fs[--Hs],Fs[Hs]=null,$r=Fs[--Hs],Fs[Hs]=null;for(;e===ga;)ga=si[--ri],si[ri]=null,Ci=si[--ri],si[ri]=null,Ri=si[--ri],si[ri]=null}function Vp(e,n){si[ri++]=Ri,si[ri++]=Ci,si[ri++]=ga,Ri=n.id,Ci=n.overflow,ga=e}var yn=null,Xe=null,ye=!1,va=null,oi=!1,Tu=Error(a(519));function _a(e){var n=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw to(ai(n,e)),Tu}function kp(e){var n=e.stateNode,s=e.type,r=e.memoizedProps;switch(n[Ke]=e,n[_n]=r,s){case"dialog":de("cancel",n),de("close",n);break;case"iframe":case"object":case"embed":de("load",n);break;case"video":case"audio":for(s=0;s<Eo.length;s++)de(Eo[s],n);break;case"source":de("error",n);break;case"img":case"image":case"link":de("error",n),de("load",n);break;case"details":de("toggle",n);break;case"input":de("invalid",n),gi(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":de("invalid",n);break;case"textarea":de("invalid",n),ap(n,r.value,r.defaultValue,r.children)}s=r.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||n.textContent===""+s||r.suppressHydrationWarning===!0||rv(n.textContent,s)?(r.popover!=null&&(de("beforetoggle",n),de("toggle",n)),r.onScroll!=null&&de("scroll",n),r.onScrollEnd!=null&&de("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||_a(e,!0)}function Xp(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:oi=!1;return;case 27:case 3:oi=!0;return;default:yn=yn.return}}function Gs(e){if(e!==yn)return!1;if(!ye)return Xp(e),ye=!0,!1;var n=e.tag,s;if((s=n!==3&&n!==27)&&((s=n===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Xf(e.type,e.memoizedProps)),s=!s),s&&Xe&&_a(e),Xp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Xe=mv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Xe=mv(e)}else n===27?(n=Xe,Ua(e.type)?(e=Zf,Zf=null,Xe=e):Xe=n):Xe=yn?ci(e.stateNode.nextSibling):null;return!0}function as(){Xe=yn=null,ye=!1}function Au(){var e=va;return e!==null&&(Hn===null?Hn=e:Hn.push.apply(Hn,e),va=null),e}function to(e){va===null?va=[e]:va.push(e)}var Ru=z(null),ss=null,Vi=null;function xa(e,n,s){yt(Ru,n._currentValue),n._currentValue=s}function ki(e){e._currentValue=Ru.current,nt(Ru)}function Cu(e,n,s){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===s)break;e=e.return}}function wu(e,n,s,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var h=u.dependencies;if(h!==null){var y=u.child;h=h.firstContext;t:for(;h!==null;){var T=h;h=u;for(var I=0;I<n.length;I++)if(T.context===n[I]){h.lanes|=s,T=h.alternate,T!==null&&(T.lanes|=s),Cu(h.return,s,e),r||(y=null);break t}h=T.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(a(341));y.lanes|=s,h=y.alternate,h!==null&&(h.lanes|=s),Cu(y,s,e),y=null}else y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function Vs(e,n,s,r){e=null;for(var u=n,h=!1;u!==null;){if(!h){if((u.flags&524288)!==0)h=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var T=u.type;jn(u.pendingProps.value,y.value)||(e!==null?e.push(T):e=[T])}}else if(u===St.current){if(y=u.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Co):e=[Co])}u=u.return}e!==null&&wu(n,e,s,r),n.flags|=262144}function hl(e){for(e=e.firstContext;e!==null;){if(!jn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function rs(e){ss=e,Vi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return jp(ss,e)}function dl(e,n){return ss===null&&rs(e),jp(e,n)}function jp(e,n){var s=n._currentValue;if(n={context:n,memoizedValue:s,next:null},Vi===null){if(e===null)throw Error(a(308));Vi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vi=Vi.next=n;return s}var kx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(s,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(s){return s()})}},Xx=o.unstable_scheduleCallback,jx=o.unstable_NormalPriority,en={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Du(){return{controller:new kx,data:new Map,refCount:0}}function eo(e){e.refCount--,e.refCount===0&&Xx(jx,function(){e.controller.abort()})}var no=null,Nu=0,ks=0,Xs=null;function Wx(e,n){if(no===null){var s=no=[];Nu=0,ks=zf(),Xs={status:"pending",value:void 0,then:function(r){s.push(r)}}}return Nu++,n.then(Wp,Wp),n}function Wp(){if(--Nu===0&&no!==null){Xs!==null&&(Xs.status="fulfilled");var e=no;no=null,ks=0,Xs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function qx(e,n){var s=[],r={status:"pending",value:null,reason:null,then:function(u){s.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<s.length;u++)(0,s[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<s.length;u++)(0,s[u])(void 0)}),r}var qp=B.S;B.S=function(e,n){Dg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Wx(e,n),qp!==null&&qp(e,n)};var os=z(null);function Uu(){var e=os.current;return e!==null?e:Ve.pooledCache}function pl(e,n){n===null?yt(os,os.current):yt(os,n.pool)}function Yp(){var e=Uu();return e===null?null:{parent:en._currentValue,pool:e}}var js=Error(a(460)),Lu=Error(a(474)),ml=Error(a(542)),gl={then:function(){}};function Zp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Kp(e,n,s){switch(s=e[s],s===void 0?e.push(n):s!==n&&(n.then(Ii,Ii),n=s),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Jp(e),e;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Jp(e),e}throw cs=n,js}}function ls(e){try{var n=e._init;return n(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(cs=s,js):s}}var cs=null;function Qp(){if(cs===null)throw Error(a(459));var e=cs;return cs=null,e}function Jp(e){if(e===js||e===ml)throw Error(a(483))}var Ws=null,io=0;function vl(e){var n=io;return io+=1,Ws===null&&(Ws=[]),Kp(Ws,e,n)}function ao(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function _l(e,n){throw n.$$typeof===x?Error(a(525)):(e=Object.prototype.toString.call(n),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function $p(e){function n(K,G){if(e){var $=K.deletions;$===null?(K.deletions=[G],K.flags|=16):$.push(G)}}function s(K,G){if(!e)return null;for(;G!==null;)n(K,G),G=G.sibling;return null}function r(K){for(var G=new Map;K!==null;)K.key!==null?G.set(K.key,K):G.set(K.index,K),K=K.sibling;return G}function u(K,G){return K=Hi(K,G),K.index=0,K.sibling=null,K}function h(K,G,$){return K.index=$,e?($=K.alternate,$!==null?($=$.index,$<G?(K.flags|=67108866,G):$):(K.flags|=67108866,G)):(K.flags|=1048576,G)}function y(K){return e&&K.alternate===null&&(K.flags|=67108866),K}function T(K,G,$,dt){return G===null||G.tag!==6?(G=Su($,K.mode,dt),G.return=K,G):(G=u(G,$),G.return=K,G)}function I(K,G,$,dt){var qt=$.type;return qt===b?ft(K,G,$.props.children,dt,$.key):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===W&&ls(qt)===G.type)?(G=u(G,$.props),ao(G,$),G.return=K,G):(G=ul($.type,$.key,$.props,null,K.mode,dt),ao(G,$),G.return=K,G)}function tt(K,G,$,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=Mu($,K.mode,dt),G.return=K,G):(G=u(G,$.children||[]),G.return=K,G)}function ft(K,G,$,dt,qt){return G===null||G.tag!==7?(G=is($,K.mode,dt,qt),G.return=K,G):(G=u(G,$),G.return=K,G)}function vt(K,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Su(""+G,K.mode,$),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case S:return $=ul(G.type,G.key,G.props,null,K.mode,$),ao($,G),$.return=K,$;case E:return G=Mu(G,K.mode,$),G.return=K,G;case W:return G=ls(G),vt(K,G,$)}if(_t(G)||ct(G))return G=is(G,K.mode,$,null),G.return=K,G;if(typeof G.then=="function")return vt(K,vl(G),$);if(G.$$typeof===N)return vt(K,dl(K,G),$);_l(K,G)}return null}function et(K,G,$,dt){var qt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:T(K,G,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case S:return $.key===qt?I(K,G,$,dt):null;case E:return $.key===qt?tt(K,G,$,dt):null;case W:return $=ls($),et(K,G,$,dt)}if(_t($)||ct($))return qt!==null?null:ft(K,G,$,dt,null);if(typeof $.then=="function")return et(K,G,vl($),dt);if($.$$typeof===N)return et(K,G,dl(K,$),dt);_l(K,$)}return null}function ot(K,G,$,dt,qt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return K=K.get($)||null,T(G,K,""+dt,qt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case S:return K=K.get(dt.key===null?$:dt.key)||null,I(G,K,dt,qt);case E:return K=K.get(dt.key===null?$:dt.key)||null,tt(G,K,dt,qt);case W:return dt=ls(dt),ot(K,G,$,dt,qt)}if(_t(dt)||ct(dt))return K=K.get($)||null,ft(G,K,dt,qt,null);if(typeof dt.then=="function")return ot(K,G,$,vl(dt),qt);if(dt.$$typeof===N)return ot(K,G,$,dl(G,dt),qt);_l(G,dt)}return null}function Ft(K,G,$,dt){for(var qt=null,Te=null,Xt=G,oe=G=0,_e=null;Xt!==null&&oe<$.length;oe++){Xt.index>oe?(_e=Xt,Xt=null):_e=Xt.sibling;var Ae=et(K,Xt,$[oe],dt);if(Ae===null){Xt===null&&(Xt=_e);break}e&&Xt&&Ae.alternate===null&&n(K,Xt),G=h(Ae,G,oe),Te===null?qt=Ae:Te.sibling=Ae,Te=Ae,Xt=_e}if(oe===$.length)return s(K,Xt),ye&&Gi(K,oe),qt;if(Xt===null){for(;oe<$.length;oe++)Xt=vt(K,$[oe],dt),Xt!==null&&(G=h(Xt,G,oe),Te===null?qt=Xt:Te.sibling=Xt,Te=Xt);return ye&&Gi(K,oe),qt}for(Xt=r(Xt);oe<$.length;oe++)_e=ot(Xt,K,oe,$[oe],dt),_e!==null&&(e&&_e.alternate!==null&&Xt.delete(_e.key===null?oe:_e.key),G=h(_e,G,oe),Te===null?qt=_e:Te.sibling=_e,Te=_e);return e&&Xt.forEach(function(Ba){return n(K,Ba)}),ye&&Gi(K,oe),qt}function Qt(K,G,$,dt){if($==null)throw Error(a(151));for(var qt=null,Te=null,Xt=G,oe=G=0,_e=null,Ae=$.next();Xt!==null&&!Ae.done;oe++,Ae=$.next()){Xt.index>oe?(_e=Xt,Xt=null):_e=Xt.sibling;var Ba=et(K,Xt,Ae.value,dt);if(Ba===null){Xt===null&&(Xt=_e);break}e&&Xt&&Ba.alternate===null&&n(K,Xt),G=h(Ba,G,oe),Te===null?qt=Ba:Te.sibling=Ba,Te=Ba,Xt=_e}if(Ae.done)return s(K,Xt),ye&&Gi(K,oe),qt;if(Xt===null){for(;!Ae.done;oe++,Ae=$.next())Ae=vt(K,Ae.value,dt),Ae!==null&&(G=h(Ae,G,oe),Te===null?qt=Ae:Te.sibling=Ae,Te=Ae);return ye&&Gi(K,oe),qt}for(Xt=r(Xt);!Ae.done;oe++,Ae=$.next())Ae=ot(Xt,K,oe,Ae.value,dt),Ae!==null&&(e&&Ae.alternate!==null&&Xt.delete(Ae.key===null?oe:Ae.key),G=h(Ae,G,oe),Te===null?qt=Ae:Te.sibling=Ae,Te=Ae);return e&&Xt.forEach(function(aS){return n(K,aS)}),ye&&Gi(K,oe),qt}function Ie(K,G,$,dt){if(typeof $=="object"&&$!==null&&$.type===b&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case S:t:{for(var qt=$.key;G!==null;){if(G.key===qt){if(qt=$.type,qt===b){if(G.tag===7){s(K,G.sibling),dt=u(G,$.props.children),dt.return=K,K=dt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===W&&ls(qt)===G.type){s(K,G.sibling),dt=u(G,$.props),ao(dt,$),dt.return=K,K=dt;break t}s(K,G);break}else n(K,G);G=G.sibling}$.type===b?(dt=is($.props.children,K.mode,dt,$.key),dt.return=K,K=dt):(dt=ul($.type,$.key,$.props,null,K.mode,dt),ao(dt,$),dt.return=K,K=dt)}return y(K);case E:t:{for(qt=$.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){s(K,G.sibling),dt=u(G,$.children||[]),dt.return=K,K=dt;break t}else{s(K,G);break}else n(K,G);G=G.sibling}dt=Mu($,K.mode,dt),dt.return=K,K=dt}return y(K);case W:return $=ls($),Ie(K,G,$,dt)}if(_t($))return Ft(K,G,$,dt);if(ct($)){if(qt=ct($),typeof qt!="function")throw Error(a(150));return $=qt.call($),Qt(K,G,$,dt)}if(typeof $.then=="function")return Ie(K,G,vl($),dt);if($.$$typeof===N)return Ie(K,G,dl(K,$),dt);_l(K,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(s(K,G.sibling),dt=u(G,$),dt.return=K,K=dt):(s(K,G),dt=Su($,K.mode,dt),dt.return=K,K=dt),y(K)):s(K,G)}return function(K,G,$,dt){try{io=0;var qt=Ie(K,G,$,dt);return Ws=null,qt}catch(Xt){if(Xt===js||Xt===ml)throw Xt;var Te=Wn(29,Xt,null,K.mode);return Te.lanes=dt,Te.return=K,Te}finally{}}}var us=$p(!0),tm=$p(!1),ya=!1;function Ou(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,n,s){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Re&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=cl(e),Bp(e,null,s),n}return ll(e,r,n,s),cl(e)}function so(e,n,s){if(n=n.updateQueue,n!==null&&(n=n.shared,(s&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,s|=r,n.lanes=s,Gr(e,s)}}function Pu(e,n){var s=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,s===r)){var u=null,h=null;if(s=s.firstBaseUpdate,s!==null){do{var y={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};h===null?u=h=y:h=h.next=y,s=s.next}while(s!==null);h===null?u=h=n:h=h.next=n}else u=h=n;s={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:h,shared:r.shared,callbacks:r.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=n:e.next=n,s.lastBaseUpdate=n}var Bu=!1;function ro(){if(Bu){var e=Xs;if(e!==null)throw e}}function oo(e,n,s,r){Bu=!1;var u=e.updateQueue;ya=!1;var h=u.firstBaseUpdate,y=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var I=T,tt=I.next;I.next=null,y===null?h=tt:y.next=tt,y=I;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,T=ft.lastBaseUpdate,T!==y&&(T===null?ft.firstBaseUpdate=tt:T.next=tt,ft.lastBaseUpdate=I))}if(h!==null){var vt=u.baseState;y=0,ft=tt=I=null,T=h;do{var et=T.lane&-536870913,ot=et!==T.lane;if(ot?(ve&et)===et:(r&et)===et){et!==0&&et===ks&&(Bu=!0),ft!==null&&(ft=ft.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ft=e,Qt=T;et=n;var Ie=s;switch(Qt.tag){case 1:if(Ft=Qt.payload,typeof Ft=="function"){vt=Ft.call(Ie,vt,et);break t}vt=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=Qt.payload,et=typeof Ft=="function"?Ft.call(Ie,vt,et):Ft,et==null)break t;vt=v({},vt,et);break t;case 2:ya=!0}}et=T.callback,et!==null&&(e.flags|=64,ot&&(e.flags|=8192),ot=u.callbacks,ot===null?u.callbacks=[et]:ot.push(et))}else ot={lane:et,tag:T.tag,payload:T.payload,callback:T.callback,next:null},ft===null?(tt=ft=ot,I=vt):ft=ft.next=ot,y|=et;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;ot=T,T=ot.next,ot.next=null,u.lastBaseUpdate=ot,u.shared.pending=null}}while(!0);ft===null&&(I=vt),u.baseState=I,u.firstBaseUpdate=tt,u.lastBaseUpdate=ft,h===null&&(u.shared.lanes=0),Ra|=y,e.lanes=y,e.memoizedState=vt}}function em(e,n){if(typeof e!="function")throw Error(a(191,e));e.call(n)}function nm(e,n){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)em(s[e],n)}var qs=z(null),xl=z(0);function im(e,n){e=Ji,yt(xl,e),yt(qs,n),Ji=e|n.baseLanes}function Iu(){yt(xl,Ji),yt(qs,qs.current)}function Fu(){Ji=xl.current,nt(qs),nt(xl)}var qn=z(null),li=null;function Ea(e){var n=e.alternate;yt($e,$e.current&1),yt(qn,e),li===null&&(n===null||qs.current!==null||n.memoizedState!==null)&&(li=e)}function Hu(e){yt($e,$e.current),yt(qn,e),li===null&&(li=e)}function am(e){e.tag===22?(yt($e,$e.current),yt(qn,e),li===null&&(li=e)):ba()}function ba(){yt($e,$e.current),yt(qn,qn.current)}function Yn(e){nt(qn),li===e&&(li=null),nt($e)}var $e=z(0);function yl(e){for(var n=e;n!==null;){if(n.tag===13){var s=n.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||qf(s)||Yf(s)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Xi=0,re=null,Pe=null,nn=null,Sl=!1,Ys=!1,fs=!1,Ml=0,lo=0,Zs=null,Yx=0;function Qe(){throw Error(a(321))}function Gu(e,n){if(n===null)return!1;for(var s=0;s<n.length&&s<e.length;s++)if(!jn(e[s],n[s]))return!1;return!0}function Vu(e,n,s,r,u,h){return Xi=h,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?Gm:af,fs=!1,h=s(r,u),fs=!1,Ys&&(h=rm(n,s,r,u)),sm(e),h}function sm(e){B.H=fo;var n=Pe!==null&&Pe.next!==null;if(Xi=0,nn=Pe=re=null,Sl=!1,lo=0,Zs=null,n)throw Error(a(300));e===null||an||(e=e.dependencies,e!==null&&hl(e)&&(an=!0))}function rm(e,n,s,r){re=e;var u=0;do{if(Ys&&(Zs=null),lo=0,Ys=!1,25<=u)throw Error(a(301));if(u+=1,nn=Pe=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}B.H=Vm,h=n(s,r)}while(Ys);return h}function Zx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?co(n):n,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(re.flags|=1024),n}function ku(){var e=Ml!==0;return Ml=0,e}function Xu(e,n,s){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~s}function ju(e){if(Sl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Sl=!1}Xi=0,nn=Pe=re=null,Ys=!1,lo=Ml=0,Zs=null}function Un(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?re.memoizedState=nn=e:nn=nn.next=e,nn}function tn(){if(Pe===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var n=nn===null?re.memoizedState:nn.next;if(n!==null)nn=n,Pe=e;else{if(e===null)throw re.alternate===null?Error(a(467)):Error(a(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},nn===null?re.memoizedState=nn=e:nn=nn.next=e}return nn}function El(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function co(e){var n=lo;return lo+=1,Zs===null&&(Zs=[]),e=Kp(Zs,e,n),n=re,(nn===null?n.memoizedState:nn.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?Gm:af),e}function bl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return co(e);if(e.$$typeof===N)return Sn(e)}throw Error(a(438,String(e)))}function Wu(e){var n=null,s=re.updateQueue;if(s!==null&&(n=s.memoCache),n==null){var r=re.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),s===null&&(s=El(),re.updateQueue=s),s.memoCache=n,s=n.data[n.index],s===void 0)for(s=n.data[n.index]=Array(e),r=0;r<e;r++)s[r]=D;return n.index++,s}function ji(e,n){return typeof n=="function"?n(e):n}function Tl(e){var n=tn();return qu(n,Pe,e)}function qu(e,n,s){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=s;var u=e.baseQueue,h=r.pending;if(h!==null){if(u!==null){var y=u.next;u.next=h.next,h.next=y}n.baseQueue=u=h,r.pending=null}if(h=e.baseState,u===null)e.memoizedState=h;else{n=u.next;var T=y=null,I=null,tt=n,ft=!1;do{var vt=tt.lane&-536870913;if(vt!==tt.lane?(ve&vt)===vt:(Xi&vt)===vt){var et=tt.revertLane;if(et===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null}),vt===ks&&(ft=!0);else if((Xi&et)===et){tt=tt.next,et===ks&&(ft=!0);continue}else vt={lane:0,revertLane:tt.revertLane,gesture:null,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},I===null?(T=I=vt,y=h):I=I.next=vt,re.lanes|=et,Ra|=et;vt=tt.action,fs&&s(h,vt),h=tt.hasEagerState?tt.eagerState:s(h,vt)}else et={lane:vt,revertLane:tt.revertLane,gesture:tt.gesture,action:tt.action,hasEagerState:tt.hasEagerState,eagerState:tt.eagerState,next:null},I===null?(T=I=et,y=h):I=I.next=et,re.lanes|=vt,Ra|=vt;tt=tt.next}while(tt!==null&&tt!==n);if(I===null?y=h:I.next=T,!jn(h,e.memoizedState)&&(an=!0,ft&&(s=Xs,s!==null)))throw s;e.memoizedState=h,e.baseState=y,e.baseQueue=I,r.lastRenderedState=h}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Yu(e){var n=tn(),s=n.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var r=s.dispatch,u=s.pending,h=n.memoizedState;if(u!==null){s.pending=null;var y=u=u.next;do h=e(h,y.action),y=y.next;while(y!==u);jn(h,n.memoizedState)||(an=!0),n.memoizedState=h,n.baseQueue===null&&(n.baseState=h),s.lastRenderedState=h}return[h,r]}function om(e,n,s){var r=re,u=tn(),h=ye;if(h){if(s===void 0)throw Error(a(407));s=s()}else s=n();var y=!jn((Pe||u).memoizedState,s);if(y&&(u.memoizedState=s,an=!0),u=u.queue,Qu(um.bind(null,r,u,e),[e]),u.getSnapshot!==n||y||nn!==null&&nn.memoizedState.tag&1){if(r.flags|=2048,Ks(9,{destroy:void 0},cm.bind(null,r,u,s,n),null),Ve===null)throw Error(a(349));h||(Xi&127)!==0||lm(r,n,s)}return s}function lm(e,n,s){e.flags|=16384,e={getSnapshot:n,value:s},n=re.updateQueue,n===null?(n=El(),re.updateQueue=n,n.stores=[e]):(s=n.stores,s===null?n.stores=[e]:s.push(e))}function cm(e,n,s,r){n.value=s,n.getSnapshot=r,fm(n)&&hm(e)}function um(e,n,s){return s(function(){fm(n)&&hm(e)})}function fm(e){var n=e.getSnapshot;e=e.value;try{var s=n();return!jn(e,s)}catch{return!0}}function hm(e){var n=ns(e,2);n!==null&&Gn(n,e,2)}function Zu(e){var n=Un();if(typeof e=="function"){var s=e;if(e=s(),fs){Ot(!0);try{s()}finally{Ot(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:e},n}function dm(e,n,s,r){return e.baseState=s,qu(e,Pe,typeof r=="function"?r:ji)}function Kx(e,n,s,r,u){if(Cl(e))throw Error(a(485));if(e=n.action,e!==null){var h={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){h.listeners.push(y)}};B.T!==null?s(!0):h.isTransition=!1,r(h),s=n.pending,s===null?(h.next=n.pending=h,pm(n,h)):(h.next=s.next,n.pending=s.next=h)}}function pm(e,n){var s=n.action,r=n.payload,u=e.state;if(n.isTransition){var h=B.T,y={};B.T=y;try{var T=s(u,r),I=B.S;I!==null&&I(y,T),mm(e,n,T)}catch(tt){Ku(e,n,tt)}finally{h!==null&&y.types!==null&&(h.types=y.types),B.T=h}}else try{h=s(u,r),mm(e,n,h)}catch(tt){Ku(e,n,tt)}}function mm(e,n,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(r){gm(e,n,r)},function(r){return Ku(e,n,r)}):gm(e,n,s)}function gm(e,n,s){n.status="fulfilled",n.value=s,vm(n),e.state=s,n=e.pending,n!==null&&(s=n.next,s===n?e.pending=null:(s=s.next,n.next=s,pm(e,s)))}function Ku(e,n,s){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=s,vm(n),n=n.next;while(n!==r)}e.action=null}function vm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function _m(e,n){return n}function xm(e,n){if(ye){var s=Ve.formState;if(s!==null){t:{var r=re;if(ye){if(Xe){e:{for(var u=Xe,h=oi;u.nodeType!==8;){if(!h){u=null;break e}if(u=ci(u.nextSibling),u===null){u=null;break e}}h=u.data,u=h==="F!"||h==="F"?u:null}if(u){Xe=ci(u.nextSibling),r=u.data==="F!";break t}}_a(r)}r=!1}r&&(n=s[0])}}return s=Un(),s.memoizedState=s.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_m,lastRenderedState:n},s.queue=r,s=Im.bind(null,re,r),r.dispatch=s,r=Zu(!1),h=nf.bind(null,re,!1,r.queue),r=Un(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,s=Kx.bind(null,re,u,h,s),u.dispatch=s,r.memoizedState=e,[n,s,!1]}function ym(e){var n=tn();return Sm(n,Pe,e)}function Sm(e,n,s){if(n=qu(e,n,_m)[0],e=Tl(ji)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=co(n)}catch(y){throw y===js?ml:y}else r=n;n=tn();var u=n.queue,h=u.dispatch;return s!==n.memoizedState&&(re.flags|=2048,Ks(9,{destroy:void 0},Qx.bind(null,u,s),null)),[r,h,e]}function Qx(e,n){e.action=n}function Mm(e){var n=tn(),s=Pe;if(s!==null)return Sm(n,s,e);tn(),n=n.memoizedState,s=tn();var r=s.queue.dispatch;return s.memoizedState=e,[n,r,!1]}function Ks(e,n,s,r){return e={tag:e,create:s,deps:r,inst:n,next:null},n=re.updateQueue,n===null&&(n=El(),re.updateQueue=n),s=n.lastEffect,s===null?n.lastEffect=e.next=e:(r=s.next,s.next=e,e.next=r,n.lastEffect=e),e}function Em(){return tn().memoizedState}function Al(e,n,s,r){var u=Un();re.flags|=e,u.memoizedState=Ks(1|n,{destroy:void 0},s,r===void 0?null:r)}function Rl(e,n,s,r){var u=tn();r=r===void 0?null:r;var h=u.memoizedState.inst;Pe!==null&&r!==null&&Gu(r,Pe.memoizedState.deps)?u.memoizedState=Ks(n,h,s,r):(re.flags|=e,u.memoizedState=Ks(1|n,h,s,r))}function bm(e,n){Al(8390656,8,e,n)}function Qu(e,n){Rl(2048,8,e,n)}function Jx(e){re.flags|=4;var n=re.updateQueue;if(n===null)n=El(),re.updateQueue=n,n.events=[e];else{var s=n.events;s===null?n.events=[e]:s.push(e)}}function Tm(e){var n=tn().memoizedState;return Jx({ref:n,nextImpl:e}),function(){if((Re&2)!==0)throw Error(a(440));return n.impl.apply(void 0,arguments)}}function Am(e,n){return Rl(4,2,e,n)}function Rm(e,n){return Rl(4,4,e,n)}function Cm(e,n){if(typeof n=="function"){e=e();var s=n(e);return function(){typeof s=="function"?s():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function wm(e,n,s){s=s!=null?s.concat([e]):null,Rl(4,4,Cm.bind(null,n,e),s)}function Ju(){}function Dm(e,n){var s=tn();n=n===void 0?null:n;var r=s.memoizedState;return n!==null&&Gu(n,r[1])?r[0]:(s.memoizedState=[e,n],e)}function Nm(e,n){var s=tn();n=n===void 0?null:n;var r=s.memoizedState;if(n!==null&&Gu(n,r[1]))return r[0];if(r=e(),fs){Ot(!0);try{e()}finally{Ot(!1)}}return s.memoizedState=[r,n],r}function $u(e,n,s){return s===void 0||(Xi&1073741824)!==0&&(ve&261930)===0?e.memoizedState=n:(e.memoizedState=s,e=Ug(),re.lanes|=e,Ra|=e,s)}function Um(e,n,s,r){return jn(s,n)?s:qs.current!==null?(e=$u(e,s,r),jn(e,n)||(an=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(ve&261930)===0?(an=!0,e.memoizedState=s):(e=Ug(),re.lanes|=e,Ra|=e,n)}function Lm(e,n,s,r,u){var h=k.p;k.p=h!==0&&8>h?h:8;var y=B.T,T={};B.T=T,nf(e,!1,n,s);try{var I=u(),tt=B.S;if(tt!==null&&tt(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ft=qx(I,r);uo(e,n,ft,Qn(e))}else uo(e,n,r,Qn(e))}catch(vt){uo(e,n,{then:function(){},status:"rejected",reason:vt},Qn())}finally{k.p=h,y!==null&&T.types!==null&&(y.types=T.types),B.T=y}}function $x(){}function tf(e,n,s,r){if(e.tag!==5)throw Error(a(476));var u=Om(e).queue;Lm(e,u,n,X,s===null?$x:function(){return zm(e),s(r)})}function Om(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:X},next:null};var s={};return n.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:s},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zm(e){var n=Om(e);n.next===null&&(n=e.alternate.memoizedState),uo(e,n.next.queue,{},Qn())}function ef(){return Sn(Co)}function Pm(){return tn().memoizedState}function Bm(){return tn().memoizedState}function ty(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var s=Qn();e=Sa(s);var r=Ma(n,e,s);r!==null&&(Gn(r,n,s),so(r,n,s)),n={cache:Du()},e.payload=n;return}n=n.return}}function ey(e,n,s){var r=Qn();s={lane:r,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Cl(e)?Fm(n,s):(s=xu(e,n,s,r),s!==null&&(Gn(s,e,r),Hm(s,n,r)))}function Im(e,n,s){var r=Qn();uo(e,n,s,r)}function uo(e,n,s,r){var u={lane:r,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(Cl(e))Fm(n,u);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=n.lastRenderedReducer,h!==null))try{var y=n.lastRenderedState,T=h(y,s);if(u.hasEagerState=!0,u.eagerState=T,jn(T,y))return ll(e,n,u,0),Ve===null&&ol(),!1}catch{}finally{}if(s=xu(e,n,u,r),s!==null)return Gn(s,e,r),Hm(s,n,r),!0}return!1}function nf(e,n,s,r){if(r={lane:2,revertLane:zf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Cl(e)){if(n)throw Error(a(479))}else n=xu(e,s,r,2),n!==null&&Gn(n,e,2)}function Cl(e){var n=e.alternate;return e===re||n!==null&&n===re}function Fm(e,n){Ys=Sl=!0;var s=e.pending;s===null?n.next=n:(n.next=s.next,s.next=n),e.pending=n}function Hm(e,n,s){if((s&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,s|=r,n.lanes=s,Gr(e,s)}}var fo={readContext:Sn,use:bl,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe};fo.useEffectEvent=Qe;var Gm={readContext:Sn,use:bl,useCallback:function(e,n){return Un().memoizedState=[e,n===void 0?null:n],e},useContext:Sn,useEffect:bm,useImperativeHandle:function(e,n,s){s=s!=null?s.concat([e]):null,Al(4194308,4,Cm.bind(null,n,e),s)},useLayoutEffect:function(e,n){return Al(4194308,4,e,n)},useInsertionEffect:function(e,n){Al(4,2,e,n)},useMemo:function(e,n){var s=Un();n=n===void 0?null:n;var r=e();if(fs){Ot(!0);try{e()}finally{Ot(!1)}}return s.memoizedState=[r,n],r},useReducer:function(e,n,s){var r=Un();if(s!==void 0){var u=s(n);if(fs){Ot(!0);try{s(n)}finally{Ot(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=ey.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var n=Un();return e={current:e},n.memoizedState=e},useState:function(e){e=Zu(e);var n=e.queue,s=Im.bind(null,re,n);return n.dispatch=s,[e.memoizedState,s]},useDebugValue:Ju,useDeferredValue:function(e,n){var s=Un();return $u(s,e,n)},useTransition:function(){var e=Zu(!1);return e=Lm.bind(null,re,e.queue,!0,!1),Un().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,s){var r=re,u=Un();if(ye){if(s===void 0)throw Error(a(407));s=s()}else{if(s=n(),Ve===null)throw Error(a(349));(ve&127)!==0||lm(r,n,s)}u.memoizedState=s;var h={value:s,getSnapshot:n};return u.queue=h,bm(um.bind(null,r,h,e),[e]),r.flags|=2048,Ks(9,{destroy:void 0},cm.bind(null,r,h,s,n),null),s},useId:function(){var e=Un(),n=Ve.identifierPrefix;if(ye){var s=Ci,r=Ri;s=(r&~(1<<32-$t(r)-1)).toString(32)+s,n="_"+n+"R_"+s,s=Ml++,0<s&&(n+="H"+s.toString(32)),n+="_"}else s=Yx++,n="_"+n+"r_"+s.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:ef,useFormState:xm,useActionState:xm,useOptimistic:function(e){var n=Un();n.memoizedState=n.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=s,n=nf.bind(null,re,!0,s),s.dispatch=n,[e,n]},useMemoCache:Wu,useCacheRefresh:function(){return Un().memoizedState=ty.bind(null,re)},useEffectEvent:function(e){var n=Un(),s={impl:e};return n.memoizedState=s,function(){if((Re&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},af={readContext:Sn,use:bl,useCallback:Dm,useContext:Sn,useEffect:Qu,useImperativeHandle:wm,useInsertionEffect:Am,useLayoutEffect:Rm,useMemo:Nm,useReducer:Tl,useRef:Em,useState:function(){return Tl(ji)},useDebugValue:Ju,useDeferredValue:function(e,n){var s=tn();return Um(s,Pe.memoizedState,e,n)},useTransition:function(){var e=Tl(ji)[0],n=tn().memoizedState;return[typeof e=="boolean"?e:co(e),n]},useSyncExternalStore:om,useId:Pm,useHostTransitionStatus:ef,useFormState:ym,useActionState:ym,useOptimistic:function(e,n){var s=tn();return dm(s,Pe,e,n)},useMemoCache:Wu,useCacheRefresh:Bm};af.useEffectEvent=Tm;var Vm={readContext:Sn,use:bl,useCallback:Dm,useContext:Sn,useEffect:Qu,useImperativeHandle:wm,useInsertionEffect:Am,useLayoutEffect:Rm,useMemo:Nm,useReducer:Yu,useRef:Em,useState:function(){return Yu(ji)},useDebugValue:Ju,useDeferredValue:function(e,n){var s=tn();return Pe===null?$u(s,e,n):Um(s,Pe.memoizedState,e,n)},useTransition:function(){var e=Yu(ji)[0],n=tn().memoizedState;return[typeof e=="boolean"?e:co(e),n]},useSyncExternalStore:om,useId:Pm,useHostTransitionStatus:ef,useFormState:Mm,useActionState:Mm,useOptimistic:function(e,n){var s=tn();return Pe!==null?dm(s,Pe,e,n):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:Wu,useCacheRefresh:Bm};Vm.useEffectEvent=Tm;function sf(e,n,s,r){n=e.memoizedState,s=s(r,n),s=s==null?n:v({},n,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var rf={enqueueSetState:function(e,n,s){e=e._reactInternals;var r=Qn(),u=Sa(r);u.payload=n,s!=null&&(u.callback=s),n=Ma(e,u,r),n!==null&&(Gn(n,e,r),so(n,e,r))},enqueueReplaceState:function(e,n,s){e=e._reactInternals;var r=Qn(),u=Sa(r);u.tag=1,u.payload=n,s!=null&&(u.callback=s),n=Ma(e,u,r),n!==null&&(Gn(n,e,r),so(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var s=Qn(),r=Sa(s);r.tag=2,n!=null&&(r.callback=n),n=Ma(e,r,s),n!==null&&(Gn(n,e,s),so(n,e,s))}};function km(e,n,s,r,u,h,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,h,y):n.prototype&&n.prototype.isPureReactComponent?!Qr(s,r)||!Qr(u,h):!0}function Xm(e,n,s,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(s,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(s,r),n.state!==e&&rf.enqueueReplaceState(n,n.state,null)}function hs(e,n){var s=n;if("ref"in n){s={};for(var r in n)r!=="ref"&&(s[r]=n[r])}if(e=e.defaultProps){s===n&&(s=v({},s));for(var u in e)s[u]===void 0&&(s[u]=e[u])}return s}function jm(e){rl(e)}function Wm(e){console.error(e)}function qm(e){rl(e)}function wl(e,n){try{var s=e.onUncaughtError;s(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Ym(e,n,s){try{var r=e.onCaughtError;r(s.value,{componentStack:s.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function of(e,n,s){return s=Sa(s),s.tag=3,s.payload={element:null},s.callback=function(){wl(e,n)},s}function Zm(e){return e=Sa(e),e.tag=3,e}function Km(e,n,s,r){var u=s.type.getDerivedStateFromError;if(typeof u=="function"){var h=r.value;e.payload=function(){return u(h)},e.callback=function(){Ym(n,s,r)}}var y=s.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){Ym(n,s,r),typeof u!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function ny(e,n,s,r,u){if(s.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=s.alternate,n!==null&&Vs(n,s,u,!0),s=qn.current,s!==null){switch(s.tag){case 31:case 13:return li===null?Gl():s.alternate===null&&Je===0&&(Je=3),s.flags&=-257,s.flags|=65536,s.lanes=u,r===gl?s.flags|=16384:(n=s.updateQueue,n===null?s.updateQueue=new Set([r]):n.add(r),Uf(e,r,u)),!1;case 22:return s.flags|=65536,r===gl?s.flags|=16384:(n=s.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},s.updateQueue=n):(s=n.retryQueue,s===null?n.retryQueue=new Set([r]):s.add(r)),Uf(e,r,u)),!1}throw Error(a(435,s.tag))}return Uf(e,r,u),Gl(),!1}if(ye)return n=qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Tu&&(e=Error(a(422),{cause:r}),to(ai(e,s)))):(r!==Tu&&(n=Error(a(423),{cause:r}),to(ai(n,s))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=ai(r,s),u=of(e.stateNode,r,u),Pu(e,u),Je!==4&&(Je=2)),!1;var h=Error(a(520),{cause:r});if(h=ai(h,s),yo===null?yo=[h]:yo.push(h),Je!==4&&(Je=2),n===null)return!0;r=ai(r,s),s=n;do{switch(s.tag){case 3:return s.flags|=65536,e=u&-u,s.lanes|=e,e=of(s.stateNode,r,e),Pu(s,e),!1;case 1:if(n=s.type,h=s.stateNode,(s.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ca===null||!Ca.has(h))))return s.flags|=65536,u&=-u,s.lanes|=u,u=Zm(u),Km(u,e,s,r),Pu(s,u),!1}s=s.return}while(s!==null);return!1}var lf=Error(a(461)),an=!1;function Mn(e,n,s,r){n.child=e===null?tm(n,null,s,r):us(n,e.child,s,r)}function Qm(e,n,s,r,u){s=s.render;var h=n.ref;if("ref"in r){var y={};for(var T in r)T!=="ref"&&(y[T]=r[T])}else y=r;return rs(n),r=Vu(e,n,s,y,h,u),T=ku(),e!==null&&!an?(Xu(e,n,u),Wi(e,n,u)):(ye&&T&&Eu(n),n.flags|=1,Mn(e,n,r,u),n.child)}function Jm(e,n,s,r,u){if(e===null){var h=s.type;return typeof h=="function"&&!yu(h)&&h.defaultProps===void 0&&s.compare===null?(n.tag=15,n.type=h,$m(e,n,h,r,u)):(e=ul(s.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(h=e.child,!gf(e,u)){var y=h.memoizedProps;if(s=s.compare,s=s!==null?s:Qr,s(y,r)&&e.ref===n.ref)return Wi(e,n,u)}return n.flags|=1,e=Hi(h,r),e.ref=n.ref,e.return=n,n.child=e}function $m(e,n,s,r,u){if(e!==null){var h=e.memoizedProps;if(Qr(h,r)&&e.ref===n.ref)if(an=!1,n.pendingProps=r=h,gf(e,u))(e.flags&131072)!==0&&(an=!0);else return n.lanes=e.lanes,Wi(e,n,u)}return cf(e,n,s,r,u)}function tg(e,n,s,r){var u=r.children,h=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(h=h!==null?h.baseLanes|s:s,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~h}else r=0,n.child=null;return eg(e,n,h,s,r)}if((s&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&pl(n,h!==null?h.cachePool:null),h!==null?im(n,h):Iu(),am(n);else return r=n.lanes=536870912,eg(e,n,h!==null?h.baseLanes|s:s,s,r)}else h!==null?(pl(n,h.cachePool),im(n,h),ba(),n.memoizedState=null):(e!==null&&pl(n,null),Iu(),ba());return Mn(e,n,u,s),n.child}function ho(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function eg(e,n,s,r,u){var h=Uu();return h=h===null?null:{parent:en._currentValue,pool:h},n.memoizedState={baseLanes:s,cachePool:h},e!==null&&pl(n,null),Iu(),am(n),e!==null&&Vs(e,n,r,!0),n.childLanes=u,null}function Dl(e,n){return n=Ul({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function ng(e,n,s){return us(n,e.child,null,s),e=Dl(n,n.pendingProps),e.flags|=2,Yn(n),n.memoizedState=null,e}function iy(e,n,s){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(r.mode==="hidden")return e=Dl(n,r),n.lanes=536870912,ho(null,e);if(Hu(n),(e=Xe)?(e=pv(e,oi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},s=Fp(e),s.return=n,n.child=s,yn=n,Xe=null)):e=null,e===null)throw _a(n);return n.lanes=536870912,null}return Dl(n,r)}var h=e.memoizedState;if(h!==null){var y=h.dehydrated;if(Hu(n),u)if(n.flags&256)n.flags&=-257,n=ng(e,n,s);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(a(558));else if(an||Vs(e,n,s,!1),u=(s&e.childLanes)!==0,an||u){if(r=Ve,r!==null&&(y=Ai(r,s),y!==0&&y!==h.retryLane))throw h.retryLane=y,ns(e,y),Gn(r,e,y),lf;Gl(),n=ng(e,n,s)}else e=h.treeContext,Xe=ci(y.nextSibling),yn=n,ye=!0,va=null,oi=!1,e!==null&&Vp(n,e),n=Dl(n,r),n.flags|=4096;return n}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Nl(e,n){var s=n.ref;if(s===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(n.flags|=4194816)}}function cf(e,n,s,r,u){return rs(n),s=Vu(e,n,s,r,void 0,u),r=ku(),e!==null&&!an?(Xu(e,n,u),Wi(e,n,u)):(ye&&r&&Eu(n),n.flags|=1,Mn(e,n,s,u),n.child)}function ig(e,n,s,r,u,h){return rs(n),n.updateQueue=null,s=rm(n,r,s,u),sm(e),r=ku(),e!==null&&!an?(Xu(e,n,h),Wi(e,n,h)):(ye&&r&&Eu(n),n.flags|=1,Mn(e,n,s,h),n.child)}function ag(e,n,s,r,u){if(rs(n),n.stateNode===null){var h=Is,y=s.contextType;typeof y=="object"&&y!==null&&(h=Sn(y)),h=new s(r,h),n.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=rf,n.stateNode=h,h._reactInternals=n,h=n.stateNode,h.props=r,h.state=n.memoizedState,h.refs={},Ou(n),y=s.contextType,h.context=typeof y=="object"&&y!==null?Sn(y):Is,h.state=n.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(sf(n,s,y,r),h.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(y=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),y!==h.state&&rf.enqueueReplaceState(h,h.state,null),oo(n,r,h,u),ro(),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){h=n.stateNode;var T=n.memoizedProps,I=hs(s,T);h.props=I;var tt=h.context,ft=s.contextType;y=Is,typeof ft=="object"&&ft!==null&&(y=Sn(ft));var vt=s.getDerivedStateFromProps;ft=typeof vt=="function"||typeof h.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,ft||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(T||tt!==y)&&Xm(n,h,r,y),ya=!1;var et=n.memoizedState;h.state=et,oo(n,r,h,u),ro(),tt=n.memoizedState,T||et!==tt||ya?(typeof vt=="function"&&(sf(n,s,vt,r),tt=n.memoizedState),(I=ya||km(n,s,I,r,et,tt,y))?(ft||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(n.flags|=4194308)):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=tt),h.props=r,h.state=tt,h.context=y,r=I):(typeof h.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{h=n.stateNode,zu(e,n),y=n.memoizedProps,ft=hs(s,y),h.props=ft,vt=n.pendingProps,et=h.context,tt=s.contextType,I=Is,typeof tt=="object"&&tt!==null&&(I=Sn(tt)),T=s.getDerivedStateFromProps,(tt=typeof T=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(y!==vt||et!==I)&&Xm(n,h,r,I),ya=!1,et=n.memoizedState,h.state=et,oo(n,r,h,u),ro();var ot=n.memoizedState;y!==vt||et!==ot||ya||e!==null&&e.dependencies!==null&&hl(e.dependencies)?(typeof T=="function"&&(sf(n,s,T,r),ot=n.memoizedState),(ft=ya||km(n,s,ft,r,et,ot,I)||e!==null&&e.dependencies!==null&&hl(e.dependencies))?(tt||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(r,ot,I),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(r,ot,I)),typeof h.componentDidUpdate=="function"&&(n.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof h.componentDidUpdate!="function"||y===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ot),h.props=r,h.state=ot,h.context=I,r=ft):(typeof h.componentDidUpdate!="function"||y===e.memoizedProps&&et===e.memoizedState||(n.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&et===e.memoizedState||(n.flags|=1024),r=!1)}return h=r,Nl(e,n),r=(n.flags&128)!==0,h||r?(h=n.stateNode,s=r&&typeof s.getDerivedStateFromError!="function"?null:h.render(),n.flags|=1,e!==null&&r?(n.child=us(n,e.child,null,u),n.child=us(n,null,s,u)):Mn(e,n,s,u),n.memoizedState=h.state,e=n.child):e=Wi(e,n,u),e}function sg(e,n,s,r){return as(),n.flags|=256,Mn(e,n,s,r),n.child}var uf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ff(e){return{baseLanes:e,cachePool:Yp()}}function hf(e,n,s){return e=e!==null?e.childLanes&~s:0,n&&(e|=Kn),e}function rg(e,n,s){var r=n.pendingProps,u=!1,h=(n.flags&128)!==0,y;if((y=h)||(y=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(u?Ea(n):ba(),(e=Xe)?(e=pv(e,oi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ga!==null?{id:Ri,overflow:Ci}:null,retryLane:536870912,hydrationErrors:null},s=Fp(e),s.return=n,n.child=s,yn=n,Xe=null)):e=null,e===null)throw _a(n);return Yf(e)?n.lanes=32:n.lanes=536870912,null}var T=r.children;return r=r.fallback,u?(ba(),u=n.mode,T=Ul({mode:"hidden",children:T},u),r=is(r,u,s,null),T.return=n,r.return=n,T.sibling=r,n.child=T,r=n.child,r.memoizedState=ff(s),r.childLanes=hf(e,y,s),n.memoizedState=uf,ho(null,r)):(Ea(n),df(n,T))}var I=e.memoizedState;if(I!==null&&(T=I.dehydrated,T!==null)){if(h)n.flags&256?(Ea(n),n.flags&=-257,n=pf(e,n,s)):n.memoizedState!==null?(ba(),n.child=e.child,n.flags|=128,n=null):(ba(),T=r.fallback,u=n.mode,r=Ul({mode:"visible",children:r.children},u),T=is(T,u,s,null),T.flags|=2,r.return=n,T.return=n,r.sibling=T,n.child=r,us(n,e.child,null,s),r=n.child,r.memoizedState=ff(s),r.childLanes=hf(e,y,s),n.memoizedState=uf,n=ho(null,r));else if(Ea(n),Yf(T)){if(y=T.nextSibling&&T.nextSibling.dataset,y)var tt=y.dgst;y=tt,r=Error(a(419)),r.stack="",r.digest=y,to({value:r,source:null,stack:null}),n=pf(e,n,s)}else if(an||Vs(e,n,s,!1),y=(s&e.childLanes)!==0,an||y){if(y=Ve,y!==null&&(r=Ai(y,s),r!==0&&r!==I.retryLane))throw I.retryLane=r,ns(e,r),Gn(y,e,r),lf;qf(T)||Gl(),n=pf(e,n,s)}else qf(T)?(n.flags|=192,n.child=e.child,n=null):(e=I.treeContext,Xe=ci(T.nextSibling),yn=n,ye=!0,va=null,oi=!1,e!==null&&Vp(n,e),n=df(n,r.children),n.flags|=4096);return n}return u?(ba(),T=r.fallback,u=n.mode,I=e.child,tt=I.sibling,r=Hi(I,{mode:"hidden",children:r.children}),r.subtreeFlags=I.subtreeFlags&65011712,tt!==null?T=Hi(tt,T):(T=is(T,u,s,null),T.flags|=2),T.return=n,r.return=n,r.sibling=T,n.child=r,ho(null,r),r=n.child,T=e.child.memoizedState,T===null?T=ff(s):(u=T.cachePool,u!==null?(I=en._currentValue,u=u.parent!==I?{parent:I,pool:I}:u):u=Yp(),T={baseLanes:T.baseLanes|s,cachePool:u}),r.memoizedState=T,r.childLanes=hf(e,y,s),n.memoizedState=uf,ho(e.child,r)):(Ea(n),s=e.child,e=s.sibling,s=Hi(s,{mode:"visible",children:r.children}),s.return=n,s.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=s,n.memoizedState=null,s)}function df(e,n){return n=Ul({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ul(e,n){return e=Wn(22,e,null,n),e.lanes=0,e}function pf(e,n,s){return us(n,e.child,null,s),e=df(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function og(e,n,s){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Cu(e.return,n,s)}function mf(e,n,s,r,u,h){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:s,tailMode:u,treeForkCount:h}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=r,y.tail=s,y.tailMode=u,y.treeForkCount=h)}function lg(e,n,s){var r=n.pendingProps,u=r.revealOrder,h=r.tail;r=r.children;var y=$e.current,T=(y&2)!==0;if(T?(y=y&1|2,n.flags|=128):y&=1,yt($e,y),Mn(e,n,r,s),r=ye?$r:0,!T&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&og(e,s,n);else if(e.tag===19)og(e,s,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(s=n.child,u=null;s!==null;)e=s.alternate,e!==null&&yl(e)===null&&(u=s),s=s.sibling;s=u,s===null?(u=n.child,n.child=null):(u=s.sibling,s.sibling=null),mf(n,!1,u,s,h,r);break;case"backwards":case"unstable_legacy-backwards":for(s=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&yl(e)===null){n.child=u;break}e=u.sibling,u.sibling=s,s=u,u=e}mf(n,!0,s,null,h,r);break;case"together":mf(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Wi(e,n,s){if(e!==null&&(n.dependencies=e.dependencies),Ra|=n.lanes,(s&n.childLanes)===0)if(e!==null){if(Vs(e,n,s,!1),(s&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(a(153));if(n.child!==null){for(e=n.child,s=Hi(e,e.pendingProps),n.child=s,s.return=n;e.sibling!==null;)e=e.sibling,s=s.sibling=Hi(e,e.pendingProps),s.return=n;s.sibling=null}return n.child}function gf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&hl(e)))}function ay(e,n,s){switch(n.tag){case 3:Gt(n,n.stateNode.containerInfo),xa(n,en,e.memoizedState.cache),as();break;case 27:case 5:ie(n);break;case 4:Gt(n,n.stateNode.containerInfo);break;case 10:xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Hu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Ea(n),n.flags|=128,null):(s&n.child.childLanes)!==0?rg(e,n,s):(Ea(n),e=Wi(e,n,s),e!==null?e.sibling:null);Ea(n);break;case 19:var u=(e.flags&128)!==0;if(r=(s&n.childLanes)!==0,r||(Vs(e,n,s,!1),r=(s&n.childLanes)!==0),u){if(r)return lg(e,n,s);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),yt($e,$e.current),r)break;return null;case 22:return n.lanes=0,tg(e,n,s,n.pendingProps);case 24:xa(n,en,e.memoizedState.cache)}return Wi(e,n,s)}function cg(e,n,s){if(e!==null)if(e.memoizedProps!==n.pendingProps)an=!0;else{if(!gf(e,s)&&(n.flags&128)===0)return an=!1,ay(e,n,s);an=(e.flags&131072)!==0}else an=!1,ye&&(n.flags&1048576)!==0&&Gp(n,$r,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=ls(n.elementType),n.type=e,typeof e=="function")yu(e)?(r=hs(e,r),n.tag=1,n=ag(null,n,e,r,s)):(n.tag=0,n=cf(null,n,e,r,s));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Qm(null,n,e,r,s);break t}else if(u===P){n.tag=14,n=Jm(null,n,e,r,s);break t}}throw n=pt(e)||e,Error(a(306,n,""))}}return n;case 0:return cf(e,n,n.type,n.pendingProps,s);case 1:return r=n.type,u=hs(r,n.pendingProps),ag(e,n,r,u,s);case 3:t:{if(Gt(n,n.stateNode.containerInfo),e===null)throw Error(a(387));r=n.pendingProps;var h=n.memoizedState;u=h.element,zu(e,n),oo(n,r,null,s);var y=n.memoizedState;if(r=y.cache,xa(n,en,r),r!==h.cache&&wu(n,[en],s,!0),ro(),r=y.element,h.isDehydrated)if(h={element:r,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=h,n.memoizedState=h,n.flags&256){n=sg(e,n,r,s);break t}else if(r!==u){u=ai(Error(a(424)),n),to(u),n=sg(e,n,r,s);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=ci(e.firstChild),yn=n,ye=!0,va=null,oi=!0,s=tm(n,null,r,s),n.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(as(),r===u){n=Wi(e,n,s);break t}Mn(e,n,r,s)}n=n.child}return n;case 26:return Nl(e,n),e===null?(s=yv(n.type,null,n.pendingProps,null))?n.memoizedState=s:ye||(s=n.type,e=n.pendingProps,r=Yl(bt.current).createElement(s),r[Ke]=n,r[_n]=e,En(r,s,e),Dt(r),n.stateNode=r):n.memoizedState=yv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ie(n),e===null&&ye&&(r=n.stateNode=vv(n.type,n.pendingProps,bt.current),yn=n,oi=!0,u=Xe,Ua(n.type)?(Zf=u,Xe=ci(r.firstChild)):Xe=u),Mn(e,n,n.pendingProps.children,s),Nl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((u=r=Xe)&&(r=Oy(r,n.type,n.pendingProps,oi),r!==null?(n.stateNode=r,yn=n,Xe=ci(r.firstChild),oi=!1,u=!0):u=!1),u||_a(n)),ie(n),u=n.type,h=n.pendingProps,y=e!==null?e.memoizedProps:null,r=h.children,Xf(u,h)?r=null:y!==null&&Xf(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Vu(e,n,Zx,null,null,s),Co._currentValue=u),Nl(e,n),Mn(e,n,r,s),n.child;case 6:return e===null&&ye&&((e=s=Xe)&&(s=zy(s,n.pendingProps,oi),s!==null?(n.stateNode=s,yn=n,Xe=null,e=!0):e=!1),e||_a(n)),null;case 13:return rg(e,n,s);case 4:return Gt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=us(n,null,r,s):Mn(e,n,r,s),n.child;case 11:return Qm(e,n,n.type,n.pendingProps,s);case 7:return Mn(e,n,n.pendingProps,s),n.child;case 8:return Mn(e,n,n.pendingProps.children,s),n.child;case 12:return Mn(e,n,n.pendingProps.children,s),n.child;case 10:return r=n.pendingProps,xa(n,n.type,r.value),Mn(e,n,r.children,s),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,rs(n),u=Sn(u),r=r(u),n.flags|=1,Mn(e,n,r,s),n.child;case 14:return Jm(e,n,n.type,n.pendingProps,s);case 15:return $m(e,n,n.type,n.pendingProps,s);case 19:return lg(e,n,s);case 31:return iy(e,n,s);case 22:return tg(e,n,s,n.pendingProps);case 24:return rs(n),r=Sn(en),e===null?(u=Uu(),u===null&&(u=Ve,h=Du(),u.pooledCache=h,h.refCount++,h!==null&&(u.pooledCacheLanes|=s),u=h),n.memoizedState={parent:r,cache:u},Ou(n),xa(n,en,u)):((e.lanes&s)!==0&&(zu(e,n),oo(n,null,null,s),ro()),u=e.memoizedState,h=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),xa(n,en,r)):(r=h.cache,xa(n,en,r),r!==u.cache&&wu(n,[en],s,!0))),Mn(e,n,n.pendingProps.children,s),n.child;case 29:throw n.pendingProps}throw Error(a(156,n.tag))}function qi(e){e.flags|=4}function vf(e,n,s,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Pg())e.flags|=8192;else throw cs=gl,Lu}else e.flags&=-16777217}function ug(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Tv(n))if(Pg())e.flags|=8192;else throw cs=gl,Lu}function Ll(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?on():536870912,e.lanes|=n,tr|=n)}function po(e,n){if(!ye)switch(e.tailMode){case"hidden":n=e.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var r=null;s!==null;)s.alternate!==null&&(r=s),s=s.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function je(e){var n=e.alternate!==null&&e.alternate.child===e.child,s=0,r=0;if(n)for(var u=e.child;u!==null;)s|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)s|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=s,n}function sy(e,n,s){var r=n.pendingProps;switch(bu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return s=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ki(en),Ht(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(Gs(n)?qi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Au())),je(n),null;case 26:var u=n.type,h=n.memoizedState;return e===null?(qi(n),h!==null?(je(n),ug(n,h)):(je(n),vf(n,u,null,r,s))):h?h!==e.memoizedState?(qi(n),je(n),ug(n,h)):(je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&qi(n),je(n),vf(n,u,e,r,s)),null;case 27:if(Le(n),s=bt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(!r){if(n.stateNode===null)throw Error(a(166));return je(n),null}e=Q.current,Gs(n)?kp(n):(e=vv(u,r,s),n.stateNode=e,qi(n))}return je(n),null;case 5:if(Le(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(!r){if(n.stateNode===null)throw Error(a(166));return je(n),null}if(h=Q.current,Gs(n))kp(n);else{var y=Yl(bt.current);switch(h){case 1:h=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:h=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":h=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":h=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":h=y.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof r.is=="string"?y.createElement("select",{is:r.is}):y.createElement("select"),r.multiple?h.multiple=!0:r.size&&(h.size=r.size);break;default:h=typeof r.is=="string"?y.createElement(u,{is:r.is}):y.createElement(u)}}h[Ke]=n,h[_n]=r;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)h.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=h;t:switch(En(h,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&qi(n)}}return je(n),vf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,s),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&qi(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(a(166));if(e=bt.current,Gs(n)){if(e=n.stateNode,s=n.memoizedProps,r=null,u=yn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Ke]=n,e=!!(e.nodeValue===s||r!==null&&r.suppressHydrationWarning===!0||rv(e.nodeValue,s)),e||_a(n,!0)}else e=Yl(e).createTextNode(r),e[Ke]=n,n.stateNode=e}return je(n),null;case 31:if(s=n.memoizedState,e===null||e.memoizedState!==null){if(r=Gs(n),s!==null){if(e===null){if(!r)throw Error(a(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[Ke]=n}else as(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),e=!1}else s=Au(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return n.flags&256?(Yn(n),n):(Yn(n),null);if((n.flags&128)!==0)throw Error(a(558))}return je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Gs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(a(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(a(317));u[Ke]=n}else as(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=Au(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Yn(n),n):(Yn(n),null)}return Yn(n),(n.flags&128)!==0?(n.lanes=s,n):(s=r!==null,e=e!==null&&e.memoizedState!==null,s&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),h=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(h=r.memoizedState.cachePool.pool),h!==u&&(r.flags|=2048)),s!==e&&s&&(n.child.flags|=8192),Ll(n,n.updateQueue),je(n),null);case 4:return Ht(),e===null&&Ff(n.stateNode.containerInfo),je(n),null;case 10:return ki(n.type),je(n),null;case 19:if(nt($e),r=n.memoizedState,r===null)return je(n),null;if(u=(n.flags&128)!==0,h=r.rendering,h===null)if(u)po(r,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(h=yl(e),h!==null){for(n.flags|=128,po(r,!1),e=h.updateQueue,n.updateQueue=e,Ll(n,e),n.subtreeFlags=0,e=s,s=n.child;s!==null;)Ip(s,e),s=s.sibling;return yt($e,$e.current&1|2),ye&&Gi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&ht()>Il&&(n.flags|=128,u=!0,po(r,!1),n.lanes=4194304)}else{if(!u)if(e=yl(h),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Ll(n,e),po(r,!0),r.tail===null&&r.tailMode==="hidden"&&!h.alternate&&!ye)return je(n),null}else 2*ht()-r.renderingStartTime>Il&&s!==536870912&&(n.flags|=128,u=!0,po(r,!1),n.lanes=4194304);r.isBackwards?(h.sibling=n.child,n.child=h):(e=r.last,e!==null?e.sibling=h:n.child=h,r.last=h)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ht(),e.sibling=null,s=$e.current,yt($e,u?s&1|2:s&1),ye&&Gi(n,r.treeForkCount),e):(je(n),null);case 22:case 23:return Yn(n),Fu(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(s&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),s=n.updateQueue,s!==null&&Ll(n,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==s&&(n.flags|=2048),e!==null&&nt(os),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ki(en),je(n),null;case 25:return null;case 30:return null}throw Error(a(156,n.tag))}function ry(e,n){switch(bu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ki(en),Ht(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Le(n),null;case 31:if(n.memoizedState!==null){if(Yn(n),n.alternate===null)throw Error(a(340));as()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Yn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(a(340));as()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return nt($e),null;case 4:return Ht(),null;case 10:return ki(n.type),null;case 22:case 23:return Yn(n),Fu(),e!==null&&nt(os),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ki(en),null;case 25:return null;default:return null}}function fg(e,n){switch(bu(n),n.tag){case 3:ki(en),Ht();break;case 26:case 27:case 5:Le(n);break;case 4:Ht();break;case 31:n.memoizedState!==null&&Yn(n);break;case 13:Yn(n);break;case 19:nt($e);break;case 10:ki(n.type);break;case 22:case 23:Yn(n),Fu(),e!==null&&nt(os);break;case 24:ki(en)}}function mo(e,n){try{var s=n.updateQueue,r=s!==null?s.lastEffect:null;if(r!==null){var u=r.next;s=u;do{if((s.tag&e)===e){r=void 0;var h=s.create,y=s.inst;r=h(),y.destroy=r}s=s.next}while(s!==u)}}catch(T){Ue(n,n.return,T)}}function Ta(e,n,s){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var h=u.next;r=h;do{if((r.tag&e)===e){var y=r.inst,T=y.destroy;if(T!==void 0){y.destroy=void 0,u=n;var I=s,tt=T;try{tt()}catch(ft){Ue(u,I,ft)}}}r=r.next}while(r!==h)}}catch(ft){Ue(n,n.return,ft)}}function hg(e){var n=e.updateQueue;if(n!==null){var s=e.stateNode;try{nm(n,s)}catch(r){Ue(e,e.return,r)}}}function dg(e,n,s){s.props=hs(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(r){Ue(e,n,r)}}function go(e,n){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof s=="function"?e.refCleanup=s(r):s.current=r}}catch(u){Ue(e,n,u)}}function wi(e,n){var s=e.ref,r=e.refCleanup;if(s!==null)if(typeof r=="function")try{r()}catch(u){Ue(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(u){Ue(e,n,u)}else s.current=null}function pg(e){var n=e.type,s=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":s.autoFocus&&r.focus();break t;case"img":s.src?r.src=s.src:s.srcSet&&(r.srcset=s.srcSet)}}catch(u){Ue(e,e.return,u)}}function _f(e,n,s){try{var r=e.stateNode;Cy(r,e.type,s,n),r[_n]=n}catch(u){Ue(e,e.return,u)}}function mg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ua(e.type)||e.tag===4}function xf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||mg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ua(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function yf(e,n,s){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,n):(n=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,n.appendChild(e),s=s._reactRootContainer,s!=null||n.onclick!==null||(n.onclick=Ii));else if(r!==4&&(r===27&&Ua(e.type)&&(s=e.stateNode,n=null),e=e.child,e!==null))for(yf(e,n,s),e=e.sibling;e!==null;)yf(e,n,s),e=e.sibling}function Ol(e,n,s){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?s.insertBefore(e,n):s.appendChild(e);else if(r!==4&&(r===27&&Ua(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(Ol(e,n,s),e=e.sibling;e!==null;)Ol(e,n,s),e=e.sibling}function gg(e){var n=e.stateNode,s=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);En(n,r,s),n[Ke]=e,n[_n]=s}catch(h){Ue(e,e.return,h)}}var Yi=!1,sn=!1,Sf=!1,vg=typeof WeakSet=="function"?WeakSet:Set,pn=null;function oy(e,n){if(e=e.containerInfo,Vf=ec,e=wp(e),du(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var r=s.getSelection&&s.getSelection();if(r&&r.rangeCount!==0){s=r.anchorNode;var u=r.anchorOffset,h=r.focusNode;r=r.focusOffset;try{s.nodeType,h.nodeType}catch{s=null;break t}var y=0,T=-1,I=-1,tt=0,ft=0,vt=e,et=null;e:for(;;){for(var ot;vt!==s||u!==0&&vt.nodeType!==3||(T=y+u),vt!==h||r!==0&&vt.nodeType!==3||(I=y+r),vt.nodeType===3&&(y+=vt.nodeValue.length),(ot=vt.firstChild)!==null;)et=vt,vt=ot;for(;;){if(vt===e)break e;if(et===s&&++tt===u&&(T=y),et===h&&++ft===r&&(I=y),(ot=vt.nextSibling)!==null)break;vt=et,et=vt.parentNode}vt=ot}s=T===-1||I===-1?null:{start:T,end:I}}else s=null}s=s||{start:0,end:0}}else s=null;for(kf={focusedElem:e,selectionRange:s},ec=!1,pn=n;pn!==null;)if(n=pn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,pn=e;else for(;pn!==null;){switch(n=pn,h=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)u=e[s],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,s=n,u=h.memoizedProps,h=h.memoizedState,r=s.stateNode;try{var Ft=hs(s.type,u);e=r.getSnapshotBeforeUpdate(Ft,h),r.__reactInternalSnapshotBeforeUpdate=e}catch(Qt){Ue(s,s.return,Qt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,s=e.nodeType,s===9)Wf(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Wf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=n.sibling,e!==null){e.return=n.return,pn=e;break}pn=n.return}}function _g(e,n,s){var r=s.flags;switch(s.tag){case 0:case 11:case 15:Ki(e,s),r&4&&mo(5,s);break;case 1:if(Ki(e,s),r&4)if(e=s.stateNode,n===null)try{e.componentDidMount()}catch(y){Ue(s,s.return,y)}else{var u=hs(s.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Ue(s,s.return,y)}}r&64&&hg(s),r&512&&go(s,s.return);break;case 3:if(Ki(e,s),r&64&&(e=s.updateQueue,e!==null)){if(n=null,s.child!==null)switch(s.child.tag){case 27:case 5:n=s.child.stateNode;break;case 1:n=s.child.stateNode}try{nm(e,n)}catch(y){Ue(s,s.return,y)}}break;case 27:n===null&&r&4&&gg(s);case 26:case 5:Ki(e,s),n===null&&r&4&&pg(s),r&512&&go(s,s.return);break;case 12:Ki(e,s);break;case 31:Ki(e,s),r&4&&Sg(e,s);break;case 13:Ki(e,s),r&4&&Mg(e,s),r&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=gy.bind(null,s),Py(e,s))));break;case 22:if(r=s.memoizedState!==null||Yi,!r){n=n!==null&&n.memoizedState!==null||sn,u=Yi;var h=sn;Yi=r,(sn=n)&&!h?Qi(e,s,(s.subtreeFlags&8772)!==0):Ki(e,s),Yi=u,sn=h}break;case 30:break;default:Ki(e,s)}}function xg(e){var n=e.alternate;n!==null&&(e.alternate=null,xg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&st(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ye=null,Bn=!1;function Zi(e,n,s){for(s=s.child;s!==null;)yg(e,n,s),s=s.sibling}function yg(e,n,s){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(Zt,s)}catch{}switch(s.tag){case 26:sn||wi(s,n),Zi(e,n,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:sn||wi(s,n);var r=Ye,u=Bn;Ua(s.type)&&(Ye=s.stateNode,Bn=!1),Zi(e,n,s),To(s.stateNode),Ye=r,Bn=u;break;case 5:sn||wi(s,n);case 6:if(r=Ye,u=Bn,Ye=null,Zi(e,n,s),Ye=r,Bn=u,Ye!==null)if(Bn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(s.stateNode)}catch(h){Ue(s,n,h)}else try{Ye.removeChild(s.stateNode)}catch(h){Ue(s,n,h)}break;case 18:Ye!==null&&(Bn?(e=Ye,hv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),lr(e)):hv(Ye,s.stateNode));break;case 4:r=Ye,u=Bn,Ye=s.stateNode.containerInfo,Bn=!0,Zi(e,n,s),Ye=r,Bn=u;break;case 0:case 11:case 14:case 15:Ta(2,s,n),sn||Ta(4,s,n),Zi(e,n,s);break;case 1:sn||(wi(s,n),r=s.stateNode,typeof r.componentWillUnmount=="function"&&dg(s,n,r)),Zi(e,n,s);break;case 21:Zi(e,n,s);break;case 22:sn=(r=sn)||s.memoizedState!==null,Zi(e,n,s),sn=r;break;default:Zi(e,n,s)}}function Sg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{lr(e)}catch(s){Ue(n,n.return,s)}}}function Mg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{lr(e)}catch(s){Ue(n,n.return,s)}}function ly(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new vg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new vg),n;default:throw Error(a(435,e.tag))}}function zl(e,n){var s=ly(e);n.forEach(function(r){if(!s.has(r)){s.add(r);var u=vy.bind(null,e,r);r.then(u,u)}})}function In(e,n){var s=n.deletions;if(s!==null)for(var r=0;r<s.length;r++){var u=s[r],h=e,y=n,T=y;t:for(;T!==null;){switch(T.tag){case 27:if(Ua(T.type)){Ye=T.stateNode,Bn=!1;break t}break;case 5:Ye=T.stateNode,Bn=!1;break t;case 3:case 4:Ye=T.stateNode.containerInfo,Bn=!0;break t}T=T.return}if(Ye===null)throw Error(a(160));yg(h,y,u),Ye=null,Bn=!1,h=u.alternate,h!==null&&(h.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Eg(n,e),n=n.sibling}var _i=null;function Eg(e,n){var s=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:In(n,e),Fn(e),r&4&&(Ta(3,e,e.return),mo(3,e),Ta(5,e,e.return));break;case 1:In(n,e),Fn(e),r&512&&(sn||s===null||wi(s,s.return)),r&64&&Yi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?r:s.concat(r))));break;case 26:var u=_i;if(In(n,e),Fn(e),r&512&&(sn||s===null||wi(s,s.return)),r&4){var h=s!==null?s.memoizedState:null;if(r=e.memoizedState,s===null)if(r===null)if(e.stateNode===null){t:{r=e.type,s=e.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":h=u.getElementsByTagName("title")[0],(!h||h[q]||h[Ke]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=u.createElement(r),u.head.insertBefore(h,u.querySelector("head > title"))),En(h,r,s),h[Ke]=e,Dt(h),r=h;break t;case"link":var y=Ev("link","href",u).get(r+(s.href||""));if(y){for(var T=0;T<y.length;T++)if(h=y[T],h.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&h.getAttribute("rel")===(s.rel==null?null:s.rel)&&h.getAttribute("title")===(s.title==null?null:s.title)&&h.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){y.splice(T,1);break e}}h=u.createElement(r),En(h,r,s),u.head.appendChild(h);break;case"meta":if(y=Ev("meta","content",u).get(r+(s.content||""))){for(T=0;T<y.length;T++)if(h=y[T],h.getAttribute("content")===(s.content==null?null:""+s.content)&&h.getAttribute("name")===(s.name==null?null:s.name)&&h.getAttribute("property")===(s.property==null?null:s.property)&&h.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&h.getAttribute("charset")===(s.charSet==null?null:s.charSet)){y.splice(T,1);break e}}h=u.createElement(r),En(h,r,s),u.head.appendChild(h);break;default:throw Error(a(468,r))}h[Ke]=e,Dt(h),r=h}e.stateNode=r}else bv(u,e.type,e.stateNode);else e.stateNode=Mv(u,r,e.memoizedProps);else h!==r?(h===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):h.count--,r===null?bv(u,e.type,e.stateNode):Mv(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&_f(e,e.memoizedProps,s.memoizedProps)}break;case 27:In(n,e),Fn(e),r&512&&(sn||s===null||wi(s,s.return)),s!==null&&r&4&&_f(e,e.memoizedProps,s.memoizedProps);break;case 5:if(In(n,e),Fn(e),r&512&&(sn||s===null||wi(s,s.return)),e.flags&32){u=e.stateNode;try{Ns(u,"")}catch(Ft){Ue(e,e.return,Ft)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,_f(e,u,s!==null?s.memoizedProps:u)),r&1024&&(Sf=!0);break;case 6:if(In(n,e),Fn(e),r&4){if(e.stateNode===null)throw Error(a(162));r=e.memoizedProps,s=e.stateNode;try{s.nodeValue=r}catch(Ft){Ue(e,e.return,Ft)}}break;case 3:if(Ql=null,u=_i,_i=Zl(n.containerInfo),In(n,e),_i=u,Fn(e),r&4&&s!==null&&s.memoizedState.isDehydrated)try{lr(n.containerInfo)}catch(Ft){Ue(e,e.return,Ft)}Sf&&(Sf=!1,bg(e));break;case 4:r=_i,_i=Zl(e.stateNode.containerInfo),In(n,e),Fn(e),_i=r;break;case 12:In(n,e),Fn(e);break;case 31:In(n,e),Fn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,zl(e,r)));break;case 13:In(n,e),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Bl=ht()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,zl(e,r)));break;case 22:u=e.memoizedState!==null;var I=s!==null&&s.memoizedState!==null,tt=Yi,ft=sn;if(Yi=tt||u,sn=ft||I,In(n,e),sn=ft,Yi=tt,Fn(e),r&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(s===null||I||Yi||sn||ds(e)),s=null,n=e;;){if(n.tag===5||n.tag===26){if(s===null){I=s=n;try{if(h=I.stateNode,u)y=h.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{T=I.stateNode;var vt=I.memoizedProps.style,et=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;T.style.display=et==null||typeof et=="boolean"?"":(""+et).trim()}}catch(Ft){Ue(I,I.return,Ft)}}}else if(n.tag===6){if(s===null){I=n;try{I.stateNode.nodeValue=u?"":I.memoizedProps}catch(Ft){Ue(I,I.return,Ft)}}}else if(n.tag===18){if(s===null){I=n;try{var ot=I.stateNode;u?dv(ot,!0):dv(I.stateNode,!1)}catch(Ft){Ue(I,I.return,Ft)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;s===n&&(s=null),n=n.return}s===n&&(s=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(s=r.retryQueue,s!==null&&(r.retryQueue=null,zl(e,s))));break;case 19:In(n,e),Fn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,zl(e,r)));break;case 30:break;case 21:break;default:In(n,e),Fn(e)}}function Fn(e){var n=e.flags;if(n&2){try{for(var s,r=e.return;r!==null;){if(mg(r)){s=r;break}r=r.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var u=s.stateNode,h=xf(e);Ol(e,h,u);break;case 5:var y=s.stateNode;s.flags&32&&(Ns(y,""),s.flags&=-33);var T=xf(e);Ol(e,T,y);break;case 3:case 4:var I=s.stateNode.containerInfo,tt=xf(e);yf(e,tt,I);break;default:throw Error(a(161))}}catch(ft){Ue(e,e.return,ft)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function bg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;bg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ki(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)_g(e,n.alternate,n),n=n.sibling}function ds(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ta(4,n,n.return),ds(n);break;case 1:wi(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&dg(n,n.return,s),ds(n);break;case 27:To(n.stateNode);case 26:case 5:wi(n,n.return),ds(n);break;case 22:n.memoizedState===null&&ds(n);break;case 30:ds(n);break;default:ds(n)}e=e.sibling}}function Qi(e,n,s){for(s=s&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,h=n,y=h.flags;switch(h.tag){case 0:case 11:case 15:Qi(u,h,s),mo(4,h);break;case 1:if(Qi(u,h,s),r=h,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(tt){Ue(r,r.return,tt)}if(r=h,u=r.updateQueue,u!==null){var T=r.stateNode;try{var I=u.shared.hiddenCallbacks;if(I!==null)for(u.shared.hiddenCallbacks=null,u=0;u<I.length;u++)em(I[u],T)}catch(tt){Ue(r,r.return,tt)}}s&&y&64&&hg(h),go(h,h.return);break;case 27:gg(h);case 26:case 5:Qi(u,h,s),s&&r===null&&y&4&&pg(h),go(h,h.return);break;case 12:Qi(u,h,s);break;case 31:Qi(u,h,s),s&&y&4&&Sg(u,h);break;case 13:Qi(u,h,s),s&&y&4&&Mg(u,h);break;case 22:h.memoizedState===null&&Qi(u,h,s),go(h,h.return);break;case 30:break;default:Qi(u,h,s)}n=n.sibling}}function Mf(e,n){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&eo(s))}function Ef(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&eo(e))}function xi(e,n,s,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Tg(e,n,s,r),n=n.sibling}function Tg(e,n,s,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:xi(e,n,s,r),u&2048&&mo(9,n);break;case 1:xi(e,n,s,r);break;case 3:xi(e,n,s,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&eo(e)));break;case 12:if(u&2048){xi(e,n,s,r),e=n.stateNode;try{var h=n.memoizedProps,y=h.id,T=h.onPostCommit;typeof T=="function"&&T(y,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Ue(n,n.return,I)}}else xi(e,n,s,r);break;case 31:xi(e,n,s,r);break;case 13:xi(e,n,s,r);break;case 23:break;case 22:h=n.stateNode,y=n.alternate,n.memoizedState!==null?h._visibility&2?xi(e,n,s,r):vo(e,n):h._visibility&2?xi(e,n,s,r):(h._visibility|=2,Qs(e,n,s,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Mf(y,n);break;case 24:xi(e,n,s,r),u&2048&&Ef(n.alternate,n);break;default:xi(e,n,s,r)}}function Qs(e,n,s,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var h=e,y=n,T=s,I=r,tt=y.flags;switch(y.tag){case 0:case 11:case 15:Qs(h,y,T,I,u),mo(8,y);break;case 23:break;case 22:var ft=y.stateNode;y.memoizedState!==null?ft._visibility&2?Qs(h,y,T,I,u):vo(h,y):(ft._visibility|=2,Qs(h,y,T,I,u)),u&&tt&2048&&Mf(y.alternate,y);break;case 24:Qs(h,y,T,I,u),u&&tt&2048&&Ef(y.alternate,y);break;default:Qs(h,y,T,I,u)}n=n.sibling}}function vo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var s=e,r=n,u=r.flags;switch(r.tag){case 22:vo(s,r),u&2048&&Mf(r.alternate,r);break;case 24:vo(s,r),u&2048&&Ef(r.alternate,r);break;default:vo(s,r)}n=n.sibling}}var _o=8192;function Js(e,n,s){if(e.subtreeFlags&_o)for(e=e.child;e!==null;)Ag(e,n,s),e=e.sibling}function Ag(e,n,s){switch(e.tag){case 26:Js(e,n,s),e.flags&_o&&e.memoizedState!==null&&Yy(s,_i,e.memoizedState,e.memoizedProps);break;case 5:Js(e,n,s);break;case 3:case 4:var r=_i;_i=Zl(e.stateNode.containerInfo),Js(e,n,s),_i=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=_o,_o=16777216,Js(e,n,s),_o=r):Js(e,n,s));break;default:Js(e,n,s)}}function Rg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function xo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var r=n[s];pn=r,wg(r,e)}Rg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Cg(e),e=e.sibling}function Cg(e){switch(e.tag){case 0:case 11:case 15:xo(e),e.flags&2048&&Ta(9,e,e.return);break;case 3:xo(e);break;case 12:xo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Pl(e)):xo(e);break;default:xo(e)}}function Pl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var s=0;s<n.length;s++){var r=n[s];pn=r,wg(r,e)}Rg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ta(8,n,n.return),Pl(n);break;case 22:s=n.stateNode,s._visibility&2&&(s._visibility&=-3,Pl(n));break;default:Pl(n)}e=e.sibling}}function wg(e,n){for(;pn!==null;){var s=pn;switch(s.tag){case 0:case 11:case 15:Ta(8,s,n);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var r=s.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:eo(s.memoizedState.cache)}if(r=s.child,r!==null)r.return=s,pn=r;else t:for(s=e;pn!==null;){r=pn;var u=r.sibling,h=r.return;if(xg(r),r===s){pn=null;break t}if(u!==null){u.return=h,pn=u;break t}pn=h}}}var cy={getCacheForType:function(e){var n=Sn(en),s=n.data.get(e);return s===void 0&&(s=e(),n.data.set(e,s)),s},cacheSignal:function(){return Sn(en).controller.signal}},uy=typeof WeakMap=="function"?WeakMap:Map,Re=0,Ve=null,he=null,ve=0,Ne=0,Zn=null,Aa=!1,$s=!1,bf=!1,Ji=0,Je=0,Ra=0,ps=0,Tf=0,Kn=0,tr=0,yo=null,Hn=null,Af=!1,Bl=0,Dg=0,Il=1/0,Fl=null,Ca=null,cn=0,wa=null,er=null,$i=0,Rf=0,Cf=null,Ng=null,So=0,wf=null;function Qn(){return(Re&2)!==0&&ve!==0?ve&-ve:B.T!==null?zf():Vr()}function Ug(){if(Kn===0)if((ve&536870912)===0||ye){var e=lt;lt<<=1,(lt&3932160)===0&&(lt=262144),Kn=e}else Kn=536870912;return e=qn.current,e!==null&&(e.flags|=32),Kn}function Gn(e,n,s){(e===Ve&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(nr(e,0),Da(e,ve,Kn,!1)),vn(e,s),((Re&2)===0||e!==Ve)&&(e===Ve&&((Re&2)===0&&(ps|=s),Je===4&&Da(e,ve,Kn,!1)),Di(e))}function Lg(e,n,s){if((Re&6)!==0)throw Error(a(327));var r=!s&&(n&127)===0&&(n&e.expiredLanes)===0||te(e,n),u=r?dy(e,n):Nf(e,n,!0),h=r;do{if(u===0){$s&&!r&&Da(e,n,0,!1);break}else{if(s=e.current.alternate,h&&!fy(s)){u=Nf(e,n,!1),h=!1;continue}if(u===2){if(h=n,e.errorRecoveryDisabledLanes&h)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var T=e;u=yo;var I=T.current.memoizedState.isDehydrated;if(I&&(nr(T,y).flags|=256),y=Nf(T,y,!1),y!==2){if(bf&&!I){T.errorRecoveryDisabledLanes|=h,ps|=h,u=4;break t}h=Hn,Hn=u,h!==null&&(Hn===null?Hn=h:Hn.push.apply(Hn,h))}u=y}if(h=!1,u!==2)continue}}if(u===1){nr(e,0),Da(e,n,0,!0);break}t:{switch(r=e,h=u,h){case 0:case 1:throw Error(a(345));case 4:if((n&4194048)!==n)break;case 6:Da(r,n,Kn,!Aa);break t;case 2:Hn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((n&62914560)===n&&(u=Bl+300-ht(),10<u)){if(Da(r,n,Kn,!Aa),Ut(r,0,!0)!==0)break t;$i=n,r.timeoutHandle=uv(Og.bind(null,r,s,Hn,Fl,Af,n,Kn,ps,tr,Aa,h,"Throttled",-0,0),u);break t}Og(r,s,Hn,Fl,Af,n,Kn,ps,tr,Aa,h,null,-0,0)}}break}while(!0);Di(e)}function Og(e,n,s,r,u,h,y,T,I,tt,ft,vt,et,ot){if(e.timeoutHandle=-1,vt=n.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},Ag(n,h,vt);var Ft=(h&62914560)===h?Bl-ht():(h&4194048)===h?Dg-ht():0;if(Ft=Zy(vt,Ft),Ft!==null){$i=h,e.cancelPendingCommit=Ft(Vg.bind(null,e,n,h,s,r,u,y,T,I,ft,vt,null,et,ot)),Da(e,h,y,!tt);return}}Vg(e,n,h,s,r,u,y,T,I)}function fy(e){for(var n=e;;){var s=n.tag;if((s===0||s===11||s===15)&&n.flags&16384&&(s=n.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var r=0;r<s.length;r++){var u=s[r],h=u.getSnapshot;u=u.value;try{if(!jn(h(),u))return!1}catch{return!1}}if(s=n.child,n.subtreeFlags&16384&&s!==null)s.return=n,n=s;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Da(e,n,s,r){n&=~Tf,n&=~ps,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var h=31-$t(u),y=1<<h;r[h]=-1,u&=~y}s!==0&&Hr(e,s,n)}function Hl(){return(Re&6)===0?(Mo(0),!1):!0}function Df(){if(he!==null){if(Ne===0)var e=he.return;else e=he,Vi=ss=null,ju(e),Ws=null,io=0,e=he;for(;e!==null;)fg(e.alternate,e),e=e.return;he=null}}function nr(e,n){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,Ny(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),$i=0,Df(),Ve=e,he=s=Hi(e.current,null),ve=n,Ne=0,Zn=null,Aa=!1,$s=te(e,n),bf=!1,tr=Kn=Tf=ps=Ra=Je=0,Hn=yo=null,Af=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-$t(r),h=1<<u;n|=e[u],r&=~h}return Ji=n,ol(),s}function zg(e,n){re=null,B.H=fo,n===js||n===ml?(n=Qp(),Ne=3):n===Lu?(n=Qp(),Ne=4):Ne=n===lf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Zn=n,he===null&&(Je=1,wl(e,ai(n,e.current)))}function Pg(){var e=qn.current;return e===null?!0:(ve&4194048)===ve?li===null:(ve&62914560)===ve||(ve&536870912)!==0?e===li:!1}function Bg(){var e=B.H;return B.H=fo,e===null?fo:e}function Ig(){var e=B.A;return B.A=cy,e}function Gl(){Je=4,Aa||(ve&4194048)!==ve&&qn.current!==null||($s=!0),(Ra&134217727)===0&&(ps&134217727)===0||Ve===null||Da(Ve,ve,Kn,!1)}function Nf(e,n,s){var r=Re;Re|=2;var u=Bg(),h=Ig();(Ve!==e||ve!==n)&&(Fl=null,nr(e,n)),n=!1;var y=Je;t:do try{if(Ne!==0&&he!==null){var T=he,I=Zn;switch(Ne){case 8:Df(),y=6;break t;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var tt=Ne;if(Ne=0,Zn=null,ir(e,T,I,tt),s&&$s){y=0;break t}break;default:tt=Ne,Ne=0,Zn=null,ir(e,T,I,tt)}}hy(),y=Je;break}catch(ft){zg(e,ft)}while(!0);return n&&e.shellSuspendCounter++,Vi=ss=null,Re=r,B.H=u,B.A=h,he===null&&(Ve=null,ve=0,ol()),y}function hy(){for(;he!==null;)Fg(he)}function dy(e,n){var s=Re;Re|=2;var r=Bg(),u=Ig();Ve!==e||ve!==n?(Fl=null,Il=ht()+500,nr(e,n)):$s=te(e,n);t:do try{if(Ne!==0&&he!==null){n=he;var h=Zn;e:switch(Ne){case 1:Ne=0,Zn=null,ir(e,n,h,1);break;case 2:case 9:if(Zp(h)){Ne=0,Zn=null,Hg(n);break}n=function(){Ne!==2&&Ne!==9||Ve!==e||(Ne=7),Di(e)},h.then(n,n);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:Zp(h)?(Ne=0,Zn=null,Hg(n)):(Ne=0,Zn=null,ir(e,n,h,7));break;case 5:var y=null;switch(he.tag){case 26:y=he.memoizedState;case 5:case 27:var T=he;if(y?Tv(y):T.stateNode.complete){Ne=0,Zn=null;var I=T.sibling;if(I!==null)he=I;else{var tt=T.return;tt!==null?(he=tt,Vl(tt)):he=null}break e}}Ne=0,Zn=null,ir(e,n,h,5);break;case 6:Ne=0,Zn=null,ir(e,n,h,6);break;case 8:Df(),Je=6;break t;default:throw Error(a(462))}}py();break}catch(ft){zg(e,ft)}while(!0);return Vi=ss=null,B.H=r,B.A=u,Re=s,he!==null?0:(Ve=null,ve=0,ol(),Je)}function py(){for(;he!==null&&!A();)Fg(he)}function Fg(e){var n=cg(e.alternate,e,Ji);e.memoizedProps=e.pendingProps,n===null?Vl(e):he=n}function Hg(e){var n=e,s=n.alternate;switch(n.tag){case 15:case 0:n=ig(s,n,n.pendingProps,n.type,void 0,ve);break;case 11:n=ig(s,n,n.pendingProps,n.type.render,n.ref,ve);break;case 5:ju(n);default:fg(s,n),n=he=Ip(n,Ji),n=cg(s,n,Ji)}e.memoizedProps=e.pendingProps,n===null?Vl(e):he=n}function ir(e,n,s,r){Vi=ss=null,ju(n),Ws=null,io=0;var u=n.return;try{if(ny(e,u,n,s,ve)){Je=1,wl(e,ai(s,e.current)),he=null;return}}catch(h){if(u!==null)throw he=u,h;Je=1,wl(e,ai(s,e.current)),he=null;return}n.flags&32768?(ye||r===1?e=!0:$s||(ve&536870912)!==0?e=!1:(Aa=e=!0,(r===2||r===9||r===3||r===6)&&(r=qn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Gg(n,e)):Vl(n)}function Vl(e){var n=e;do{if((n.flags&32768)!==0){Gg(n,Aa);return}e=n.return;var s=sy(n.alternate,n,Ji);if(s!==null){he=s;return}if(n=n.sibling,n!==null){he=n;return}he=n=e}while(n!==null);Je===0&&(Je=5)}function Gg(e,n){do{var s=ry(e.alternate,e);if(s!==null){s.flags&=32767,he=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!n&&(e=e.sibling,e!==null)){he=e;return}he=e=s}while(e!==null);Je=6,he=null}function Vg(e,n,s,r,u,h,y,T,I){e.cancelPendingCommit=null;do kl();while(cn!==0);if((Re&6)!==0)throw Error(a(327));if(n!==null){if(n===e.current)throw Error(a(177));if(h=n.lanes|n.childLanes,h|=_u,pi(e,s,h,y,T,I),e===Ve&&(he=Ve=null,ve=0),er=n,wa=e,$i=s,Rf=h,Cf=u,Ng=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,_y(Nt,function(){return qg(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=B.T,B.T=null,u=k.p,k.p=2,y=Re,Re|=4;try{oy(e,n,s)}finally{Re=y,k.p=u,B.T=r}}cn=1,kg(),Xg(),jg()}}function kg(){if(cn===1){cn=0;var e=wa,n=er,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var r=k.p;k.p=2;var u=Re;Re|=4;try{Eg(n,e);var h=kf,y=wp(e.containerInfo),T=h.focusedElem,I=h.selectionRange;if(y!==T&&T&&T.ownerDocument&&Cp(T.ownerDocument.documentElement,T)){if(I!==null&&du(T)){var tt=I.start,ft=I.end;if(ft===void 0&&(ft=tt),"selectionStart"in T)T.selectionStart=tt,T.selectionEnd=Math.min(ft,T.value.length);else{var vt=T.ownerDocument||document,et=vt&&vt.defaultView||window;if(et.getSelection){var ot=et.getSelection(),Ft=T.textContent.length,Qt=Math.min(I.start,Ft),Ie=I.end===void 0?Qt:Math.min(I.end,Ft);!ot.extend&&Qt>Ie&&(y=Ie,Ie=Qt,Qt=y);var K=Rp(T,Qt),G=Rp(T,Ie);if(K&&G&&(ot.rangeCount!==1||ot.anchorNode!==K.node||ot.anchorOffset!==K.offset||ot.focusNode!==G.node||ot.focusOffset!==G.offset)){var $=vt.createRange();$.setStart(K.node,K.offset),ot.removeAllRanges(),Qt>Ie?(ot.addRange($),ot.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),ot.addRange($))}}}}for(vt=[],ot=T;ot=ot.parentNode;)ot.nodeType===1&&vt.push({element:ot,left:ot.scrollLeft,top:ot.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<vt.length;T++){var dt=vt[T];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}ec=!!Vf,kf=Vf=null}finally{Re=u,k.p=r,B.T=s}}e.current=n,cn=2}}function Xg(){if(cn===2){cn=0;var e=wa,n=er,s=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var r=k.p;k.p=2;var u=Re;Re|=4;try{_g(e,n.alternate,n)}finally{Re=u,k.p=r,B.T=s}}cn=3}}function jg(){if(cn===4||cn===3){cn=0,it();var e=wa,n=er,s=$i,r=Ng;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,er=wa=null,Wg(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ca=null),Ds(s),n=n.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(Zt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=B.T,u=k.p,k.p=2,B.T=null;try{for(var h=e.onRecoverableError,y=0;y<r.length;y++){var T=r[y];h(T.value,{componentStack:T.stack})}}finally{B.T=n,k.p=u}}($i&3)!==0&&kl(),Di(e),u=e.pendingLanes,(s&261930)!==0&&(u&42)!==0?e===wf?So++:(So=0,wf=e):So=0,Mo(0)}}function Wg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,eo(n)))}function kl(){return kg(),Xg(),jg(),qg()}function qg(){if(cn!==5)return!1;var e=wa,n=Rf;Rf=0;var s=Ds($i),r=B.T,u=k.p;try{k.p=32>s?32:s,B.T=null,s=Cf,Cf=null;var h=wa,y=$i;if(cn=0,er=wa=null,$i=0,(Re&6)!==0)throw Error(a(331));var T=Re;if(Re|=4,Cg(h.current),Tg(h,h.current,y,s),Re=T,Mo(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(Zt,h)}catch{}return!0}finally{k.p=u,B.T=r,Wg(e,n)}}function Yg(e,n,s){n=ai(s,n),n=of(e.stateNode,n,2),e=Ma(e,n,2),e!==null&&(vn(e,2),Di(e))}function Ue(e,n,s){if(e.tag===3)Yg(e,e,s);else for(;n!==null;){if(n.tag===3){Yg(n,e,s);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ca===null||!Ca.has(r))){e=ai(s,e),s=Zm(2),r=Ma(n,s,2),r!==null&&(Km(s,r,n,e),vn(r,2),Di(r));break}}n=n.return}}function Uf(e,n,s){var r=e.pingCache;if(r===null){r=e.pingCache=new uy;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(s)||(bf=!0,u.add(s),e=my.bind(null,e,n,s),n.then(e,e))}function my(e,n,s){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,Ve===e&&(ve&s)===s&&(Je===4||Je===3&&(ve&62914560)===ve&&300>ht()-Bl?(Re&2)===0&&nr(e,0):Tf|=s,tr===ve&&(tr=0)),Di(e)}function Zg(e,n){n===0&&(n=on()),e=ns(e,n),e!==null&&(vn(e,n),Di(e))}function gy(e){var n=e.memoizedState,s=0;n!==null&&(s=n.retryLane),Zg(e,s)}function vy(e,n){var s=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(s=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(n),Zg(e,s)}function _y(e,n){return Yt(e,n)}var Xl=null,ar=null,Lf=!1,jl=!1,Of=!1,Na=0;function Di(e){e!==ar&&e.next===null&&(ar===null?Xl=ar=e:ar=ar.next=e),jl=!0,Lf||(Lf=!0,yy())}function Mo(e,n){if(!Of&&jl){Of=!0;do for(var s=!1,r=Xl;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var h=0;else{var y=r.suspendedLanes,T=r.pingedLanes;h=(1<<31-$t(42|e)+1)-1,h&=u&~(y&~T),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(s=!0,$g(r,h))}else h=ve,h=Ut(r,r===Ve?h:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(h&3)===0||te(r,h)||(s=!0,$g(r,h));r=r.next}while(s);Of=!1}}function xy(){Kg()}function Kg(){jl=Lf=!1;var e=0;Na!==0&&Dy()&&(e=Na);for(var n=ht(),s=null,r=Xl;r!==null;){var u=r.next,h=Qg(r,n);h===0?(r.next=null,s===null?Xl=u:s.next=u,u===null&&(ar=s)):(s=r,(e!==0||(h&3)!==0)&&(jl=!0)),r=u}cn!==0&&cn!==5||Mo(e),Na!==0&&(Na=0)}function Qg(e,n){for(var s=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var y=31-$t(h),T=1<<y,I=u[y];I===-1?((T&s)===0||(T&r)!==0)&&(u[y]=qe(T,n)):I<=n&&(e.expiredLanes|=T),h&=~T}if(n=Ve,s=ve,s=Ut(e,e===n?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,s===0||e===n&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&O(r),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||te(e,s)){if(n=s&-s,n===e.callbackPriority)return n;switch(r!==null&&O(r),Ds(s)){case 2:case 8:s=jt;break;case 32:s=Nt;break;case 268435456:s=ge;break;default:s=Nt}return r=Jg.bind(null,e),s=Yt(s,r),e.callbackPriority=n,e.callbackNode=s,n}return r!==null&&r!==null&&O(r),e.callbackPriority=2,e.callbackNode=null,2}function Jg(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(kl()&&e.callbackNode!==s)return null;var r=ve;return r=Ut(e,e===Ve?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Lg(e,r,n),Qg(e,ht()),e.callbackNode!=null&&e.callbackNode===s?Jg.bind(null,e):null)}function $g(e,n){if(kl())return null;Lg(e,n,!0)}function yy(){Uy(function(){(Re&6)!==0?Yt(gt,xy):Kg()})}function zf(){if(Na===0){var e=ks;e===0&&(e=Rt,Rt<<=1,(Rt&261888)===0&&(Rt=256)),Na=e}return Na}function tv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$o(""+e)}function ev(e,n){var s=n.ownerDocument.createElement("input");return s.name=n.name,s.value=n.value,e.id&&s.setAttribute("form",e.id),n.parentNode.insertBefore(s,n),e=new FormData(e),s.parentNode.removeChild(s),e}function Sy(e,n,s,r,u){if(n==="submit"&&s&&s.stateNode===u){var h=tv((u[_n]||null).action),y=r.submitter;y&&(n=(n=y[_n]||null)?tv(n.formAction):y.getAttribute("formAction"),n!==null&&(h=n,y=null));var T=new il("action","action",null,r,u);e.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Na!==0){var I=y?ev(u,y):new FormData(u);tf(s,{pending:!0,data:I,method:u.method,action:h},null,I)}}else typeof h=="function"&&(T.preventDefault(),I=y?ev(u,y):new FormData(u),tf(s,{pending:!0,data:I,method:u.method,action:h},h,I))},currentTarget:u}]})}}for(var Pf=0;Pf<vu.length;Pf++){var Bf=vu[Pf],My=Bf.toLowerCase(),Ey=Bf[0].toUpperCase()+Bf.slice(1);vi(My,"on"+Ey)}vi(Up,"onAnimationEnd"),vi(Lp,"onAnimationIteration"),vi(Op,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(Fx,"onTransitionRun"),vi(Hx,"onTransitionStart"),vi(Gx,"onTransitionCancel"),vi(zp,"onTransitionEnd"),It("onMouseEnter",["mouseout","mouseover"]),It("onMouseLeave",["mouseout","mouseover"]),It("onPointerEnter",["pointerout","pointerover"]),It("onPointerLeave",["pointerout","pointerover"]),Jt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Jt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Jt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Jt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Jt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),by=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eo));function nv(e,n){n=(n&4)!==0;for(var s=0;s<e.length;s++){var r=e[s],u=r.event;r=r.listeners;t:{var h=void 0;if(n)for(var y=r.length-1;0<=y;y--){var T=r[y],I=T.instance,tt=T.currentTarget;if(T=T.listener,I!==h&&u.isPropagationStopped())break t;h=T,u.currentTarget=tt;try{h(u)}catch(ft){rl(ft)}u.currentTarget=null,h=I}else for(y=0;y<r.length;y++){if(T=r[y],I=T.instance,tt=T.currentTarget,T=T.listener,I!==h&&u.isPropagationStopped())break t;h=T,u.currentTarget=tt;try{h(u)}catch(ft){rl(ft)}u.currentTarget=null,h=I}}}}function de(e,n){var s=n[kr];s===void 0&&(s=n[kr]=new Set);var r=e+"__bubble";s.has(r)||(iv(n,e,2,!1),s.add(r))}function If(e,n,s){var r=0;n&&(r|=4),iv(s,e,r,n)}var Wl="_reactListening"+Math.random().toString(36).slice(2);function Ff(e){if(!e[Wl]){e[Wl]=!0,Vt.forEach(function(s){s!=="selectionchange"&&(by.has(s)||If(s,!1,e),If(s,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wl]||(n[Wl]=!0,If("selectionchange",!1,n))}}function iv(e,n,s,r){switch(Uv(n)){case 2:var u=Jy;break;case 8:u=$y;break;default:u=th}s=u.bind(null,n,s,e),u=void 0,!au||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,s,{capture:!0,passive:u}):e.addEventListener(n,s,!0):u!==void 0?e.addEventListener(n,s,{passive:u}):e.addEventListener(n,s,!1)}function Hf(e,n,s,r,u){var h=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var y=r.tag;if(y===3||y===4){var T=r.stateNode.containerInfo;if(T===u)break;if(y===4)for(y=r.return;y!==null;){var I=y.tag;if((I===3||I===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;T!==null;){if(y=at(T),y===null)return;if(I=y.tag,I===5||I===6||I===26||I===27){r=h=y;continue t}T=T.parentNode}}r=r.return}lp(function(){var tt=h,ft=nu(s),vt=[];t:{var et=Pp.get(e);if(et!==void 0){var ot=il,Ft=e;switch(e){case"keypress":if(el(s)===0)break t;case"keydown":case"keyup":ot=vx;break;case"focusin":Ft="focus",ot=lu;break;case"focusout":Ft="blur",ot=lu;break;case"beforeblur":case"afterblur":ot=lu;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ot=fp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ot=sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ot=yx;break;case Up:case Lp:case Op:ot=lx;break;case zp:ot=Mx;break;case"scroll":case"scrollend":ot=ix;break;case"wheel":ot=bx;break;case"copy":case"cut":case"paste":ot=ux;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ot=dp;break;case"toggle":case"beforetoggle":ot=Ax}var Qt=(n&4)!==0,Ie=!Qt&&(e==="scroll"||e==="scrollend"),K=Qt?et!==null?et+"Capture":null:et;Qt=[];for(var G=tt,$;G!==null;){var dt=G;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||K===null||(dt=Xr(G,K),dt!=null&&Qt.push(bo(G,dt,$))),Ie)break;G=G.return}0<Qt.length&&(et=new ot(et,Ft,null,s,ft),vt.push({event:et,listeners:Qt}))}}if((n&7)===0){t:{if(et=e==="mouseover"||e==="pointerover",ot=e==="mouseout"||e==="pointerout",et&&s!==eu&&(Ft=s.relatedTarget||s.fromElement)&&(at(Ft)||Ft[Pi]))break t;if((ot||et)&&(et=ft.window===ft?ft:(et=ft.ownerDocument)?et.defaultView||et.parentWindow:window,ot?(Ft=s.relatedTarget||s.toElement,ot=tt,Ft=Ft?at(Ft):null,Ft!==null&&(Ie=c(Ft),Qt=Ft.tag,Ft!==Ie||Qt!==5&&Qt!==27&&Qt!==6)&&(Ft=null)):(ot=null,Ft=tt),ot!==Ft)){if(Qt=fp,dt="onMouseLeave",K="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=dp,dt="onPointerLeave",K="onPointerEnter",G="pointer"),Ie=ot==null?et:Tt(ot),$=Ft==null?et:Tt(Ft),et=new Qt(dt,G+"leave",ot,s,ft),et.target=Ie,et.relatedTarget=$,dt=null,at(ft)===tt&&(Qt=new Qt(K,G+"enter",Ft,s,ft),Qt.target=$,Qt.relatedTarget=Ie,dt=Qt),Ie=dt,ot&&Ft)e:{for(Qt=Ty,K=ot,G=Ft,$=0,dt=K;dt;dt=Qt(dt))$++;dt=0;for(var qt=G;qt;qt=Qt(qt))dt++;for(;0<$-dt;)K=Qt(K),$--;for(;0<dt-$;)G=Qt(G),dt--;for(;$--;){if(K===G||G!==null&&K===G.alternate){Qt=K;break e}K=Qt(K),G=Qt(G)}Qt=null}else Qt=null;ot!==null&&av(vt,et,ot,Qt,!1),Ft!==null&&Ie!==null&&av(vt,Ie,Ft,Qt,!0)}}t:{if(et=tt?Tt(tt):window,ot=et.nodeName&&et.nodeName.toLowerCase(),ot==="select"||ot==="input"&&et.type==="file")var Te=Sp;else if(xp(et))if(Mp)Te=Px;else{Te=Ox;var Xt=Lx}else ot=et.nodeName,!ot||ot.toLowerCase()!=="input"||et.type!=="checkbox"&&et.type!=="radio"?tt&&tu(tt.elementType)&&(Te=Sp):Te=zx;if(Te&&(Te=Te(e,tt))){yp(vt,Te,s,ft);break t}Xt&&Xt(e,et,tt),e==="focusout"&&tt&&et.type==="number"&&tt.memoizedProps.value!=null&&ni(et,"number",et.value)}switch(Xt=tt?Tt(tt):window,e){case"focusin":(xp(Xt)||Xt.contentEditable==="true")&&(zs=Xt,pu=tt,Jr=null);break;case"focusout":Jr=pu=zs=null;break;case"mousedown":mu=!0;break;case"contextmenu":case"mouseup":case"dragend":mu=!1,Dp(vt,s,ft);break;case"selectionchange":if(Ix)break;case"keydown":case"keyup":Dp(vt,s,ft)}var oe;if(uu)t:{switch(e){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Os?vp(e,s)&&(_e="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(_e="onCompositionStart");_e&&(pp&&s.locale!=="ko"&&(Os||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Os&&(oe=cp()):(ma=ft,su="value"in ma?ma.value:ma.textContent,Os=!0)),Xt=ql(tt,_e),0<Xt.length&&(_e=new hp(_e,e,null,s,ft),vt.push({event:_e,listeners:Xt}),oe?_e.data=oe:(oe=_p(s),oe!==null&&(_e.data=oe)))),(oe=Cx?wx(e,s):Dx(e,s))&&(_e=ql(tt,"onBeforeInput"),0<_e.length&&(Xt=new hp("onBeforeInput","beforeinput",null,s,ft),vt.push({event:Xt,listeners:_e}),Xt.data=oe)),Sy(vt,e,tt,s,ft)}nv(vt,n)})}function bo(e,n,s){return{instance:e,listener:n,currentTarget:s}}function ql(e,n){for(var s=n+"Capture",r=[];e!==null;){var u=e,h=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||h===null||(u=Xr(e,s),u!=null&&r.unshift(bo(e,u,h)),u=Xr(e,n),u!=null&&r.push(bo(e,u,h))),e.tag===3)return r;e=e.return}return[]}function Ty(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function av(e,n,s,r,u){for(var h=n._reactName,y=[];s!==null&&s!==r;){var T=s,I=T.alternate,tt=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||tt===null||(I=tt,u?(tt=Xr(s,h),tt!=null&&y.unshift(bo(s,tt,I))):u||(tt=Xr(s,h),tt!=null&&y.push(bo(s,tt,I)))),s=s.return}y.length!==0&&e.push({event:n,listeners:y})}var Ay=/\r\n?/g,Ry=/\u0000|\uFFFD/g;function sv(e){return(typeof e=="string"?e:""+e).replace(Ay,`
`).replace(Ry,"")}function rv(e,n){return n=sv(n),sv(e)===n}function Be(e,n,s,r,u,h){switch(s){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Ns(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Ns(e,""+r);break;case"className":kt(e,"class",r);break;case"tabIndex":kt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":kt(e,s,r);break;case"style":rp(e,r,h);break;case"data":if(n!=="object"){kt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||s!=="href")){e.removeAttribute(s);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(s);break}r=$o(""+r),e.setAttribute(s,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(s==="formAction"?(n!=="input"&&Be(e,n,"name",u.name,u,null),Be(e,n,"formEncType",u.formEncType,u,null),Be(e,n,"formMethod",u.formMethod,u,null),Be(e,n,"formTarget",u.formTarget,u,null)):(Be(e,n,"encType",u.encType,u,null),Be(e,n,"method",u.method,u,null),Be(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(s);break}r=$o(""+r),e.setAttribute(s,r);break;case"onClick":r!=null&&(e.onclick=Ii);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(a(61));if(s=r.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}s=$o(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(s,""+r):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":r===!0?e.setAttribute(s,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(s,r):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(s,r):e.removeAttribute(s);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(s):e.setAttribute(s,r);break;case"popover":de("beforetoggle",e),de("toggle",e),xe(e,"popover",r);break;case"xlinkActuate":ln(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ln(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ln(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ln(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ln(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ln(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ln(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ln(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ln(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":xe(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=ex.get(s)||s,xe(e,s,r))}}function Gf(e,n,s,r,u,h){switch(s){case"style":rp(e,r,h);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(a(61));if(s=r.__html,s!=null){if(u.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof r=="string"?Ns(e,r):(typeof r=="number"||typeof r=="bigint")&&Ns(e,""+r);break;case"onScroll":r!=null&&de("scroll",e);break;case"onScrollEnd":r!=null&&de("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Ii);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ee.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(u=s.endsWith("Capture"),n=s.slice(2,u?s.length-7:void 0),h=e[_n]||null,h=h!=null?h[s]:null,typeof h=="function"&&e.removeEventListener(n,h,u),typeof r=="function")){typeof h!="function"&&h!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(n,r,u);break t}s in e?e[s]=r:r===!0?e.setAttribute(s,""):xe(e,s,r)}}}function En(e,n,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":de("error",e),de("load",e);var r=!1,u=!1,h;for(h in s)if(s.hasOwnProperty(h)){var y=s[h];if(y!=null)switch(h){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Be(e,n,h,y,s,null)}}u&&Be(e,n,"srcSet",s.srcSet,s,null),r&&Be(e,n,"src",s.src,s,null);return;case"input":de("invalid",e);var T=h=y=u=null,I=null,tt=null;for(r in s)if(s.hasOwnProperty(r)){var ft=s[r];if(ft!=null)switch(r){case"name":u=ft;break;case"type":y=ft;break;case"checked":I=ft;break;case"defaultChecked":tt=ft;break;case"value":h=ft;break;case"defaultValue":T=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(a(137,n));break;default:Be(e,n,r,ft,s,null)}}gi(e,h,T,I,tt,y,u,!1);return;case"select":de("invalid",e),r=y=h=null;for(u in s)if(s.hasOwnProperty(u)&&(T=s[u],T!=null))switch(u){case"value":h=T;break;case"defaultValue":y=T;break;case"multiple":r=T;default:Be(e,n,u,T,s,null)}n=h,s=y,e.multiple=!!r,n!=null?Bi(e,!!r,n,!1):s!=null&&Bi(e,!!r,s,!0);return;case"textarea":de("invalid",e),h=u=r=null;for(y in s)if(s.hasOwnProperty(y)&&(T=s[y],T!=null))switch(y){case"value":r=T;break;case"defaultValue":u=T;break;case"children":h=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(a(91));break;default:Be(e,n,y,T,s,null)}ap(e,r,u,h);return;case"option":for(I in s)if(s.hasOwnProperty(I)&&(r=s[I],r!=null))switch(I){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(e,n,I,r,s,null)}return;case"dialog":de("beforetoggle",e),de("toggle",e),de("cancel",e),de("close",e);break;case"iframe":case"object":de("load",e);break;case"video":case"audio":for(r=0;r<Eo.length;r++)de(Eo[r],e);break;case"image":de("error",e),de("load",e);break;case"details":de("toggle",e);break;case"embed":case"source":case"link":de("error",e),de("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(tt in s)if(s.hasOwnProperty(tt)&&(r=s[tt],r!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,n));default:Be(e,n,tt,r,s,null)}return;default:if(tu(n)){for(ft in s)s.hasOwnProperty(ft)&&(r=s[ft],r!==void 0&&Gf(e,n,ft,r,s,void 0));return}}for(T in s)s.hasOwnProperty(T)&&(r=s[T],r!=null&&Be(e,n,T,r,s,null))}function Cy(e,n,s,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,h=null,y=null,T=null,I=null,tt=null,ft=null;for(ot in s){var vt=s[ot];if(s.hasOwnProperty(ot)&&vt!=null)switch(ot){case"checked":break;case"value":break;case"defaultValue":I=vt;default:r.hasOwnProperty(ot)||Be(e,n,ot,null,r,vt)}}for(var et in r){var ot=r[et];if(vt=s[et],r.hasOwnProperty(et)&&(ot!=null||vt!=null))switch(et){case"type":h=ot;break;case"name":u=ot;break;case"checked":tt=ot;break;case"defaultChecked":ft=ot;break;case"value":y=ot;break;case"defaultValue":T=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(a(137,n));break;default:ot!==vt&&Be(e,n,et,ot,r,vt)}}Rn(e,y,T,I,tt,ft,h,u);return;case"select":ot=y=T=et=null;for(h in s)if(I=s[h],s.hasOwnProperty(h)&&I!=null)switch(h){case"value":break;case"multiple":ot=I;default:r.hasOwnProperty(h)||Be(e,n,h,null,r,I)}for(u in r)if(h=r[u],I=s[u],r.hasOwnProperty(u)&&(h!=null||I!=null))switch(u){case"value":et=h;break;case"defaultValue":T=h;break;case"multiple":y=h;default:h!==I&&Be(e,n,u,h,r,I)}n=T,s=y,r=ot,et!=null?Bi(e,!!s,et,!1):!!r!=!!s&&(n!=null?Bi(e,!!s,n,!0):Bi(e,!!s,s?[]:"",!1));return;case"textarea":ot=et=null;for(T in s)if(u=s[T],s.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Be(e,n,T,null,r,u)}for(y in r)if(u=r[y],h=s[y],r.hasOwnProperty(y)&&(u!=null||h!=null))switch(y){case"value":et=u;break;case"defaultValue":ot=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(a(91));break;default:u!==h&&Be(e,n,y,u,r,h)}ip(e,et,ot);return;case"option":for(var Ft in s)if(et=s[Ft],s.hasOwnProperty(Ft)&&et!=null&&!r.hasOwnProperty(Ft))switch(Ft){case"selected":e.selected=!1;break;default:Be(e,n,Ft,null,r,et)}for(I in r)if(et=r[I],ot=s[I],r.hasOwnProperty(I)&&et!==ot&&(et!=null||ot!=null))switch(I){case"selected":e.selected=et&&typeof et!="function"&&typeof et!="symbol";break;default:Be(e,n,I,et,r,ot)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in s)et=s[Qt],s.hasOwnProperty(Qt)&&et!=null&&!r.hasOwnProperty(Qt)&&Be(e,n,Qt,null,r,et);for(tt in r)if(et=r[tt],ot=s[tt],r.hasOwnProperty(tt)&&et!==ot&&(et!=null||ot!=null))switch(tt){case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(a(137,n));break;default:Be(e,n,tt,et,r,ot)}return;default:if(tu(n)){for(var Ie in s)et=s[Ie],s.hasOwnProperty(Ie)&&et!==void 0&&!r.hasOwnProperty(Ie)&&Gf(e,n,Ie,void 0,r,et);for(ft in r)et=r[ft],ot=s[ft],!r.hasOwnProperty(ft)||et===ot||et===void 0&&ot===void 0||Gf(e,n,ft,et,r,ot);return}}for(var K in s)et=s[K],s.hasOwnProperty(K)&&et!=null&&!r.hasOwnProperty(K)&&Be(e,n,K,null,r,et);for(vt in r)et=r[vt],ot=s[vt],!r.hasOwnProperty(vt)||et===ot||et==null&&ot==null||Be(e,n,vt,et,r,ot)}function ov(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function wy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,s=performance.getEntriesByType("resource"),r=0;r<s.length;r++){var u=s[r],h=u.transferSize,y=u.initiatorType,T=u.duration;if(h&&T&&ov(y)){for(y=0,T=u.responseEnd,r+=1;r<s.length;r++){var I=s[r],tt=I.startTime;if(tt>T)break;var ft=I.transferSize,vt=I.initiatorType;ft&&ov(vt)&&(I=I.responseEnd,y+=ft*(I<T?1:(T-tt)/(I-tt)))}if(--r,n+=8*(h+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vf=null,kf=null;function Yl(e){return e.nodeType===9?e:e.ownerDocument}function lv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Xf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var jf=null;function Dy(){var e=window.event;return e&&e.type==="popstate"?e===jf?!1:(jf=e,!0):(jf=null,!1)}var uv=typeof setTimeout=="function"?setTimeout:void 0,Ny=typeof clearTimeout=="function"?clearTimeout:void 0,fv=typeof Promise=="function"?Promise:void 0,Uy=typeof queueMicrotask=="function"?queueMicrotask:typeof fv<"u"?function(e){return fv.resolve(null).then(e).catch(Ly)}:uv;function Ly(e){setTimeout(function(){throw e})}function Ua(e){return e==="head"}function hv(e,n){var s=n,r=0;do{var u=s.nextSibling;if(e.removeChild(s),u&&u.nodeType===8)if(s=u.data,s==="/$"||s==="/&"){if(r===0){e.removeChild(u),lr(n);return}r--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")r++;else if(s==="html")To(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,To(s);for(var h=s.firstChild;h;){var y=h.nextSibling,T=h.nodeName;h[q]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&h.rel.toLowerCase()==="stylesheet"||s.removeChild(h),h=y}}else s==="body"&&To(e.ownerDocument.body);s=u}while(s);lr(n)}function dv(e,n){var s=e;e=0;do{var r=s.nextSibling;if(s.nodeType===1?n?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(n?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),r&&r.nodeType===8)if(s=r.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=r}while(s)}function Wf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var s=n;switch(n=n.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Wf(s),st(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function Oy(e,n,s,r){for(;e.nodeType===1;){var u=s;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[q])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var h=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=ci(e.nextSibling),e===null)break}return null}function zy(e,n,s){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=ci(e.nextSibling),e===null))return null;return e}function pv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ci(e.nextSibling),e===null))return null;return e}function qf(e){return e.data==="$?"||e.data==="$~"}function Yf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Py(e,n){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||s.readyState!=="loading")n();else{var r=function(){n(),s.removeEventListener("DOMContentLoaded",r)};s.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function ci(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Zf=null;function mv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(n===0)return ci(e.nextSibling);n--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||n++}e=e.nextSibling}return null}function gv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(n===0)return e;n--}else s!=="/$"&&s!=="/&"||n++}e=e.previousSibling}return null}function vv(e,n,s){switch(n=Yl(s),e){case"html":if(e=n.documentElement,!e)throw Error(a(452));return e;case"head":if(e=n.head,!e)throw Error(a(453));return e;case"body":if(e=n.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function To(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);st(e)}var ui=new Map,_v=new Set;function Zl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=k.d;k.d={f:By,r:Iy,D:Fy,C:Hy,L:Gy,m:Vy,X:Xy,S:ky,M:jy};function By(){var e=ta.f(),n=Hl();return e||n}function Iy(e){var n=Y(e);n!==null&&n.tag===5&&n.type==="form"?zm(n):ta.r(e)}var sr=typeof document>"u"?null:document;function xv(e,n,s){var r=sr;if(r&&typeof n=="string"&&n){var u=dn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof s=="string"&&(u+='[crossorigin="'+s+'"]'),_v.has(u)||(_v.add(u),e={rel:e,crossOrigin:s,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),En(n,"link",e),Dt(n),r.head.appendChild(n)))}}function Fy(e){ta.D(e),xv("dns-prefetch",e,null)}function Hy(e,n){ta.C(e,n),xv("preconnect",e,n)}function Gy(e,n,s){ta.L(e,n,s);var r=sr;if(r&&e&&n){var u='link[rel="preload"][as="'+dn(n)+'"]';n==="image"&&s&&s.imageSrcSet?(u+='[imagesrcset="'+dn(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(u+='[imagesizes="'+dn(s.imageSizes)+'"]')):u+='[href="'+dn(e)+'"]';var h=u;switch(n){case"style":h=rr(e);break;case"script":h=or(e)}ui.has(h)||(e=v({rel:"preload",href:n==="image"&&s&&s.imageSrcSet?void 0:e,as:n},s),ui.set(h,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Ao(h))||n==="script"&&r.querySelector(Ro(h))||(n=r.createElement("link"),En(n,"link",e),Dt(n),r.head.appendChild(n)))}}function Vy(e,n){ta.m(e,n);var s=sr;if(s&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+dn(r)+'"][href="'+dn(e)+'"]',h=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=or(e)}if(!ui.has(h)&&(e=v({rel:"modulepreload",href:e},n),ui.set(h,e),s.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Ro(h)))return}r=s.createElement("link"),En(r,"link",e),Dt(r),s.head.appendChild(r)}}}function ky(e,n,s){ta.S(e,n,s);var r=sr;if(r&&e){var u=wt(r).hoistableStyles,h=rr(e);n=n||"default";var y=u.get(h);if(!y){var T={loading:0,preload:null};if(y=r.querySelector(Ao(h)))T.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":n},s),(s=ui.get(h))&&Kf(e,s);var I=y=r.createElement("link");Dt(I),En(I,"link",e),I._p=new Promise(function(tt,ft){I.onload=tt,I.onerror=ft}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Kl(y,n,r)}y={type:"stylesheet",instance:y,count:1,state:T},u.set(h,y)}}}function Xy(e,n){ta.X(e,n);var s=sr;if(s&&e){var r=wt(s).hoistableScripts,u=or(e),h=r.get(u);h||(h=s.querySelector(Ro(u)),h||(e=v({src:e,async:!0},n),(n=ui.get(u))&&Qf(e,n),h=s.createElement("script"),Dt(h),En(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(u,h))}}function jy(e,n){ta.M(e,n);var s=sr;if(s&&e){var r=wt(s).hoistableScripts,u=or(e),h=r.get(u);h||(h=s.querySelector(Ro(u)),h||(e=v({src:e,async:!0,type:"module"},n),(n=ui.get(u))&&Qf(e,n),h=s.createElement("script"),Dt(h),En(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},r.set(u,h))}}function yv(e,n,s,r){var u=(u=bt.current)?Zl(u):null;if(!u)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(n=rr(s.href),s=wt(u).hoistableStyles,r=s.get(n),r||(r={type:"style",instance:null,count:0,state:null},s.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=rr(s.href);var h=wt(u).hoistableStyles,y=h.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,y),(h=u.querySelector(Ao(e)))&&!h._p&&(y.instance=h,y.state.loading=5),ui.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},ui.set(e,s),h||Wy(u,e,s,y.state))),n&&r===null)throw Error(a(528,""));return y}if(n&&r!==null)throw Error(a(529,""));return null;case"script":return n=s.async,s=s.src,typeof s=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=or(s),s=wt(u).hoistableScripts,r=s.get(n),r||(r={type:"script",instance:null,count:0,state:null},s.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function rr(e){return'href="'+dn(e)+'"'}function Ao(e){return'link[rel="stylesheet"]['+e+"]"}function Sv(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function Wy(e,n,s,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),En(n,"link",s),Dt(n),e.head.appendChild(n))}function or(e){return'[src="'+dn(e)+'"]'}function Ro(e){return"script[async]"+e}function Mv(e,n,s){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+dn(s.href)+'"]');if(r)return n.instance=r,Dt(r),r;var u=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Dt(r),En(r,"style",u),Kl(r,s.precedence,e),n.instance=r;case"stylesheet":u=rr(s.href);var h=e.querySelector(Ao(u));if(h)return n.state.loading|=4,n.instance=h,Dt(h),h;r=Sv(s),(u=ui.get(u))&&Kf(r,u),h=(e.ownerDocument||e).createElement("link"),Dt(h);var y=h;return y._p=new Promise(function(T,I){y.onload=T,y.onerror=I}),En(h,"link",r),n.state.loading|=4,Kl(h,s.precedence,e),n.instance=h;case"script":return h=or(s.src),(u=e.querySelector(Ro(h)))?(n.instance=u,Dt(u),u):(r=s,(u=ui.get(h))&&(r=v({},s),Qf(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Dt(u),En(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(a(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Kl(r,s.precedence,e));return n.instance}function Kl(e,n,s){for(var r=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,h=u,y=0;y<r.length;y++){var T=r[y];if(T.dataset.precedence===n)h=T;else if(h!==u)break}h?h.parentNode.insertBefore(e,h.nextSibling):(n=s.nodeType===9?s.head:s,n.insertBefore(e,n.firstChild))}function Kf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Qf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Ql=null;function Ev(e,n,s){if(Ql===null){var r=new Map,u=Ql=new Map;u.set(s,r)}else u=Ql,r=u.get(s),r||(r=new Map,u.set(s,r));if(r.has(e))return r;for(r.set(e,null),s=s.getElementsByTagName(e),u=0;u<s.length;u++){var h=s[u];if(!(h[q]||h[Ke]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var y=h.getAttribute(n)||"";y=e+y;var T=r.get(y);T?T.push(h):r.set(y,[h])}}return r}function bv(e,n,s){e=e.ownerDocument||e,e.head.insertBefore(s,n==="title"?e.querySelector("head > title"):null)}function qy(e,n,s){if(s===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Tv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Yy(e,n,s,r){if(s.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var u=rr(r.href),h=n.querySelector(Ao(u));if(h){n=h._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Jl.bind(e),n.then(e,e)),s.state.loading|=4,s.instance=h,Dt(h);return}h=n.ownerDocument||n,r=Sv(r),(u=ui.get(u))&&Kf(r,u),h=h.createElement("link"),Dt(h);var y=h;y._p=new Promise(function(T,I){y.onload=T,y.onerror=I}),En(h,"link",r),s.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,n),(n=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=Jl.bind(e),n.addEventListener("load",s),n.addEventListener("error",s))}}var Jf=0;function Zy(e,n){return e.stylesheets&&e.count===0&&tc(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var r=setTimeout(function(){if(e.stylesheets&&tc(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+n);0<e.imgBytes&&Jf===0&&(Jf=62500*wy());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&tc(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Jf?50:800)+n);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Jl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)tc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var $l=null;function tc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$l=new Map,n.forEach(Ky,e),$l=null,Jl.call(e))}function Ky(e,n){if(!(n.state.loading&4)){var s=$l.get(e);if(s)var r=s.get(null);else{s=new Map,$l.set(e,s);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<u.length;h++){var y=u[h];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(s.set(y.dataset.precedence,y),r=y)}r&&s.set(null,r)}u=n.instance,y=u.getAttribute("data-precedence"),h=s.get(y)||r,h===r&&s.set(null,u),s.set(y,u),this.count++,r=Jl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),h?h.parentNode.insertBefore(u,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Co={$$typeof:N,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function Qy(e,n,s,r,u,h,y,T,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Me(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Me(0),this.hiddenUpdates=Me(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=h,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Av(e,n,s,r,u,h,y,T,I,tt,ft,vt){return e=new Qy(e,n,s,y,I,tt,ft,vt,T),n=1,h===!0&&(n|=24),h=Wn(3,null,null,n),e.current=h,h.stateNode=e,n=Du(),n.refCount++,e.pooledCache=n,n.refCount++,h.memoizedState={element:r,isDehydrated:s,cache:n},Ou(h),e}function Rv(e){return e?(e=Is,e):Is}function Cv(e,n,s,r,u,h){u=Rv(u),r.context===null?r.context=u:r.pendingContext=u,r=Sa(n),r.payload={element:s},h=h===void 0?null:h,h!==null&&(r.callback=h),s=Ma(e,r,n),s!==null&&(Gn(s,e,n),so(s,e,n))}function wv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<n?s:n}}function $f(e,n){wv(e,n),(e=e.alternate)&&wv(e,n)}function Dv(e){if(e.tag===13||e.tag===31){var n=ns(e,67108864);n!==null&&Gn(n,e,67108864),$f(e,67108864)}}function Nv(e){if(e.tag===13||e.tag===31){var n=Qn();n=Qa(n);var s=ns(e,n);s!==null&&Gn(s,e,n),$f(e,n)}}var ec=!0;function Jy(e,n,s,r){var u=B.T;B.T=null;var h=k.p;try{k.p=2,th(e,n,s,r)}finally{k.p=h,B.T=u}}function $y(e,n,s,r){var u=B.T;B.T=null;var h=k.p;try{k.p=8,th(e,n,s,r)}finally{k.p=h,B.T=u}}function th(e,n,s,r){if(ec){var u=eh(r);if(u===null)Hf(e,n,r,nc,s),Lv(e,r);else if(eS(u,e,n,s,r))r.stopPropagation();else if(Lv(e,r),n&4&&-1<tS.indexOf(e)){for(;u!==null;){var h=Y(u);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var y=Ct(h.pendingLanes);if(y!==0){var T=h;for(T.pendingLanes|=2,T.entangledLanes|=2;y;){var I=1<<31-$t(y);T.entanglements[1]|=I,y&=~I}Di(h),(Re&6)===0&&(Il=ht()+500,Mo(0))}}break;case 31:case 13:T=ns(h,2),T!==null&&Gn(T,h,2),Hl(),$f(h,2)}if(h=eh(r),h===null&&Hf(e,n,r,nc,s),h===u)break;u=h}u!==null&&r.stopPropagation()}else Hf(e,n,r,null,s)}}function eh(e){return e=nu(e),nh(e)}var nc=null;function nh(e){if(nc=null,e=at(e),e!==null){var n=c(e);if(n===null)e=null;else{var s=n.tag;if(s===13){if(e=f(n),e!==null)return e;e=null}else if(s===31){if(e=d(n),e!==null)return e;e=null}else if(s===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return nc=e,null}function Uv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case gt:return 2;case jt:return 8;case Nt:case Pt:return 32;case ge:return 268435456;default:return 32}default:return 32}}var ih=!1,La=null,Oa=null,za=null,wo=new Map,Do=new Map,Pa=[],tS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lv(e,n){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":wo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Do.delete(n.pointerId)}}function No(e,n,s,r,u,h){return e===null||e.nativeEvent!==h?(e={blockedOn:n,domEventName:s,eventSystemFlags:r,nativeEvent:h,targetContainers:[u]},n!==null&&(n=Y(n),n!==null&&Dv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function eS(e,n,s,r,u){switch(n){case"focusin":return La=No(La,e,n,s,r,u),!0;case"dragenter":return Oa=No(Oa,e,n,s,r,u),!0;case"mouseover":return za=No(za,e,n,s,r,u),!0;case"pointerover":var h=u.pointerId;return wo.set(h,No(wo.get(h)||null,e,n,s,r,u)),!0;case"gotpointercapture":return h=u.pointerId,Do.set(h,No(Do.get(h)||null,e,n,s,r,u)),!0}return!1}function Ov(e){var n=at(e.target);if(n!==null){var s=c(n);if(s!==null){if(n=s.tag,n===13){if(n=f(s),n!==null){e.blockedOn=n,Ja(e.priority,function(){Nv(s)});return}}else if(n===31){if(n=d(s),n!==null){e.blockedOn=n,Ja(e.priority,function(){Nv(s)});return}}else if(n===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ic(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var s=eh(e.nativeEvent);if(s===null){s=e.nativeEvent;var r=new s.constructor(s.type,s);eu=r,s.target.dispatchEvent(r),eu=null}else return n=Y(s),n!==null&&Dv(n),e.blockedOn=s,!1;n.shift()}return!0}function zv(e,n,s){ic(e)&&s.delete(n)}function nS(){ih=!1,La!==null&&ic(La)&&(La=null),Oa!==null&&ic(Oa)&&(Oa=null),za!==null&&ic(za)&&(za=null),wo.forEach(zv),Do.forEach(zv)}function ac(e,n){e.blockedOn===n&&(e.blockedOn=null,ih||(ih=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nS)))}var sc=null;function Pv(e){sc!==e&&(sc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){sc===e&&(sc=null);for(var n=0;n<e.length;n+=3){var s=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(nh(r||s)===null)continue;break}var h=Y(s);h!==null&&(e.splice(n,3),n-=3,tf(h,{pending:!0,data:u,method:s.method,action:r},r,u))}}))}function lr(e){function n(I){return ac(I,e)}La!==null&&ac(La,e),Oa!==null&&ac(Oa,e),za!==null&&ac(za,e),wo.forEach(n),Do.forEach(n);for(var s=0;s<Pa.length;s++){var r=Pa[s];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Pa.length&&(s=Pa[0],s.blockedOn===null);)Ov(s),s.blockedOn===null&&Pa.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(r=0;r<s.length;r+=3){var u=s[r],h=s[r+1],y=u[_n]||null;if(typeof h=="function")y||Pv(s);else if(y){var T=null;if(h&&h.hasAttribute("formAction")){if(u=h,y=h[_n]||null)T=y.formAction;else if(nh(u)!==null)continue}else T=y.action;typeof T=="function"?s[r+1]=T:(s.splice(r,3),r-=3),Pv(s)}}}function Bv(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(s,20)}function s(){if(!r&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(s,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ah(e){this._internalRoot=e}rc.prototype.render=ah.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(a(409));var s=n.current,r=Qn();Cv(s,r,e,n,null,null)},rc.prototype.unmount=ah.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Cv(e.current,2,null,e,null,null),Hl(),n[Pi]=null}};function rc(e){this._internalRoot=e}rc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vr();e={blockedOn:null,target:e,priority:n};for(var s=0;s<Pa.length&&n!==0&&n<Pa[s].priority;s++);Pa.splice(s,0,e),s===0&&Ov(e)}};var Iv=t.version;if(Iv!=="19.2.5")throw Error(a(527,Iv,"19.2.5"));k.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var iS={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{Zt=oc.inject(iS),Wt=oc}catch{}}return Lo.createRoot=function(e,n){if(!l(e))throw Error(a(299));var s=!1,r="",u=jm,h=Wm,y=qm;return n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=Av(e,1,!1,null,null,s,r,null,u,h,y,Bv),e[Pi]=n.current,Ff(e),new ah(n)},Lo.hydrateRoot=function(e,n,s){if(!l(e))throw Error(a(299));var r=!1,u="",h=jm,y=Wm,T=qm,I=null;return s!=null&&(s.unstable_strictMode===!0&&(r=!0),s.identifierPrefix!==void 0&&(u=s.identifierPrefix),s.onUncaughtError!==void 0&&(h=s.onUncaughtError),s.onCaughtError!==void 0&&(y=s.onCaughtError),s.onRecoverableError!==void 0&&(T=s.onRecoverableError),s.formState!==void 0&&(I=s.formState)),n=Av(e,1,!0,n,s??null,r,u,I,h,y,T,Bv),n.context=Rv(null),s=n.current,r=Qn(),r=Qa(r),u=Sa(r),u.callback=null,Ma(s,u,r),s=r,n.current.lanes=s,vn(n,s),Di(n),e[Pi]=n.current,Ff(e),new rc(n)},Lo.version="19.2.5",Lo}var Yv;function pS(){if(Yv)return oh.exports;Yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),oh.exports=dS(),oh.exports}var mS=pS();const gS=r_(mS);function vS({currentView:o,onNavigate:t}){return C.jsx("nav",{className:"navigation",children:C.jsxs("div",{className:"nav-container container",children:[C.jsxs("div",{className:"nav-brand",children:[C.jsx("div",{className:"brand-logo",children:C.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 40 40",fill:"none",children:[C.jsx("circle",{cx:"20",cy:"20",r:"18",stroke:"url(#gradient)",strokeWidth:"2"}),C.jsx("path",{d:"M15 20L18 23L25 16",stroke:"url(#gradient)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),C.jsx("defs",{children:C.jsxs("linearGradient",{id:"gradient",x1:"0",y1:"0",x2:"40",y2:"40",children:[C.jsx("stop",{offset:"0%",stopColor:"#00d4ff"}),C.jsx("stop",{offset:"100%",stopColor:"#7c3aed"})]})})]})}),C.jsxs("div",{className:"brand-text",children:[C.jsx("h1",{className:"brand-name",children:"Delby AI"}),C.jsx("p",{className:"brand-tagline",children:"Sensor Data Platform for Autonomous Vehicles"})]})]}),C.jsxs("div",{className:"nav-links",children:[C.jsx("button",{className:`nav-link ${o==="hero"?"active":""}`,onClick:()=>t("hero"),children:"Overview"}),C.jsx("button",{className:`nav-link ${o==="sensors"?"active":""}`,onClick:()=>t("sensors"),children:"Sensor Fusion"}),C.jsx("button",{className:`nav-link ${o==="prediction"?"active":""}`,onClick:()=>t("prediction"),children:"Behavior Prediction"})]})]})})}function Zv({onNavigate:o}){return C.jsx("div",{className:"hero",children:C.jsxs("div",{className:"hero-content container",children:[C.jsxs("div",{className:"hero-header",children:[C.jsx("span",{className:"hero-badge",children:"Research Demo"}),C.jsx("h1",{className:"hero-title",children:"Expert-Grounded Behavior Prediction"}),C.jsx("p",{className:"hero-subtitle",children:"Fusing Cloneable's Decision Rationale with Delby's Sensor Stack"})]}),C.jsx("div",{className:"hero-description",children:C.jsxs("p",{children:["A multi-modal behavior prediction system that combines Delby's sensor fusion (LiDAR + Camera + IMU + Audio) with expert shadowing to create interpretable prediction models. This system captures not just ",C.jsx("strong",{children:"WHAT"})," happens in edge cases, but ",C.jsx("strong",{children:"WHY"})," expert safety drivers intervene."]})}),C.jsxs("div",{className:"hero-features grid grid-3",children:[C.jsxs("div",{className:"feature-item",children:[C.jsx("h3",{children:"Multi-Sensor Fusion"}),C.jsx("p",{children:"Real-time Kalman filtering combines LiDAR point clouds, camera feeds, IMU data, and audio into a unified state representation."})]}),C.jsxs("div",{className:"feature-item",children:[C.jsx("h3",{children:"U-Net Transformer"}),C.jsx("p",{children:"Dual-head architecture predicts trajectories AND generates human-readable reasoning tokens. 100x parameter efficiency through shared encoder backbone."})]}),C.jsxs("div",{className:"feature-item",children:[C.jsx("h3",{children:"Expert Reasoning"}),C.jsx("p",{children:'Each prediction includes natural language explanations like "pedestrian body language suggests jaywalking intent" or "LiDAR noise indicates sensor degradation".'})]})]}),C.jsxs("div",{className:"hero-tech-stack",children:[C.jsx("h2",{children:"Technical Approach"}),C.jsxs("div",{className:"tech-phases grid grid-2",children:[C.jsxs("div",{className:"phase-card card",children:[C.jsx("div",{className:"phase-number",children:"Phase 1"}),C.jsx("h3",{children:"Voice-to-Text Capture"}),C.jsx("p",{children:"Extend Delby's multi-sensor recording pipeline to include continuous voice-to-text capture of safety driver narration during interventions."})]}),C.jsxs("div",{className:"phase-card card",children:[C.jsx("div",{className:"phase-number",children:"Phase 2"}),C.jsx("h3",{children:"Vision-Language Model"}),C.jsxs("p",{children:["Fine-tune LLaVA-style architecture on ","{sensor_snapshot, expert_narration}","pairs to learn the mapping between visual/LiDAR patterns and human reasoning."]})]}),C.jsxs("div",{className:"phase-card card",children:[C.jsx("div",{className:"phase-number",children:"Phase 3"}),C.jsx("h3",{children:"Dual-Head Integration"}),C.jsx("p",{children:"One output branch predicts trajectories (existing capability), second branch generates natural language reasoning tokens explaining the prediction."})]}),C.jsxs("div",{className:"phase-card card",children:[C.jsx("div",{className:"phase-number",children:"Phase 4"}),C.jsx("h3",{children:"Contrastive Learning"}),C.jsx("p",{children:"Use reasoning tokens as additional training signal via contrastive learning. Predictions with expert-aligned reasoning get boosted."})]})]})]}),C.jsxs("div",{className:"hero-metrics",children:[C.jsx("h2",{children:"Key Metrics"}),C.jsxs("div",{className:"metrics-grid grid grid-3",children:[C.jsxs("div",{className:"metric card",children:[C.jsx("div",{className:"metric-value",children:"100x"}),C.jsx("div",{className:"metric-label",children:"Parameter Efficiency"})]}),C.jsxs("div",{className:"metric card",children:[C.jsx("div",{className:"metric-value",children:"10Hz"}),C.jsx("div",{className:"metric-label",children:"Real-Time Update Rate"})]}),C.jsxs("div",{className:"metric card",children:[C.jsx("div",{className:"metric-value",children:"4+"}),C.jsx("div",{className:"metric-label",children:"Sensor Modalities"})]})]})]}),C.jsxs("div",{className:"hero-cta",children:[C.jsx("button",{className:"btn btn-primary",onClick:()=>o("sensors"),children:"Explore Sensor Fusion"}),C.jsx("button",{className:"btn btn-primary",onClick:()=>o("prediction"),children:"Try Behavior Prediction"})]}),C.jsx("div",{className:"hero-footer",children:C.jsxs("p",{className:"footer-text",children:["Built by ",C.jsx("strong",{children:"Delby AI Research Scout"})," • Merging cutting-edge research with Delby's sensor platform"]})})]})})}class o_{constructor(){this.time=0,this.scenarioState={vehiclePosition:{x:0,y:0},vehicleVelocity:{x:0,y:0},obstacles:this.generateObstacles(),pedestrians:this.generatePedestrians()}}generateObstacles(){const t=[],i=5+Math.floor(Math.random()*5);for(let a=0;a<i;a++)t.push({id:a,position:{x:(Math.random()-.5)*40,y:Math.random()*30+10,z:Math.random()*2},velocity:{x:(Math.random()-.5)*2,y:(Math.random()-.5)*2},type:Math.random()>.5?"vehicle":"static"});return t}generatePedestrians(){const t=[],i=Math.floor(Math.random()*3);for(let a=0;a<i;a++)t.push({id:a+100,position:{x:(Math.random()-.5)*20,y:Math.random()*20+5,z:0},velocity:{x:(Math.random()-.5)*1.5,y:(Math.random()-.5)*1.5},intent:Math.random()>.7?"crossing":"walking"});return t}generateLiDAR(){const t=[];for(let a=0;a<100;a++){const l=Math.random()*Math.PI*2,c=Math.random()*50;t.push({x:Math.cos(l)*c,y:Math.sin(l)*c,z:-.1+Math.random()*.2,intensity:.3+Math.random()*.2})}this.scenarioState.obstacles.forEach(a=>{const l=20+Math.floor(Math.random()*30);for(let c=0;c<l;c++){const f=(Math.random()-.5)*2,d=(Math.random()-.5)*2,p=Math.random()*2;t.push({x:a.position.x+f,y:a.position.y+d,z:a.position.z+p,intensity:.5+Math.random()*.3,objectId:a.id})}}),this.scenarioState.pedestrians.forEach(a=>{const l=10+Math.floor(Math.random()*15);for(let c=0;c<l;c++){const f=(Math.random()-.5)*.5,d=(Math.random()-.5)*.5,p=Math.random()*1.7;t.push({x:a.position.x+f,y:a.position.y+d,z:a.position.z+p,intensity:.4+Math.random()*.3,objectId:a.id})}});for(let a=0;a<50;a++)t.push({x:(Math.random()-.5)*50,y:Math.random()*50*.5,z:Math.random()*5,intensity:Math.random()*.2,noise:!0});return t}generateCamera(){const t=new Array(256).fill(0);for(let i=180;i<256;i++)t[i]+=Math.random()*.8+.2;for(let i=0;i<80;i++)t[i]+=Math.random()*.4;return this.scenarioState.obstacles.forEach(i=>{if(i.type==="vehicle"){const a=100+Math.floor(Math.random()*50);for(let l=-10;l<10;l++){const c=a+l;c>=0&&c<256&&(t[c]+=Math.random()*.6+.2)}}}),this.scenarioState.pedestrians.forEach(i=>{const a=120+Math.floor(Math.random()*30);for(let l=-5;l<5;l++){const c=a+l;c>=0&&c<256&&(t[c]+=Math.random()*.5+.3)}}),t}generateIMU(){const i=(Math.random()-.5)*.5,a=(Math.random()-.5)*.3;return this.scenarioState.vehicleVelocity.x+=i*.1,this.scenarioState.vehicleVelocity.y+=a*.1,this.scenarioState.vehiclePosition.x+=this.scenarioState.vehicleVelocity.x*.1,this.scenarioState.vehiclePosition.y+=this.scenarioState.vehicleVelocity.y*.1,{accel_x:i+(Math.random()-.5)*.05,accel_y:a+(Math.random()-.5)*.05,accel_z:-9.81+(Math.random()-.5)*.1,gyro_x:(Math.random()-.5)*.1,gyro_y:(Math.random()-.5)*.1,gyro_z:(Math.random()-.5)*.2,timestamp:this.time}}generateAudio(){const t=new Array(128).fill(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*.1;for(let a=0;a<20;a++)t[a]+=Math.random()*.3+.2;if(this.scenarioState.obstacles.filter(a=>Math.sqrt(a.position.x**2+a.position.y**2)<15).length>0)for(let a=20;a<60;a++)t[a]+=Math.random()*.4;if(this.scenarioState.pedestrians.length>0||Math.random()>.9)for(let a=60;a<100;a++)t[a]+=Math.random()*.5;return t}updateScenario(t=.1){this.time+=t,this.scenarioState.obstacles.forEach(i=>{i.type==="vehicle"&&(i.position.x+=i.velocity.x*t,i.position.y+=i.velocity.y*t,i.velocity.x+=(Math.random()-.5)*.1,i.velocity.y+=(Math.random()-.5)*.1,Math.abs(i.position.x)>50&&(i.velocity.x*=-1),(i.position.y<0||i.position.y>50)&&(i.velocity.y*=-1))}),this.scenarioState.pedestrians.forEach(i=>{i.position.x+=i.velocity.x*t,i.position.y+=i.velocity.y*t,i.intent==="crossing"&&(i.velocity.x+=(Math.random()-.3)*.2),Math.abs(i.position.x)>30&&(i.velocity.x*=-1),(i.position.y<0||i.position.y>30)&&(i.velocity.y*=-1)})}generateSnapshot(){return this.updateScenario(),{timestamp:this.time,lidar:this.generateLiDAR(),camera:this.generateCamera(),imu:this.generateIMU(),audio:this.generateAudio(),groundTruth:{obstacles:JSON.parse(JSON.stringify(this.scenarioState.obstacles)),pedestrians:JSON.parse(JSON.stringify(this.scenarioState.pedestrians)),vehicleState:{position:{...this.scenarioState.vehiclePosition},velocity:{...this.scenarioState.vehicleVelocity}}}}}reset(){this.time=0,this.scenarioState={vehiclePosition:{x:0,y:0},vehicleVelocity:{x:0,y:0},obstacles:this.generateObstacles(),pedestrians:this.generatePedestrians()}}}class _S{constructor(t=6,i=4){this.stateDim=t,this.measurementDim=i,this.x=new Array(t).fill(0),this.P=this.createIdentityMatrix(t,1),this.Q=this.createIdentityMatrix(t,.1),this.R=this.createIdentityMatrix(i,.5),this.dt=.1}createIdentityMatrix(t,i=1){const a=[];for(let l=0;l<t;l++){a[l]=[];for(let c=0;c<t;c++)a[l][c]=l===c?i:0}return a}getF(){const t=this.dt;return[[1,0,t,0,.5*t*t,0],[0,1,0,t,0,.5*t*t],[0,0,1,0,t,0],[0,0,0,1,0,t],[0,0,0,0,1,0],[0,0,0,0,0,1]]}getH(){return[[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0]]}matMul(t,i){const a=[];for(let l=0;l<t.length;l++){a[l]=[];for(let c=0;c<i[0].length;c++){let f=0;for(let d=0;d<i.length;d++)f+=t[l][d]*i[d][c];a[l][c]=f}}return a}transpose(t){const i=[];for(let a=0;a<t[0].length;a++){i[a]=[];for(let l=0;l<t.length;l++)i[a][l]=t[l][a]}return i}matAdd(t,i){return t.map((a,l)=>a.map((c,f)=>c+i[l][f]))}matSub(t,i){return t.map((a,l)=>a.map((c,f)=>c-i[l][f]))}matInv(t){const i=t.length,a=this.createIdentityMatrix(i),l=t.map((c,f)=>[...c,...a[f]]);for(let c=0;c<i;c++){let f=c;for(let p=c+1;p<i;p++)Math.abs(l[p][c])>Math.abs(l[f][c])&&(f=p);[l[c],l[f]]=[l[f],l[c]];const d=l[c][c];if(!(Math.abs(d)<1e-10)){for(let p=0;p<2*i;p++)l[c][p]/=d;for(let p=0;p<i;p++)if(p!==c){const m=l[p][c];for(let g=0;g<2*i;g++)l[p][g]-=m*l[c][g]}}}return l.map(c=>c.slice(i))}predict(){const t=this.getF(),i=[this.x],a=this.matMul(t,this.transpose(i));this.x=a.map(f=>f[0]);const l=this.matMul(t,this.P),c=this.matMul(l,this.transpose(t));return this.P=this.matAdd(c,this.Q),this.x}update(t){const i=this.getH(),a=this.matMul(i,this.transpose([this.x])),l=t.map((E,b)=>E-a[b][0]),c=this.matMul(i,this.P),f=this.matMul(c,this.transpose(i)),d=this.matAdd(f,this.R),p=this.matMul(this.P,this.transpose(i)),m=this.matInv(d),g=this.matMul(p,m);for(let E=0;E<this.stateDim;E++)for(let b=0;b<this.measurementDim;b++)this.x[E]+=g[E][b]*l[b];const v=this.matMul(g,i),x=this.createIdentityMatrix(this.stateDim),S=this.matSub(x,v);return this.P=this.matMul(S,this.P),this.x}getState(){return{position:[this.x[0],this.x[1]],velocity:[this.x[2],this.x[3]],acceleration:[this.x[4],this.x[5]],uncertainty:Math.sqrt(this.P[0][0]+this.P[1][1])}}}class Yh{constructor(){this.kalmanFilter=new _S,this.sensorHistory={lidar:[],camera:[],imu:[],audio:[]},this.maxHistoryLength=100,this.fusedState=null}processLiDAR(t){const i={density:this.computePointDensity(t),clusters:this.detectClusters(t),nearestObstacle:this.findNearestObstacle(t),verticalProfile:this.computeVerticalProfile(t)};return this.sensorHistory.lidar.push(i),this.sensorHistory.lidar.length>this.maxHistoryLength&&this.sensorHistory.lidar.shift(),i}computePointDensity(t){const a=new Map;return t.forEach(l=>{const c=`${Math.floor(l.x/.5)},${Math.floor(l.y/.5)}`;a.set(c,(a.get(c)||0)+1)}),{totalPoints:t.length,occupiedCells:a.size,avgDensity:t.length/(a.size||1),maxDensity:Math.max(...a.values())}}detectClusters(t){const l=[],c=new Set;for(let f=0;f<t.length;f++){if(c.has(f))continue;const d=this.getNeighbors(t,f,.5);if(d.length>=5){const p=this.expandCluster(t,f,d,.5,5,c);l.push({size:p.length,centroid:this.computeCentroid(p.map(m=>t[m])),points:p})}}return l}getNeighbors(t,i,a){const l=[],c=t[i];for(let f=0;f<t.length;f++){if(f===i)continue;const d=t[f];Math.sqrt(Math.pow(c.x-d.x,2)+Math.pow(c.y-d.y,2)+Math.pow(c.z-d.z,2))<=a&&l.push(f)}return l}expandCluster(t,i,a,l,c,f){const d=[i];f.add(i);const p=[...a];for(;p.length>0;){const m=p.shift();if(f.has(m))continue;f.add(m),d.push(m);const g=this.getNeighbors(t,m,l);g.length>=c&&p.push(...g)}return d}computeCentroid(t){if(t.length===0)return{x:0,y:0,z:0};const i=t.reduce((a,l)=>({x:a.x+l.x,y:a.y+l.y,z:a.z+l.z}),{x:0,y:0,z:0});return{x:i.x/t.length,y:i.y/t.length,z:i.z/t.length}}findNearestObstacle(t){let i=1/0,a=null;return t.forEach(l=>{const c=Math.sqrt(l.x**2+l.y**2);c<i&&(i=c,a=l)}),{distance:i,point:a}}computeVerticalProfile(t){const i=new Array(10).fill(0),a=3;return t.forEach(l=>{const c=Math.min(Math.floor(l.z/a*i.length),i.length-1);c>=0&&i[c]++}),i}processCamera(t){const i={brightness:this.computeBrightness(t),edges:this.detectEdges(t),opticalFlow:this.computeOpticalFlow(t),semanticSegments:this.segmentImage(t)};return this.sensorHistory.camera.push(i),this.sensorHistory.camera.length>this.maxHistoryLength&&this.sensorHistory.camera.shift(),i}computeBrightness(t){return t.reduce((i,a)=>i+a,0)/t.length}detectEdges(t){let i=0;const a=.3;for(let l=1;l<t.length;l++)Math.abs(t[l]-t[l-1])>a&&i++;return{count:i,density:i/t.length}}computeOpticalFlow(t){if(this.sensorHistory.camera.length<2)return{magnitude:0,direction:0};const i=this.sensorHistory.camera[this.sensorHistory.camera.length-2];let a=0,l=0;for(let d=0;d<Math.min(t.length,100);d++){const p=t[d]-(i.brightness||0);a+=p*Math.cos(d),l+=p*Math.sin(d)}const c=Math.sqrt(a**2+l**2),f=Math.atan2(l,a);return{magnitude:c,direction:f}}segmentImage(t){return{road:t.filter(i=>i<.3).length,vehicles:t.filter(i=>i>=.3&&i<.6).length,pedestrians:t.filter(i=>i>=.6&&i<.8).length,other:t.filter(i=>i>=.8).length}}processIMU(t){const i={acceleration:{x:t.accel_x,y:t.accel_y,z:t.accel_z,magnitude:Math.sqrt(t.accel_x**2+t.accel_y**2+t.accel_z**2)},rotation:{roll:t.gyro_x,pitch:t.gyro_y,yaw:t.gyro_z}};return this.sensorHistory.imu.push(i),this.sensorHistory.imu.length>this.maxHistoryLength&&this.sensorHistory.imu.shift(),i}processAudio(t){const i={energy:this.computeAudioEnergy(t),spectralCentroid:this.computeSpectralCentroid(t),zeroCrossingRate:this.computeZeroCrossingRate(t),classification:this.classifyAudioEvent(t)};return this.sensorHistory.audio.push(i),this.sensorHistory.audio.length>this.maxHistoryLength&&this.sensorHistory.audio.shift(),i}computeAudioEnergy(t){return t.reduce((i,a)=>i+a**2,0)/t.length}computeSpectralCentroid(t){let i=0,a=0;return t.forEach((l,c)=>{i+=l*c,a+=l}),a>0?i/a:0}computeZeroCrossingRate(t){let i=0;for(let a=1;a<t.length;a++)(t[a]>=0&&t[a-1]<0||t[a]<0&&t[a-1]>=0)&&i++;return i/t.length}classifyAudioEvent(t){const i=this.computeAudioEnergy(t),a=this.computeSpectralCentroid(t);return i>.5&&a>40?"horn_or_siren":i>.3&&a<30?"engine_noise":i>.2?"ambient_traffic":"quiet"}fuse(t){const i=this.processLiDAR(t.lidar),a=this.processCamera(t.camera),l=this.processIMU(t.imu),c=this.processAudio(t.audio),f=[i.nearestObstacle.distance||0,i.density.avgDensity/100,l.acceleration.x,l.acceleration.y];return this.kalmanFilter.predict(),this.kalmanFilter.update(f),this.fusedState={state:this.kalmanFilter.getState(),lidar:i,camera:a,imu:l,audio:c,timestamp:Date.now()},this.fusedState}getFusedState(){return this.fusedState}getSensorHistory(){return this.sensorHistory}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hd="170",xS=0,Kv=1,yS=2,l_=1,SS=2,ra=3,Ya=0,kn=1,Ui=2,ja=0,Cr=1,Qv=2,Jv=3,$v=4,MS=5,Es=100,ES=101,bS=102,TS=103,AS=104,RS=200,CS=201,wS=202,DS=203,Zh=204,Kh=205,NS=206,US=207,LS=208,OS=209,zS=210,PS=211,BS=212,IS=213,FS=214,Qh=0,Jh=1,$h=2,Nr=3,td=4,ed=5,nd=6,id=7,c_=0,HS=1,GS=2,Wa=0,VS=1,kS=2,XS=3,jS=4,WS=5,qS=6,YS=7,u_=300,Ur=301,Lr=302,ad=303,sd=304,Yc=306,rd=1e3,Ts=1001,od=1002,Ti=1003,ZS=1004,lc=1005,Oi=1006,fh=1007,As=1008,fa=1009,f_=1010,h_=1011,qo=1012,Gd=1013,Rs=1014,oa=1015,Zo=1016,Vd=1017,kd=1018,Or=1020,d_=35902,p_=1021,m_=1022,bi=1023,g_=1024,v_=1025,wr=1026,zr=1027,__=1028,Xd=1029,x_=1030,jd=1031,Wd=1033,Bc=33776,Ic=33777,Fc=33778,Hc=33779,ld=35840,cd=35841,ud=35842,fd=35843,hd=36196,dd=37492,pd=37496,md=37808,gd=37809,vd=37810,_d=37811,xd=37812,yd=37813,Sd=37814,Md=37815,Ed=37816,bd=37817,Td=37818,Ad=37819,Rd=37820,Cd=37821,Gc=36492,wd=36494,Dd=36495,y_=36283,Nd=36284,Ud=36285,Ld=36286,KS=3200,QS=3201,JS=0,$S=1,Xa="",hi="srgb",Br="srgb-linear",Zc="linear",Fe="srgb",cr=7680,t0=519,tM=512,eM=513,nM=514,S_=515,iM=516,aM=517,sM=518,rM=519,Od=35044,e0="300 es",la=2e3,kc=2001;class Ir{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(i)===-1&&a[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const a=this._listeners;return a[t]!==void 0&&a[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const a=this._listeners[t.type];if(a!==void 0){t.target=this;const l=a.slice(0);for(let c=0,f=l.length;c<f;c++)l[c].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=Math.PI/180,zd=180/Math.PI;function qa(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[i&63|128]+wn[i>>8&255]+"-"+wn[i>>16&255]+wn[i>>24&255]+wn[a&255]+wn[a>>8&255]+wn[a>>16&255]+wn[a>>24&255]).toLowerCase()}function bn(o,t,i){return Math.max(t,Math.min(i,o))}function oM(o,t){return(o%t+t)%t}function dh(o,t,i){return(1-i)*o+i*t}function Li(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class zt{constructor(t=0,i=0){zt.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,a=this.y,l=t.elements;return this.x=l[0]*i+l[3]*a+l[6],this.y=l[1]*i+l[4]*a+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(bn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y;return i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const a=Math.cos(i),l=Math.sin(i),c=this.x-t.x,f=this.y-t.y;return this.x=c*a-f*l+t.x,this.y=c*l+f*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,i,a,l,c,f,d,p,m){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,a,l,c,f,d,p,m)}set(t,i,a,l,c,f,d,p,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=d,g[3]=i,g[4]=c,g[5]=p,g[6]=a,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],this}extractBasis(t,i,a){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,l=i.elements,c=this.elements,f=a[0],d=a[3],p=a[6],m=a[1],g=a[4],v=a[7],x=a[2],S=a[5],E=a[8],b=l[0],M=l[3],_=l[6],U=l[1],N=l[4],w=l[7],J=l[2],F=l[5],P=l[8];return c[0]=f*b+d*U+p*J,c[3]=f*M+d*N+p*F,c[6]=f*_+d*w+p*P,c[1]=m*b+g*U+v*J,c[4]=m*M+g*N+v*F,c[7]=m*_+g*w+v*P,c[2]=x*b+S*U+E*J,c[5]=x*M+S*N+E*F,c[8]=x*_+S*w+E*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],g=t[8];return i*f*g-i*d*m-a*c*g+a*d*p+l*c*m-l*f*p}invert(){const t=this.elements,i=t[0],a=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],g=t[8],v=g*f-d*m,x=d*p-g*c,S=m*c-f*p,E=i*v+a*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=v*b,t[1]=(l*m-g*a)*b,t[2]=(d*a-l*f)*b,t[3]=x*b,t[4]=(g*i-l*p)*b,t[5]=(l*c-d*i)*b,t[6]=S*b,t[7]=(a*p-m*i)*b,t[8]=(f*i-a*c)*b,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,a,l,c,f,d){const p=Math.cos(c),m=Math.sin(c);return this.set(a*p,a*m,-a*(p*f+m*d)+f+t,-l*m,l*p,-l*(-m*f+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(ph.makeScale(t,i)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,i){return this.premultiply(ph.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,a,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,a=t.elements;for(let l=0;l<9;l++)if(i[l]!==a[l])return!1;return!0}fromArray(t,i=0){for(let a=0;a<9;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ph=new le;function M_(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function lM(){const o=Xc("canvas");return o.style.display="block",o}const n0={};function ko(o){o in n0||(n0[o]=!0,console.warn(o))}function cM(o,t,i){return new Promise(function(a,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:a()}}setTimeout(c,i)})}function uM(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fM(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Fe&&(o.r=ua(o.r),o.g=ua(o.g),o.b=ua(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=Dr(o.r),o.g=Dr(o.g),o.b=Dr(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Xa?Zc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function ua(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Dr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const i0=[.64,.33,.3,.6,.15,.06],a0=[.2126,.7152,.0722],s0=[.3127,.329],r0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Br]:{primaries:i0,whitePoint:s0,transfer:Zc,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:a0,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:i0,whitePoint:s0,transfer:Fe,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:a0,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}});let ur;class hM{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=Xc("canvas")),ur.width=t.width,ur.height=t.height;const a=ur.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=ur}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Xc("canvas");i.width=t.width,i.height=t.height;const a=i.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const l=a.getImageData(0,0,t.width,t.height),c=l.data;for(let f=0;f<c.length;f++)c[f]=ua(c[f]/255)*255;return a.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let a=0;a<i.length;a++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[a]=Math.floor(ua(i[a]/255)*255):i[a]=ua(i[a]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dM=0;class E_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let f=0,d=l.length;f<d;f++)l[f].isDataTexture?c.push(mh(l[f].image)):c.push(mh(l[f]))}else c=mh(l);a.url=c}return i||(t.images[this.uuid]=a),a}}function mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?hM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pM=0;class Xn extends Ir{constructor(t=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,a=Ts,l=Ts,c=Oi,f=As,d=bi,p=fa,m=Xn.DEFAULT_ANISOTROPY,g=Xa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=qa(),this.name="",this.source=new E_(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=l,this.magFilter=c,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==u_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rd:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case od:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rd:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case od:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=u_;Xn.DEFAULT_ANISOTROPY=1;class Ge{constructor(t=0,i=0,a=0,l=1){Ge.prototype.isVector4=!0,this.x=t,this.y=i,this.z=a,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,a,l){return this.x=t,this.y=i,this.z=a,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,a=this.y,l=this.z,c=this.w,f=t.elements;return this.x=f[0]*i+f[4]*a+f[8]*l+f[12]*c,this.y=f[1]*i+f[5]*a+f[9]*l+f[13]*c,this.z=f[2]*i+f[6]*a+f[10]*l+f[14]*c,this.w=f[3]*i+f[7]*a+f[11]*l+f[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,a,l,c;const p=t.elements,m=p[0],g=p[4],v=p[8],x=p[1],S=p[5],E=p[9],b=p[2],M=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-b)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+b)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,w=(S+1)/2,J=(_+1)/2,F=(g+x)/4,P=(v+b)/4,W=(E+M)/4;return N>w&&N>J?N<.01?(a=0,l=.707106781,c=.707106781):(a=Math.sqrt(N),l=F/a,c=P/a):w>J?w<.01?(a=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),a=F/l,c=W/l):J<.01?(a=.707106781,l=.707106781,c=0):(c=Math.sqrt(J),a=P/c,l=W/c),this.set(a,l,c,i),this}let U=Math.sqrt((M-E)*(M-E)+(v-b)*(v-b)+(x-g)*(x-g));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(v-b)/U,this.z=(x-g)/U,this.w=Math.acos((m+S+_-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this.w=t.w+(i.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mM extends Ir{constructor(t=1,i=1,a={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new Ge(0,0,t,i),this.scissorTest=!1,this.viewport=new Ge(0,0,t,i);const l={width:t,height:i,depth:1};a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},a);const c=new Xn(l,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace);c.flipY=!1,c.generateMipmaps=a.generateMipmaps,c.internalFormat=a.internalFormat,this.textures=[];const f=a.count;for(let d=0;d<f;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.depthTexture=a.depthTexture,this.samples=a.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,a=1){if(this.width!==t||this.height!==i||this.depth!==a){this.width=t,this.height=i,this.depth=a;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=a;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let a=0,l=t.textures.length;a<l;a++)this.textures[a]=t.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new E_(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends mM{constructor(t=1,i=1,a={}){super(t,i,a),this.isWebGLRenderTarget=!0}}class b_ extends Xn{constructor(t=null,i=1,a=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:a,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gM extends Xn{constructor(t=null,i=1,a=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:a,depth:l},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ko{constructor(t=0,i=0,a=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=a,this._w=l}static slerpFlat(t,i,a,l,c,f,d){let p=a[l+0],m=a[l+1],g=a[l+2],v=a[l+3];const x=c[f+0],S=c[f+1],E=c[f+2],b=c[f+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v;return}if(d===1){t[i+0]=x,t[i+1]=S,t[i+2]=E,t[i+3]=b;return}if(v!==b||p!==x||m!==S||g!==E){let M=1-d;const _=p*x+m*S+g*E+v*b,U=_>=0?1:-1,N=1-_*_;if(N>Number.EPSILON){const J=Math.sqrt(N),F=Math.atan2(J,_*U);M=Math.sin(M*F)/J,d=Math.sin(d*F)/J}const w=d*U;if(p=p*M+x*w,m=m*M+S*w,g=g*M+E*w,v=v*M+b*w,M===1-d){const J=1/Math.sqrt(p*p+m*m+g*g+v*v);p*=J,m*=J,g*=J,v*=J}}t[i]=p,t[i+1]=m,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,a,l,c,f){const d=a[l],p=a[l+1],m=a[l+2],g=a[l+3],v=c[f],x=c[f+1],S=c[f+2],E=c[f+3];return t[i]=d*E+g*v+p*S-m*x,t[i+1]=p*E+g*x+m*v-d*S,t[i+2]=m*E+g*S+d*x-p*v,t[i+3]=g*E-d*v-p*x-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,a,l){return this._x=t,this._y=i,this._z=a,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const a=t._x,l=t._y,c=t._z,f=t._order,d=Math.cos,p=Math.sin,m=d(a/2),g=d(l/2),v=d(c/2),x=p(a/2),S=p(l/2),E=p(c/2);switch(f){case"XYZ":this._x=x*g*v+m*S*E,this._y=m*S*v-x*g*E,this._z=m*g*E+x*S*v,this._w=m*g*v-x*S*E;break;case"YXZ":this._x=x*g*v+m*S*E,this._y=m*S*v-x*g*E,this._z=m*g*E-x*S*v,this._w=m*g*v+x*S*E;break;case"ZXY":this._x=x*g*v-m*S*E,this._y=m*S*v+x*g*E,this._z=m*g*E+x*S*v,this._w=m*g*v-x*S*E;break;case"ZYX":this._x=x*g*v-m*S*E,this._y=m*S*v+x*g*E,this._z=m*g*E-x*S*v,this._w=m*g*v+x*S*E;break;case"YZX":this._x=x*g*v+m*S*E,this._y=m*S*v+x*g*E,this._z=m*g*E-x*S*v,this._w=m*g*v-x*S*E;break;case"XZY":this._x=x*g*v-m*S*E,this._y=m*S*v-x*g*E,this._z=m*g*E+x*S*v,this._w=m*g*v+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const a=i/2,l=Math.sin(a);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,a=i[0],l=i[4],c=i[8],f=i[1],d=i[5],p=i[9],m=i[2],g=i[6],v=i[10],x=a+d+v;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-p)*S,this._y=(c-m)*S,this._z=(f-l)*S}else if(a>d&&a>v){const S=2*Math.sqrt(1+a-d-v);this._w=(g-p)/S,this._x=.25*S,this._y=(l+f)/S,this._z=(c+m)/S}else if(d>v){const S=2*Math.sqrt(1+d-a-v);this._w=(c-m)/S,this._x=(l+f)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+v-a-d);this._w=(f-l)/S,this._x=(c+m)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let a=t.dot(i)+1;return a<Number.EPSILON?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bn(this.dot(t),-1,1)))}rotateTowards(t,i){const a=this.angleTo(t);if(a===0)return this;const l=Math.min(1,i/a);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const a=t._x,l=t._y,c=t._z,f=t._w,d=i._x,p=i._y,m=i._z,g=i._w;return this._x=a*g+f*d+l*m-c*p,this._y=l*g+f*p+c*d-a*m,this._z=c*g+f*m+a*p-l*d,this._w=f*g-a*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const a=this._x,l=this._y,c=this._z,f=this._w;let d=f*t._w+a*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=f,this._x=a,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*f+i*this._w,this._x=S*a+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),v=Math.sin((1-i)*g)/m,x=Math.sin(i*g)/m;return this._w=f*v+this._w*x,this._x=a*v+this._x*x,this._y=l*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,a){return this.copy(t).slerp(i,a)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),a=Math.random(),l=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,i=0,a=0){H.prototype.isVector3=!0,this.x=t,this.y=i,this.z=a}set(t,i,a){return a===void 0&&(a=this.z),this.x=t,this.y=i,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(l0.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(l0.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,a=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*a+c[6]*l,this.y=c[1]*i+c[4]*a+c[7]*l,this.z=c[2]*i+c[5]*a+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,a=this.y,l=this.z,c=t.elements,f=1/(c[3]*i+c[7]*a+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*a+c[8]*l+c[12])*f,this.y=(c[1]*i+c[5]*a+c[9]*l+c[13])*f,this.z=(c[2]*i+c[6]*a+c[10]*l+c[14])*f,this}applyQuaternion(t){const i=this.x,a=this.y,l=this.z,c=t.x,f=t.y,d=t.z,p=t.w,m=2*(f*l-d*a),g=2*(d*i-c*l),v=2*(c*a-f*i);return this.x=i+p*m+f*v-d*g,this.y=a+p*g+d*m-c*v,this.z=l+p*v+c*g-f*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,a=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*a+c[8]*l,this.y=c[1]*i+c[5]*a+c[9]*l,this.z=c[2]*i+c[6]*a+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Math.max(t,Math.min(i,a)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,a){return this.x=t.x+(i.x-t.x)*a,this.y=t.y+(i.y-t.y)*a,this.z=t.z+(i.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const a=t.x,l=t.y,c=t.z,f=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*f-a*p,this.z=a*d-l*f,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const a=t.dot(this)/i;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const a=this.dot(t)/i;return Math.acos(bn(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,a=this.y-t.y,l=this.z-t.z;return i*i+a*a+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,a){const l=Math.sin(i)*t;return this.x=l*Math.sin(a),this.y=Math.cos(i)*t,this.z=l*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,a){return this.x=t*Math.sin(i),this.y=a,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=a,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,a=Math.sqrt(1-i*i);return this.x=a*Math.cos(t),this.y=i,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gh=new H,l0=new Ko;class Qo{constructor(t=new H(1/0,1/0,1/0),i=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i+=3)this.expandByPoint(yi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,a=t.count;i<a;i++)this.expandByPoint(yi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,a=t.length;i<a;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const a=yi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let f=0,d=c.count;f<d;f++)t.isMesh===!0?t.getVertexPosition(f,yi):yi.fromBufferAttribute(c,f),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),cc.copy(a.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}const l=t.children;for(let c=0,f=l.length;c<f;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,a;return t.normal.x>0?(i=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),i<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),uc.subVectors(this.max,Oo),fr.subVectors(t.a,Oo),hr.subVectors(t.b,Oo),dr.subVectors(t.c,Oo),Ia.subVectors(hr,fr),Fa.subVectors(dr,hr),ms.subVectors(fr,dr);let i=[0,-Ia.z,Ia.y,0,-Fa.z,Fa.y,0,-ms.z,ms.y,Ia.z,0,-Ia.x,Fa.z,0,-Fa.x,ms.z,0,-ms.x,-Ia.y,Ia.x,0,-Fa.y,Fa.x,0,-ms.y,ms.x,0];return!vh(i,fr,hr,dr,uc)||(i=[1,0,0,0,1,0,0,0,1],!vh(i,fr,hr,dr,uc))?!1:(fc.crossVectors(Ia,Fa),i=[fc.x,fc.y,fc.z],vh(i,fr,hr,dr,uc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ea=[new H,new H,new H,new H,new H,new H,new H,new H],yi=new H,cc=new Qo,fr=new H,hr=new H,dr=new H,Ia=new H,Fa=new H,ms=new H,Oo=new H,uc=new H,fc=new H,gs=new H;function vh(o,t,i,a,l){for(let c=0,f=o.length-3;c<=f;c+=3){gs.fromArray(o,c);const d=l.x*Math.abs(gs.x)+l.y*Math.abs(gs.y)+l.z*Math.abs(gs.z),p=t.dot(gs),m=i.dot(gs),g=a.dot(gs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const vM=new Qo,zo=new H,_h=new H;class Jo{constructor(t=new H,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const a=this.center;i!==void 0?a.copy(i):vM.setFromPoints(t).getCenter(a);let l=0;for(let c=0,f=t.length;c<f;c++)l=Math.max(l,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const a=this.center.distanceToSquared(t);return i.copy(t),a>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);const i=zo.lengthSq();if(i>this.radius*this.radius){const a=Math.sqrt(i),l=(a-this.radius)*.5;this.center.addScaledVector(zo,l/a),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(_h)),this.expandByPoint(zo.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new H,xh=new H,hc=new H,Ha=new H,yh=new H,dc=new H,Sh=new H;class qd{constructor(t=new H,i=new H(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const a=i.dot(this.direction);return a<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,i),na.distanceToSquared(t))}distanceSqToSegment(t,i,a,l){xh.copy(t).add(i).multiplyScalar(.5),hc.copy(i).sub(t).normalize(),Ha.copy(this.origin).sub(xh);const c=t.distanceTo(i)*.5,f=-this.direction.dot(hc),d=Ha.dot(this.direction),p=-Ha.dot(hc),m=Ha.lengthSq(),g=Math.abs(1-f*f);let v,x,S,E;if(g>0)if(v=f*p-d,x=f*d-p,E=c*g,v>=0)if(x>=-E)if(x<=E){const b=1/g;v*=b,x*=b,S=v*(v+f*x+2*d)+x*(f*v+x+2*p)+m}else x=c,v=Math.max(0,-(f*x+d)),S=-v*v+x*(x+2*p)+m;else x=-c,v=Math.max(0,-(f*x+d)),S=-v*v+x*(x+2*p)+m;else x<=-E?(v=Math.max(0,-(-f*c+d)),x=v>0?-c:Math.min(Math.max(-c,-p),c),S=-v*v+x*(x+2*p)+m):x<=E?(v=0,x=Math.min(Math.max(-c,-p),c),S=x*(x+2*p)+m):(v=Math.max(0,-(f*c+d)),x=v>0?c:Math.min(Math.max(-c,-p),c),S=-v*v+x*(x+2*p)+m);else x=f>0?-c:c,v=Math.max(0,-(f*x+d)),S=-v*v+x*(x+2*p)+m;return a&&a.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(xh).addScaledVector(hc,x),S}intersectSphere(t,i){na.subVectors(t.center,this.origin);const a=na.dot(this.direction),l=na.dot(na)-a*a,c=t.radius*t.radius;if(l>c)return null;const f=Math.sqrt(c-l),d=a-f,p=a+f;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/i;return a>=0?a:null}intersectPlane(t,i){const a=this.distanceToPlane(t);return a===null?null:this.at(a,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let a,l,c,f,d,p;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(a=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(a=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),g>=0?(c=(t.min.y-x.y)*g,f=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,f=(t.min.y-x.y)*g),a>f||c>l||((c>a||isNaN(a))&&(a=c),(f<l||isNaN(l))&&(l=f),v>=0?(d=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(d=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),a>p||d>l)||((d>a||a!==a)&&(a=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(a>=0?a:l,i)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,i,a,l,c){yh.subVectors(i,t),dc.subVectors(a,t),Sh.crossVectors(yh,dc);let f=this.direction.dot(Sh),d;if(f>0){if(l)return null;d=1}else if(f<0)d=-1,f=-f;else return null;Ha.subVectors(this.origin,t);const p=d*this.direction.dot(dc.crossVectors(Ha,dc));if(p<0)return null;const m=d*this.direction.dot(yh.cross(Ha));if(m<0||p+m>f)return null;const g=-d*Ha.dot(Sh);return g<0?null:this.at(g/f,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(t,i,a,l,c,f,d,p,m,g,v,x,S,E,b,M){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,l,c,f,d,p,m,g,v,x,S,E,b,M)}set(t,i,a,l,c,f,d,p,m,g,v,x,S,E,b,M){const _=this.elements;return _[0]=t,_[4]=i,_[8]=a,_[12]=l,_[1]=c,_[5]=f,_[9]=d,_[13]=p,_[2]=m,_[6]=g,_[10]=v,_[14]=x,_[3]=S,_[7]=E,_[11]=b,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(t){const i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){const i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,a=t.elements,l=1/pr.setFromMatrixColumn(t,0).length(),c=1/pr.setFromMatrixColumn(t,1).length(),f=1/pr.setFromMatrixColumn(t,2).length();return i[0]=a[0]*l,i[1]=a[1]*l,i[2]=a[2]*l,i[3]=0,i[4]=a[4]*c,i[5]=a[5]*c,i[6]=a[6]*c,i[7]=0,i[8]=a[8]*f,i[9]=a[9]*f,i[10]=a[10]*f,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,a=t.x,l=t.y,c=t.z,f=Math.cos(a),d=Math.sin(a),p=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const x=f*g,S=f*v,E=d*g,b=d*v;i[0]=p*g,i[4]=-p*v,i[8]=m,i[1]=S+E*m,i[5]=x-b*m,i[9]=-d*p,i[2]=b-x*m,i[6]=E+S*m,i[10]=f*p}else if(t.order==="YXZ"){const x=p*g,S=p*v,E=m*g,b=m*v;i[0]=x+b*d,i[4]=E*d-S,i[8]=f*m,i[1]=f*v,i[5]=f*g,i[9]=-d,i[2]=S*d-E,i[6]=b+x*d,i[10]=f*p}else if(t.order==="ZXY"){const x=p*g,S=p*v,E=m*g,b=m*v;i[0]=x-b*d,i[4]=-f*v,i[8]=E+S*d,i[1]=S+E*d,i[5]=f*g,i[9]=b-x*d,i[2]=-f*m,i[6]=d,i[10]=f*p}else if(t.order==="ZYX"){const x=f*g,S=f*v,E=d*g,b=d*v;i[0]=p*g,i[4]=E*m-S,i[8]=x*m+b,i[1]=p*v,i[5]=b*m+x,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=f*p}else if(t.order==="YZX"){const x=f*p,S=f*m,E=d*p,b=d*m;i[0]=p*g,i[4]=b-x*v,i[8]=E*v+S,i[1]=v,i[5]=f*g,i[9]=-d*g,i[2]=-m*g,i[6]=S*v+E,i[10]=x-b*v}else if(t.order==="XZY"){const x=f*p,S=f*m,E=d*p,b=d*m;i[0]=p*g,i[4]=-v,i[8]=m*g,i[1]=x*v+b,i[5]=f*g,i[9]=S*v-E,i[2]=E*v-S,i[6]=d*g,i[10]=b*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_M,t,xM)}lookAt(t,i,a){const l=this.elements;return Jn.subVectors(t,i),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ga.crossVectors(a,Jn),Ga.lengthSq()===0&&(Math.abs(a.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ga.crossVectors(a,Jn)),Ga.normalize(),pc.crossVectors(Jn,Ga),l[0]=Ga.x,l[4]=pc.x,l[8]=Jn.x,l[1]=Ga.y,l[5]=pc.y,l[9]=Jn.y,l[2]=Ga.z,l[6]=pc.z,l[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const a=t.elements,l=i.elements,c=this.elements,f=a[0],d=a[4],p=a[8],m=a[12],g=a[1],v=a[5],x=a[9],S=a[13],E=a[2],b=a[6],M=a[10],_=a[14],U=a[3],N=a[7],w=a[11],J=a[15],F=l[0],P=l[4],W=l[8],L=l[12],D=l[1],V=l[5],ct=l[9],rt=l[13],pt=l[2],_t=l[6],B=l[10],k=l[14],X=l[3],mt=l[7],Mt=l[11],z=l[15];return c[0]=f*F+d*D+p*pt+m*X,c[4]=f*P+d*V+p*_t+m*mt,c[8]=f*W+d*ct+p*B+m*Mt,c[12]=f*L+d*rt+p*k+m*z,c[1]=g*F+v*D+x*pt+S*X,c[5]=g*P+v*V+x*_t+S*mt,c[9]=g*W+v*ct+x*B+S*Mt,c[13]=g*L+v*rt+x*k+S*z,c[2]=E*F+b*D+M*pt+_*X,c[6]=E*P+b*V+M*_t+_*mt,c[10]=E*W+b*ct+M*B+_*Mt,c[14]=E*L+b*rt+M*k+_*z,c[3]=U*F+N*D+w*pt+J*X,c[7]=U*P+N*V+w*_t+J*mt,c[11]=U*W+N*ct+w*B+J*Mt,c[15]=U*L+N*rt+w*k+J*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],a=t[4],l=t[8],c=t[12],f=t[1],d=t[5],p=t[9],m=t[13],g=t[2],v=t[6],x=t[10],S=t[14],E=t[3],b=t[7],M=t[11],_=t[15];return E*(+c*p*v-l*m*v-c*d*x+a*m*x+l*d*S-a*p*S)+b*(+i*p*S-i*m*x+c*f*x-l*f*S+l*m*g-c*p*g)+M*(+i*m*v-i*d*S-c*f*v+a*f*S+c*d*g-a*m*g)+_*(-l*d*g-i*p*v+i*d*x+l*f*v-a*f*x+a*p*g)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=a),this}invert(){const t=this.elements,i=t[0],a=t[1],l=t[2],c=t[3],f=t[4],d=t[5],p=t[6],m=t[7],g=t[8],v=t[9],x=t[10],S=t[11],E=t[12],b=t[13],M=t[14],_=t[15],U=v*M*m-b*x*m+b*p*S-d*M*S-v*p*_+d*x*_,N=E*x*m-g*M*m-E*p*S+f*M*S+g*p*_-f*x*_,w=g*b*m-E*v*m+E*d*S-f*b*S-g*d*_+f*v*_,J=E*v*p-g*b*p-E*d*x+f*b*x+g*d*M-f*v*M,F=i*U+a*N+l*w+c*J;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return t[0]=U*P,t[1]=(b*x*c-v*M*c-b*l*S+a*M*S+v*l*_-a*x*_)*P,t[2]=(d*M*c-b*p*c+b*l*m-a*M*m-d*l*_+a*p*_)*P,t[3]=(v*p*c-d*x*c-v*l*m+a*x*m+d*l*S-a*p*S)*P,t[4]=N*P,t[5]=(g*M*c-E*x*c+E*l*S-i*M*S-g*l*_+i*x*_)*P,t[6]=(E*p*c-f*M*c-E*l*m+i*M*m+f*l*_-i*p*_)*P,t[7]=(f*x*c-g*p*c+g*l*m-i*x*m-f*l*S+i*p*S)*P,t[8]=w*P,t[9]=(E*v*c-g*b*c-E*a*S+i*b*S+g*a*_-i*v*_)*P,t[10]=(f*b*c-E*d*c+E*a*m-i*b*m-f*a*_+i*d*_)*P,t[11]=(g*d*c-f*v*c-g*a*m+i*v*m+f*a*S-i*d*S)*P,t[12]=J*P,t[13]=(g*b*l-E*v*l+E*a*x-i*b*x-g*a*M+i*v*M)*P,t[14]=(E*d*l-f*b*l-E*a*p+i*b*p+f*a*M-i*d*M)*P,t[15]=(f*v*l-g*d*l+g*a*p-i*v*p-f*a*x+i*d*x)*P,this}scale(t){const i=this.elements,a=t.x,l=t.y,c=t.z;return i[0]*=a,i[4]*=l,i[8]*=c,i[1]*=a,i[5]*=l,i[9]*=c,i[2]*=a,i[6]*=l,i[10]*=c,i[3]*=a,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,l))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const a=Math.cos(i),l=Math.sin(i),c=1-a,f=t.x,d=t.y,p=t.z,m=c*f,g=c*d;return this.set(m*f+a,m*d-l*p,m*p+l*d,0,m*d+l*p,g*d+a,g*p-l*f,0,m*p-l*d,g*p+l*f,c*p*p+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,l,c,f){return this.set(1,a,c,0,t,1,f,0,i,l,1,0,0,0,0,1),this}compose(t,i,a){const l=this.elements,c=i._x,f=i._y,d=i._z,p=i._w,m=c+c,g=f+f,v=d+d,x=c*m,S=c*g,E=c*v,b=f*g,M=f*v,_=d*v,U=p*m,N=p*g,w=p*v,J=a.x,F=a.y,P=a.z;return l[0]=(1-(b+_))*J,l[1]=(S+w)*J,l[2]=(E-N)*J,l[3]=0,l[4]=(S-w)*F,l[5]=(1-(x+_))*F,l[6]=(M+U)*F,l[7]=0,l[8]=(E+N)*P,l[9]=(M-U)*P,l[10]=(1-(x+b))*P,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,a){const l=this.elements;let c=pr.set(l[0],l[1],l[2]).length();const f=pr.set(l[4],l[5],l[6]).length(),d=pr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Si.copy(this);const m=1/c,g=1/f,v=1/d;return Si.elements[0]*=m,Si.elements[1]*=m,Si.elements[2]*=m,Si.elements[4]*=g,Si.elements[5]*=g,Si.elements[6]*=g,Si.elements[8]*=v,Si.elements[9]*=v,Si.elements[10]*=v,i.setFromRotationMatrix(Si),a.x=c,a.y=f,a.z=d,this}makePerspective(t,i,a,l,c,f,d=la){const p=this.elements,m=2*c/(i-t),g=2*c/(a-l),v=(i+t)/(i-t),x=(a+l)/(a-l);let S,E;if(d===la)S=-(f+c)/(f-c),E=-2*f*c/(f-c);else if(d===kc)S=-f/(f-c),E=-f*c/(f-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,a,l,c,f,d=la){const p=this.elements,m=1/(i-t),g=1/(a-l),v=1/(f-c),x=(i+t)*m,S=(a+l)*g;let E,b;if(d===la)E=(f+c)*v,b=-2*v;else if(d===kc)E=c*v,b=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=b,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,a=t.elements;for(let l=0;l<16;l++)if(i[l]!==a[l])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){const a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}}const pr=new H,Si=new ke,_M=new H(0,0,0),xM=new H(1,1,1),Ga=new H,pc=new H,Jn=new H,c0=new ke,u0=new Ko;class ha{constructor(t=0,i=0,a=0,l=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,l=this._order){return this._x=t,this._y=i,this._z=a,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){const l=t.elements,c=l[0],f=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-f,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(bn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-bn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-bn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return c0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c0,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return u0.setFromEuler(this),this.setFromQuaternion(u0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class T_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yM=0;const f0=new H,mr=new Ko,ia=new ke,mc=new H,Po=new H,SM=new H,MM=new Ko,h0=new H(1,0,0),d0=new H(0,1,0),p0=new H(0,0,1),m0={type:"added"},EM={type:"removed"},gr={type:"childadded",child:null},Mh={type:"childremoved",child:null};class un extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new H,i=new ha,a=new Ko,l=new H(1,1,1);function c(){a.setFromEuler(i,!1)}function f(){i.setFromQuaternion(a,void 0,!1)}i._onChange(c),a._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ke},normalMatrix:{value:new le}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new T_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return mr.setFromAxisAngle(t,i),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,i){return mr.setFromAxisAngle(t,i),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(h0,t)}rotateY(t){return this.rotateOnAxis(d0,t)}rotateZ(t){return this.rotateOnAxis(p0,t)}translateOnAxis(t,i){return f0.copy(t).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(h0,t)}translateY(t){return this.translateOnAxis(d0,t)}translateZ(t){return this.translateOnAxis(p0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?mc.copy(t):mc.set(t,i,a);const l=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Po,mc,this.up):ia.lookAt(mc,Po,this.up),this.quaternion.setFromRotationMatrix(ia),l&&(ia.extractRotation(l.matrixWorld),mr.setFromRotationMatrix(ia),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(m0),gr.child=t,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(EM),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(m0),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,l=this.children.length;a<l;a++){const f=this.children[a].getObjectByProperty(t,i);if(f!==void 0)return f}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,t,SM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,MM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let a=0,l=i.length;a<l;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=f(t.geometries),p=f(t.materials),m=f(t.textures),g=f(t.images),v=f(t.shapes),x=f(t.skeletons),S=f(t.animations),E=f(t.nodes);d.length>0&&(a.geometries=d),p.length>0&&(a.materials=p),m.length>0&&(a.textures=m),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),x.length>0&&(a.skeletons=x),S.length>0&&(a.animations=S),E.length>0&&(a.nodes=E)}return a.object=l,a;function f(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){const l=t.children[a];this.add(l.clone())}return this}}un.DEFAULT_UP=new H(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mi=new H,aa=new H,Eh=new H,sa=new H,vr=new H,_r=new H,g0=new H,bh=new H,Th=new H,Ah=new H,Rh=new Ge,Ch=new Ge,wh=new Ge;class di{constructor(t=new H,i=new H,a=new H){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,l){l.subVectors(a,i),Mi.subVectors(t,i),l.cross(Mi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,a,l,c){Mi.subVectors(l,i),aa.subVectors(a,i),Eh.subVectors(t,i);const f=Mi.dot(Mi),d=Mi.dot(aa),p=Mi.dot(Eh),m=aa.dot(aa),g=aa.dot(Eh),v=f*m-d*d;if(v===0)return c.set(0,0,0),null;const x=1/v,S=(m*p-d*g)*x,E=(f*g-d*p)*x;return c.set(1-S-E,E,S)}static containsPoint(t,i,a,l){return this.getBarycoord(t,i,a,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,i,a,l,c,f,d,p){return this.getBarycoord(t,i,a,l,sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,sa.x),p.addScaledVector(f,sa.y),p.addScaledVector(d,sa.z),p)}static getInterpolatedAttribute(t,i,a,l,c,f){return Rh.setScalar(0),Ch.setScalar(0),wh.setScalar(0),Rh.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,a),wh.fromBufferAttribute(t,l),f.setScalar(0),f.addScaledVector(Rh,c.x),f.addScaledVector(Ch,c.y),f.addScaledVector(wh,c.z),f}static isFrontFacing(t,i,a,l){return Mi.subVectors(a,i),aa.subVectors(t,i),Mi.cross(aa).dot(l)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,l){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,a,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),Mi.cross(aa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return di.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,l,c){return di.getInterpolation(t,this.a,this.b,this.c,i,a,l,c)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const a=this.a,l=this.b,c=this.c;let f,d;vr.subVectors(l,a),_r.subVectors(c,a),bh.subVectors(t,a);const p=vr.dot(bh),m=_r.dot(bh);if(p<=0&&m<=0)return i.copy(a);Th.subVectors(t,l);const g=vr.dot(Th),v=_r.dot(Th);if(g>=0&&v<=g)return i.copy(l);const x=p*v-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),i.copy(a).addScaledVector(vr,f);Ah.subVectors(t,c);const S=vr.dot(Ah),E=_r.dot(Ah);if(E>=0&&S<=E)return i.copy(c);const b=S*m-p*E;if(b<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(a).addScaledVector(_r,d);const M=g*E-S*v;if(M<=0&&v-g>=0&&S-E>=0)return g0.subVectors(c,l),d=(v-g)/(v-g+(S-E)),i.copy(l).addScaledVector(g0,d);const _=1/(M+b+x);return f=b*_,d=x*_,i.copy(a).addScaledVector(vr,f).addScaledVector(_r,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Va={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Dh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class pe{constructor(t,i,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,a)}set(t,i,a){if(i===void 0&&a===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,i),this}setRGB(t,i,a,l=Ee.workingColorSpace){return this.r=t,this.g=i,this.b=a,Ee.toWorkingColorSpace(this,l),this}setHSL(t,i,a,l=Ee.workingColorSpace){if(t=oM(t,1),i=bn(i,0,1),a=bn(a,0,1),i===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+i):a+i-a*i,f=2*a-c;this.r=Dh(f,c,t+1/3),this.g=Dh(f,c,t),this.b=Dh(f,c,t-1/3)}return Ee.toWorkingColorSpace(this,l),this}setStyle(t,i=hi){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const f=l[1],d=l[2];switch(f){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],f=c.length;if(f===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(f===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=hi){const a=A_[t.toLowerCase()];return a!==void 0?this.setHex(a,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Ee.fromWorkingColorSpace(Dn.copy(this),t),Math.round(bn(Dn.r*255,0,255))*65536+Math.round(bn(Dn.g*255,0,255))*256+Math.round(bn(Dn.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Dn.copy(this),i);const a=Dn.r,l=Dn.g,c=Dn.b,f=Math.max(a,l,c),d=Math.min(a,l,c);let p,m;const g=(d+f)/2;if(d===f)p=0,m=0;else{const v=f-d;switch(m=g<=.5?v/(f+d):v/(2-f-d),f){case a:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-a)/v+2;break;case c:p=(a-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=g,t}getRGB(t,i=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Dn.copy(this),i),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=hi){Ee.fromWorkingColorSpace(Dn.copy(this),t);const i=Dn.r,a=Dn.g,l=Dn.b;return t!==hi?`color(${t} ${i.toFixed(3)} ${a.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(a*255)},${Math.round(l*255)})`}offsetHSL(t,i,a){return this.getHSL(Va),this.setHSL(Va.h+t,Va.s+i,Va.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,a){return this.r=t.r+(i.r-t.r)*a,this.g=t.g+(i.g-t.g)*a,this.b=t.b+(i.b-t.b)*a,this}lerpHSL(t,i){this.getHSL(Va),t.getHSL(gc);const a=dh(Va.h,gc.h,i),l=dh(Va.s,gc.s,i),c=dh(Va.l,gc.l,i);return this.setHSL(a,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,a=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*a+c[6]*l,this.g=c[1]*i+c[4]*a+c[7]*l,this.b=c[2]*i+c[5]*a+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new pe;pe.NAMES=A_;let bM=0;class ws extends Ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=qa(),this.name="",this.blending=Cr,this.side=Ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Kh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=t0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const a=t[i];if(a===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(a):l&&l.isVector3&&a&&a.isVector3?l.copy(a):this[i]=a}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const a={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(a.blending=this.blending),this.side!==Ya&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Zh&&(a.blendSrc=this.blendSrc),this.blendDst!==Kh&&(a.blendDst=this.blendDst),this.blendEquation!==Es&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==t0&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function l(c){const f=[];for(const d in c){const p=c[d];delete p.metadata,f.push(p)}return f}if(i){const c=l(t.textures),f=l(t.images);c.length>0&&(a.textures=c),f.length>0&&(a.images=f)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let a=null;if(i!==null){const l=i.length;a=new Array(l);for(let c=0;c!==l;++c)a[c]=i[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ei extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=c_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const rn=new H,vc=new zt;class ti{constructor(t,i,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=a,this.usage=Od,this.updateRanges=[],this.gpuType=oa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,a){t*=this.itemSize,a*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[a+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,a=this.count;i<a;i++)vc.fromBufferAttribute(this,i),vc.applyMatrix3(t),this.setXY(i,vc.x,vc.y);else if(this.itemSize===3)for(let i=0,a=this.count;i<a;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix3(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let i=0,a=this.count;i<a;i++)rn.fromBufferAttribute(this,i),rn.applyMatrix4(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)rn.fromBufferAttribute(this,i),rn.applyNormalMatrix(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)rn.fromBufferAttribute(this,i),rn.transformDirection(t),this.setXYZ(i,rn.x,rn.y,rn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let a=this.array[t*this.itemSize+i];return this.normalized&&(a=Li(a,this.array)),a}setComponent(t,i,a){return this.normalized&&(a=He(a,this.array)),this.array[t*this.itemSize+i]=a,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Li(i,this.array)),i}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Li(i,this.array)),i}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Li(i,this.array)),i}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Li(i,this.array)),i}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,a){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),a=He(a,this.array)),this.array[t+0]=i,this.array[t+1]=a,this}setXYZ(t,i,a,l){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),a=He(a,this.array),l=He(l,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=l,this}setXYZW(t,i,a,l,c){return t*=this.itemSize,this.normalized&&(i=He(i,this.array),a=He(a,this.array),l=He(l,this.array),c=He(c,this.array)),this.array[t+0]=i,this.array[t+1]=a,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Od&&(t.usage=this.usage),t}}class R_ extends ti{constructor(t,i,a){super(new Uint16Array(t),i,a)}}class C_ extends ti{constructor(t,i,a){super(new Uint32Array(t),i,a)}}class Ze extends ti{constructor(t,i,a){super(new Float32Array(t),i,a)}}let TM=0;const fi=new ke,Nh=new un,xr=new H,$n=new Qo,Bo=new Qo,mn=new H;class Nn extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M_(t)?C_:R_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new le().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,i,a){return fi.makeTranslation(t,i,a),this.applyMatrix4(fi),this}scale(t,i,a){return fi.makeScale(t,i,a),this.applyMatrix4(fi),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const a=[];for(let l=0,c=t.length;l<c;l++){const f=t[l];a.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Ze(a,3))}else{for(let a=0,l=i.count;a<l;a++){const c=t[a];i.setXYZ(a,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,l=i.length;a<l;a++){const c=i[a];$n.setFromBufferAttribute(c),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const a=this.boundingSphere.center;if($n.setFromBufferAttribute(t),i)for(let c=0,f=i.length;c<f;c++){const d=i[c];Bo.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors($n.min,Bo.min),$n.expandByPoint(mn),mn.addVectors($n.max,Bo.max),$n.expandByPoint(mn)):($n.expandByPoint(Bo.min),$n.expandByPoint(Bo.max))}$n.getCenter(a);let l=0;for(let c=0,f=t.count;c<f;c++)mn.fromBufferAttribute(t,c),l=Math.max(l,a.distanceToSquared(mn));if(i)for(let c=0,f=i.length;c<f;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)mn.fromBufferAttribute(d,m),p&&(xr.fromBufferAttribute(t,m),mn.add(xr)),l=Math.max(l,a.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*a.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let W=0;W<a.count;W++)d[W]=new H,p[W]=new H;const m=new H,g=new H,v=new H,x=new zt,S=new zt,E=new zt,b=new H,M=new H;function _(W,L,D){m.fromBufferAttribute(a,W),g.fromBufferAttribute(a,L),v.fromBufferAttribute(a,D),x.fromBufferAttribute(c,W),S.fromBufferAttribute(c,L),E.fromBufferAttribute(c,D),g.sub(m),v.sub(m),S.sub(x),E.sub(x);const V=1/(S.x*E.y-E.x*S.y);isFinite(V)&&(b.copy(g).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(V),M.copy(v).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(V),d[W].add(b),d[L].add(b),d[D].add(b),p[W].add(M),p[L].add(M),p[D].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let W=0,L=U.length;W<L;++W){const D=U[W],V=D.start,ct=D.count;for(let rt=V,pt=V+ct;rt<pt;rt+=3)_(t.getX(rt+0),t.getX(rt+1),t.getX(rt+2))}const N=new H,w=new H,J=new H,F=new H;function P(W){J.fromBufferAttribute(l,W),F.copy(J);const L=d[W];N.copy(L),N.sub(J.multiplyScalar(J.dot(L))).normalize(),w.crossVectors(F,L);const V=w.dot(p[W])<0?-1:1;f.setXYZW(W,N.x,N.y,N.z,V)}for(let W=0,L=U.length;W<L;++W){const D=U[W],V=D.start,ct=D.count;for(let rt=V,pt=V+ct;rt<pt;rt+=3)P(t.getX(rt+0)),P(t.getX(rt+1)),P(t.getX(rt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new ti(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let x=0,S=a.count;x<S;x++)a.setXYZ(x,0,0,0);const l=new H,c=new H,f=new H,d=new H,p=new H,m=new H,g=new H,v=new H;if(t)for(let x=0,S=t.count;x<S;x+=3){const E=t.getX(x+0),b=t.getX(x+1),M=t.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),g.subVectors(f,c),v.subVectors(l,c),g.cross(v),d.fromBufferAttribute(a,E),p.fromBufferAttribute(a,b),m.fromBufferAttribute(a,M),d.add(g),p.add(g),m.add(g),a.setXYZ(E,d.x,d.y,d.z),a.setXYZ(b,p.x,p.y,p.z),a.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),f.fromBufferAttribute(i,x+2),g.subVectors(f,c),v.subVectors(l,c),g.cross(v),a.setXYZ(x+0,g.x,g.y,g.z),a.setXYZ(x+1,g.x,g.y,g.z),a.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)mn.fromBufferAttribute(t,i),mn.normalize(),t.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function t(d,p){const m=d.array,g=d.itemSize,v=d.normalized,x=new m.constructor(p.length*g);let S=0,E=0;for(let b=0,M=p.length;b<M;b++){d.isInterleavedBufferAttribute?S=p[b]*d.data.stride+d.offset:S=p[b]*g;for(let _=0;_<g;_++)x[E++]=m[S++]}return new ti(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Nn,a=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,a);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let g=0,v=m.length;g<v;g++){const x=m[g],S=t(x,a);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const a=this.attributes;for(const p in a){const m=a[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let v=0,x=m.length;v<x;v++){const S=m[v];g.push(S.toJSON(t.data))}g.length>0&&(l[p]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(t.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone(i));const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let x=0,S=v.length;x<S;x++)g.push(v[x].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const f=t.groups;for(let m=0,g=f.length;m<g;m++){const v=f[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const v0=new ke,vs=new qd,_c=new Jo,_0=new H,xc=new H,yc=new H,Sc=new H,Uh=new H,Mc=new H,x0=new H,Ec=new H;class gn extends un{constructor(t=new Nn,i=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const a=this.geometry,l=a.attributes.position,c=a.morphAttributes.position,f=a.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Mc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const g=d[p],v=c[p];g!==0&&(Uh.fromBufferAttribute(v,t),f?Mc.addScaledVector(Uh,g):Mc.addScaledVector(Uh.sub(i),g))}i.add(Mc)}return i}raycast(t,i){const a=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),_c.copy(a.boundingSphere),_c.applyMatrix4(c),vs.copy(t.ray).recast(t.near),!(_c.containsPoint(vs.origin)===!1&&(vs.intersectSphere(_c,_0)===null||vs.origin.distanceToSquared(_0)>(t.far-t.near)**2))&&(v0.copy(c).invert(),vs.copy(t.ray).applyMatrix4(v0),!(a.boundingBox!==null&&vs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,i,vs)))}_computeIntersections(t,i,a){let l;const c=this.geometry,f=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(f))for(let E=0,b=x.length;E<b;E++){const M=x[E],_=f[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,J=N;w<J;w+=3){const F=d.getX(w),P=d.getX(w+1),W=d.getX(w+2);l=bc(this,_,t,a,m,g,v,F,P,W),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let M=E,_=b;M<_;M+=3){const U=d.getX(M),N=d.getX(M+1),w=d.getX(M+2);l=bc(this,f,t,a,m,g,v,U,N,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(f))for(let E=0,b=x.length;E<b;E++){const M=x[E],_=f[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,J=N;w<J;w+=3){const F=w,P=w+1,W=w+2;l=bc(this,_,t,a,m,g,v,F,P,W),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),b=Math.min(p.count,S.start+S.count);for(let M=E,_=b;M<_;M+=3){const U=M,N=M+1,w=M+2;l=bc(this,f,t,a,m,g,v,U,N,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function AM(o,t,i,a,l,c,f,d){let p;if(t.side===kn?p=a.intersectTriangle(f,c,l,!0,d):p=a.intersectTriangle(l,c,f,t.side===Ya,d),p===null)return null;Ec.copy(d),Ec.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Ec);return m<i.near||m>i.far?null:{distance:m,point:Ec.clone(),object:o}}function bc(o,t,i,a,l,c,f,d,p,m){o.getVertexPosition(d,xc),o.getVertexPosition(p,yc),o.getVertexPosition(m,Sc);const g=AM(o,t,i,a,xc,yc,Sc,x0);if(g){const v=new H;di.getBarycoord(x0,xc,yc,Sc,v),l&&(g.uv=di.getInterpolatedAttribute(l,d,p,m,v,new zt)),c&&(g.uv1=di.getInterpolatedAttribute(c,d,p,m,v,new zt)),f&&(g.normal=di.getInterpolatedAttribute(f,d,p,m,v,new H),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new H,materialIndex:0};di.getNormal(xc,yc,Sc,x.normal),g.face=x,g.barycoord=v}return g}class Za extends Nn{constructor(t=1,i=1,a=1,l=1,c=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:l,heightSegments:c,depthSegments:f};const d=this;l=Math.floor(l),c=Math.floor(c),f=Math.floor(f);const p=[],m=[],g=[],v=[];let x=0,S=0;E("z","y","x",-1,-1,a,i,t,f,c,0),E("z","y","x",1,-1,a,i,-t,f,c,1),E("x","z","y",1,1,t,a,i,l,f,2),E("x","z","y",1,-1,t,a,-i,l,f,3),E("x","y","z",1,-1,t,i,a,l,c,4),E("x","y","z",-1,-1,t,i,-a,l,c,5),this.setIndex(p),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(v,2));function E(b,M,_,U,N,w,J,F,P,W,L){const D=w/P,V=J/W,ct=w/2,rt=J/2,pt=F/2,_t=P+1,B=W+1;let k=0,X=0;const mt=new H;for(let Mt=0;Mt<B;Mt++){const z=Mt*V-rt;for(let nt=0;nt<_t;nt++){const yt=nt*D-ct;mt[b]=yt*U,mt[M]=z*N,mt[_]=pt,m.push(mt.x,mt.y,mt.z),mt[b]=0,mt[M]=0,mt[_]=F>0?1:-1,g.push(mt.x,mt.y,mt.z),v.push(nt/P),v.push(1-Mt/W),k+=1}}for(let Mt=0;Mt<W;Mt++)for(let z=0;z<P;z++){const nt=x+z+_t*Mt,yt=x+z+_t*(Mt+1),Q=x+(z+1)+_t*(Mt+1),ut=x+(z+1)+_t*Mt;p.push(nt,yt,ut),p.push(yt,Q,ut),X+=6}d.addGroup(S,X,L),S+=X,x+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(o){const t={};for(const i in o){t[i]={};for(const a in o[i]){const l=o[i][a];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=l.clone():Array.isArray(l)?t[i][a]=l.slice():t[i][a]=l}}return t}function On(o){const t={};for(let i=0;i<o.length;i++){const a=Pr(o[i]);for(const l in a)t[l]=a[l]}return t}function RM(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function w_(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const CM={clone:Pr,merge:On};var wM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ka extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wM,this.fragmentShader=DM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=RM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const f=this.uniforms[l].value;f&&f.isTexture?i.uniforms[l]={type:"t",value:f.toJSON(t).uuid}:f&&f.isColor?i.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?i.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?i.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?i.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?i.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?i.uniforms[l]={type:"m4",value:f.toArray()}:i.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const a={};for(const l in this.extensions)this.extensions[l]===!0&&(a[l]=!0);return Object.keys(a).length>0&&(i.extensions=a),i}}class D_ extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=la}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ka=new H,y0=new zt,S0=new zt;class Vn extends D_{constructor(t=50,i=1,a=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=zd*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,a){ka.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ka.x,ka.y).multiplyScalar(-t/ka.z),ka.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ka.x,ka.y).multiplyScalar(-t/ka.z)}getViewSize(t,i){return this.getViewBounds(t,y0,S0),i.subVectors(S0,y0)}setViewOffset(t,i,a,l,c,f){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(hh*.5*this.fov)/this.zoom,a=2*i,l=this.aspect*a,c=-.5*l;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;c+=f.offsetX*l/p,i-=f.offsetY*a/m,l*=f.width/p,a*=f.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-a,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const yr=-90,Sr=1;class NM extends un{constructor(t,i,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Vn(yr,Sr,t,i);l.layers=this.layers,this.add(l);const c=new Vn(yr,Sr,t,i);c.layers=this.layers,this.add(c);const f=new Vn(yr,Sr,t,i);f.layers=this.layers,this.add(f);const d=new Vn(yr,Sr,t,i);d.layers=this.layers,this.add(d);const p=new Vn(yr,Sr,t,i);p.layers=this.layers,this.add(p);const m=new Vn(yr,Sr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[a,l,c,f,d,p]=i;for(const m of i)this.remove(m);if(t===la)a.up.set(0,1,0),a.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===kc)a.up.set(0,-1,0),a.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,f,d,p,m,g]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const b=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,l),t.render(i,c),t.setRenderTarget(a,1,l),t.render(i,f),t.setRenderTarget(a,2,l),t.render(i,d),t.setRenderTarget(a,3,l),t.render(i,p),t.setRenderTarget(a,4,l),t.render(i,m),a.texture.generateMipmaps=b,t.setRenderTarget(a,5,l),t.render(i,g),t.setRenderTarget(v,x,S),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class N_ extends Xn{constructor(t,i,a,l,c,f,d,p,m,g){t=t!==void 0?t:[],i=i!==void 0?i:Ur,super(t,i,a,l,c,f,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class UM extends Cs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},l=[a,a,a,a,a,a];this.texture=new N_(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Oi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Za(5,5,5),c=new Ka({name:"CubemapFromEquirect",uniforms:Pr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:kn,blending:ja});c.uniforms.tEquirect.value=i;const f=new gn(l,c),d=i.minFilter;return i.minFilter===As&&(i.minFilter=Oi),new NM(1,10,this).update(t,f),i.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(t,i,a,l){const c=t.getRenderTarget();for(let f=0;f<6;f++)t.setRenderTarget(this,f),t.clear(i,a,l);t.setRenderTarget(c)}}const Lh=new H,LM=new H,OM=new le;class Ss{constructor(t=new H(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,a,l){return this.normal.set(t,i,a),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,a){const l=Lh.subVectors(a,i).cross(LM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const a=t.delta(Lh),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return i<0&&a>0||a<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const a=i||OM.getNormalMatrix(t),l=this.coplanarPoint(Lh).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Jo,Tc=new H;class Yd{constructor(t=new Ss,i=new Ss,a=new Ss,l=new Ss,c=new Ss,f=new Ss){this.planes=[t,i,a,l,c,f]}set(t,i,a,l,c,f){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(a),d[3].copy(l),d[4].copy(c),d[5].copy(f),this}copy(t){const i=this.planes;for(let a=0;a<6;a++)i[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,i=la){const a=this.planes,l=t.elements,c=l[0],f=l[1],d=l[2],p=l[3],m=l[4],g=l[5],v=l[6],x=l[7],S=l[8],E=l[9],b=l[10],M=l[11],_=l[12],U=l[13],N=l[14],w=l[15];if(a[0].setComponents(p-c,x-m,M-S,w-_).normalize(),a[1].setComponents(p+c,x+m,M+S,w+_).normalize(),a[2].setComponents(p+f,x+g,M+E,w+U).normalize(),a[3].setComponents(p-f,x-g,M-E,w-U).normalize(),a[4].setComponents(p-d,x-v,M-b,w-N).normalize(),i===la)a[5].setComponents(p+d,x+v,M+b,w+N).normalize();else if(i===kc)a[5].setComponents(d,v,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const i=this.planes,a=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(a)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let a=0;a<6;a++){const l=i[a];if(Tc.x=l.normal.x>0?t.max.x:t.min.x,Tc.y=l.normal.y>0?t.max.y:t.min.y,Tc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let a=0;a<6;a++)if(i[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function U_(){let o=null,t=!1,i=null,a=null;function l(c,f){i(c,f),a=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(a=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function zM(o){const t=new WeakMap;function i(d,p){const m=d.array,g=d.usage,v=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,g),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function a(d,p,m){const g=p.array,v=p.updateRanges;if(o.bindBuffer(m,d),v.length===0)o.bufferSubData(m,0,g);else{v.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<v.length;S++){const E=v[x],b=v[S];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++x,v[x]=b)}v.length=x+1;for(let S=0,E=v.length;S<E;S++){const b=v[S];o.bufferSubData(m,b.start*g.BYTES_PER_ELEMENT,g,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function f(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=t.get(d);(!g||g.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:f}}class Kc extends Nn{constructor(t=1,i=1,a=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:l};const c=t/2,f=i/2,d=Math.floor(a),p=Math.floor(l),m=d+1,g=p+1,v=t/d,x=i/p,S=[],E=[],b=[],M=[];for(let _=0;_<g;_++){const U=_*x-f;for(let N=0;N<m;N++){const w=N*v-c;E.push(w,-U,0),b.push(0,0,1),M.push(N/d),M.push(1-_/p)}}for(let _=0;_<p;_++)for(let U=0;U<d;U++){const N=U+m*_,w=U+m*(_+1),J=U+1+m*(_+1),F=U+1+m*_;S.push(N,w,F),S.push(w,J,F)}this.setIndex(S),this.setAttribute("position",new Ze(E,3)),this.setAttribute("normal",new Ze(b,3)),this.setAttribute("uv",new Ze(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.width,t.height,t.widthSegments,t.heightSegments)}}var PM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,IM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ZM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,KM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,aE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hE="gl_FragColor = linearToOutputTexel( gl_FragColor );",dE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_E=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ME=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,CE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,OE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,PE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,BE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,JE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ab=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ub=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Db=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:PM,alphahash_pars_fragment:BM,alphamap_fragment:IM,alphamap_pars_fragment:FM,alphatest_fragment:HM,alphatest_pars_fragment:GM,aomap_fragment:VM,aomap_pars_fragment:kM,batching_pars_vertex:XM,batching_vertex:jM,begin_vertex:WM,beginnormal_vertex:qM,bsdfs:YM,iridescence_fragment:ZM,bumpmap_pars_fragment:KM,clipping_planes_fragment:QM,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:tE,color_fragment:eE,color_pars_fragment:nE,color_pars_vertex:iE,color_vertex:aE,common:sE,cube_uv_reflection_fragment:rE,defaultnormal_vertex:oE,displacementmap_pars_vertex:lE,displacementmap_vertex:cE,emissivemap_fragment:uE,emissivemap_pars_fragment:fE,colorspace_fragment:hE,colorspace_pars_fragment:dE,envmap_fragment:pE,envmap_common_pars_fragment:mE,envmap_pars_fragment:gE,envmap_pars_vertex:vE,envmap_physical_pars_fragment:CE,envmap_vertex:_E,fog_vertex:xE,fog_pars_vertex:yE,fog_fragment:SE,fog_pars_fragment:ME,gradientmap_pars_fragment:EE,lightmap_pars_fragment:bE,lights_lambert_fragment:TE,lights_lambert_pars_fragment:AE,lights_pars_begin:RE,lights_toon_fragment:wE,lights_toon_pars_fragment:DE,lights_phong_fragment:NE,lights_phong_pars_fragment:UE,lights_physical_fragment:LE,lights_physical_pars_fragment:OE,lights_fragment_begin:zE,lights_fragment_maps:PE,lights_fragment_end:BE,logdepthbuf_fragment:IE,logdepthbuf_pars_fragment:FE,logdepthbuf_pars_vertex:HE,logdepthbuf_vertex:GE,map_fragment:VE,map_pars_fragment:kE,map_particle_fragment:XE,map_particle_pars_fragment:jE,metalnessmap_fragment:WE,metalnessmap_pars_fragment:qE,morphinstance_vertex:YE,morphcolor_vertex:ZE,morphnormal_vertex:KE,morphtarget_pars_vertex:QE,morphtarget_vertex:JE,normal_fragment_begin:$E,normal_fragment_maps:tb,normal_pars_fragment:eb,normal_pars_vertex:nb,normal_vertex:ib,normalmap_pars_fragment:ab,clearcoat_normal_fragment_begin:sb,clearcoat_normal_fragment_maps:rb,clearcoat_pars_fragment:ob,iridescence_pars_fragment:lb,opaque_fragment:cb,packing:ub,premultiplied_alpha_fragment:fb,project_vertex:hb,dithering_fragment:db,dithering_pars_fragment:pb,roughnessmap_fragment:mb,roughnessmap_pars_fragment:gb,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:_b,shadowmap_vertex:xb,shadowmask_pars_fragment:yb,skinbase_vertex:Sb,skinning_pars_vertex:Mb,skinning_vertex:Eb,skinnormal_vertex:bb,specularmap_fragment:Tb,specularmap_pars_fragment:Ab,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:wb,transmission_pars_fragment:Db,uv_pars_fragment:Nb,uv_pars_vertex:Ub,uv_vertex:Lb,worldpos_vertex:Ob,background_vert:zb,background_frag:Pb,backgroundCube_vert:Bb,backgroundCube_frag:Ib,cube_vert:Fb,cube_frag:Hb,depth_vert:Gb,depth_frag:Vb,distanceRGBA_vert:kb,distanceRGBA_frag:Xb,equirect_vert:jb,equirect_frag:Wb,linedashed_vert:qb,linedashed_frag:Yb,meshbasic_vert:Zb,meshbasic_frag:Kb,meshlambert_vert:Qb,meshlambert_frag:Jb,meshmatcap_vert:$b,meshmatcap_frag:tT,meshnormal_vert:eT,meshnormal_frag:nT,meshphong_vert:iT,meshphong_frag:aT,meshphysical_vert:sT,meshphysical_frag:rT,meshtoon_vert:oT,meshtoon_frag:lT,points_vert:cT,points_frag:uT,shadow_vert:fT,shadow_frag:hT,sprite_vert:dT,sprite_frag:pT},Lt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ni={basic:{uniforms:On([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:On([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new pe(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:On([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:On([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:On([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new pe(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:On([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:On([Lt.points,Lt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:On([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:On([Lt.common,Lt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:On([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:On([Lt.sprite,Lt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:On([Lt.common,Lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:On([Lt.lights,Lt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ni.physical={uniforms:On([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Ac={r:0,b:0,g:0},xs=new ha,mT=new ke;function gT(o,t,i,a,l,c,f){const d=new pe(0);let p=c===!0?0:1,m,g,v=null,x=0,S=null;function E(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?i:t).get(N)),N}function b(U){let N=!1;const w=E(U);w===null?_(d,p):w&&w.isColor&&(_(w,1),N=!0);const J=o.xr.getEnvironmentBlendMode();J==="additive"?a.buffers.color.setClear(0,0,0,1,f):J==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(o.autoClear||N)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,N){const w=E(N);w&&(w.isCubeTexture||w.mapping===Yc)?(g===void 0&&(g=new gn(new Za(1,1,1),new Ka({name:"BackgroundCubeMaterial",uniforms:Pr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(J,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),xs.copy(N.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.material.uniforms.envMap.value=w,g.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(mT.makeRotationFromEuler(xs)),g.material.toneMapped=Ee.getTransfer(w.colorSpace)!==Fe,(v!==w||x!==w.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,v=w,x=w.version,S=o.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new gn(new Kc(2,2),new Ka({name:"BackgroundMaterial",uniforms:Pr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ya,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.toneMapped=Ee.getTransfer(w.colorSpace)!==Fe,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||x!==w.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,v=w,x=w.version,S=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null))}function _(U,N){U.getRGB(Ac,w_(o)),a.buffers.color.setClear(Ac.r,Ac.g,Ac.b,N,f)}return{getClearColor:function(){return d},setClearColor:function(U,N=1){d.set(U),p=N,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,_(d,p)},render:b,addToRenderList:M}}function vT(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},l=x(null);let c=l,f=!1;function d(D,V,ct,rt,pt){let _t=!1;const B=v(rt,ct,V);c!==B&&(c=B,m(c.object)),_t=S(D,rt,ct,pt),_t&&E(D,rt,ct,pt),pt!==null&&t.update(pt,o.ELEMENT_ARRAY_BUFFER),(_t||f)&&(f=!1,w(D,V,ct,rt),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(pt).buffer))}function p(){return o.createVertexArray()}function m(D){return o.bindVertexArray(D)}function g(D){return o.deleteVertexArray(D)}function v(D,V,ct){const rt=ct.wireframe===!0;let pt=a[D.id];pt===void 0&&(pt={},a[D.id]=pt);let _t=pt[V.id];_t===void 0&&(_t={},pt[V.id]=_t);let B=_t[rt];return B===void 0&&(B=x(p()),_t[rt]=B),B}function x(D){const V=[],ct=[],rt=[];for(let pt=0;pt<i;pt++)V[pt]=0,ct[pt]=0,rt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ct,attributeDivisors:rt,object:D,attributes:{},index:null}}function S(D,V,ct,rt){const pt=c.attributes,_t=V.attributes;let B=0;const k=ct.getAttributes();for(const X in k)if(k[X].location>=0){const Mt=pt[X];let z=_t[X];if(z===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),Mt===void 0||Mt.attribute!==z||z&&Mt.data!==z.data)return!0;B++}return c.attributesNum!==B||c.index!==rt}function E(D,V,ct,rt){const pt={},_t=V.attributes;let B=0;const k=ct.getAttributes();for(const X in k)if(k[X].location>=0){let Mt=_t[X];Mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor));const z={};z.attribute=Mt,Mt&&Mt.data&&(z.data=Mt.data),pt[X]=z,B++}c.attributes=pt,c.attributesNum=B,c.index=rt}function b(){const D=c.newAttributes;for(let V=0,ct=D.length;V<ct;V++)D[V]=0}function M(D){_(D,0)}function _(D,V){const ct=c.newAttributes,rt=c.enabledAttributes,pt=c.attributeDivisors;ct[D]=1,rt[D]===0&&(o.enableVertexAttribArray(D),rt[D]=1),pt[D]!==V&&(o.vertexAttribDivisor(D,V),pt[D]=V)}function U(){const D=c.newAttributes,V=c.enabledAttributes;for(let ct=0,rt=V.length;ct<rt;ct++)V[ct]!==D[ct]&&(o.disableVertexAttribArray(ct),V[ct]=0)}function N(D,V,ct,rt,pt,_t,B){B===!0?o.vertexAttribIPointer(D,V,ct,pt,_t):o.vertexAttribPointer(D,V,ct,rt,pt,_t)}function w(D,V,ct,rt){b();const pt=rt.attributes,_t=ct.getAttributes(),B=V.defaultAttributeValues;for(const k in _t){const X=_t[k];if(X.location>=0){let mt=pt[k];if(mt===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor)),mt!==void 0){const Mt=mt.normalized,z=mt.itemSize,nt=t.get(mt);if(nt===void 0)continue;const yt=nt.buffer,Q=nt.type,ut=nt.bytesPerElement,bt=Q===o.INT||Q===o.UNSIGNED_INT||mt.gpuType===Gd;if(mt.isInterleavedBufferAttribute){const St=mt.data,Gt=St.stride,Ht=mt.offset;if(St.isInstancedInterleavedBuffer){for(let ie=0;ie<X.locationSize;ie++)_(X.location+ie,St.meshPerAttribute);D.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ie=0;ie<X.locationSize;ie++)M(X.location+ie);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let ie=0;ie<X.locationSize;ie++)N(X.location+ie,z/X.locationSize,Q,Mt,Gt*ut,(Ht+z/X.locationSize*ie)*ut,bt)}else{if(mt.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)_(X.location+St,mt.meshPerAttribute);D.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let St=0;St<X.locationSize;St++)M(X.location+St);o.bindBuffer(o.ARRAY_BUFFER,yt);for(let St=0;St<X.locationSize;St++)N(X.location+St,z/X.locationSize,Q,Mt,z*ut,z/X.locationSize*St*ut,bt)}}else if(B!==void 0){const Mt=B[k];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(X.location,Mt);break;case 3:o.vertexAttrib3fv(X.location,Mt);break;case 4:o.vertexAttrib4fv(X.location,Mt);break;default:o.vertexAttrib1fv(X.location,Mt)}}}}U()}function J(){W();for(const D in a){const V=a[D];for(const ct in V){const rt=V[ct];for(const pt in rt)g(rt[pt].object),delete rt[pt];delete V[ct]}delete a[D]}}function F(D){if(a[D.id]===void 0)return;const V=a[D.id];for(const ct in V){const rt=V[ct];for(const pt in rt)g(rt[pt].object),delete rt[pt];delete V[ct]}delete a[D.id]}function P(D){for(const V in a){const ct=a[V];if(ct[D.id]===void 0)continue;const rt=ct[D.id];for(const pt in rt)g(rt[pt].object),delete rt[pt];delete ct[D.id]}}function W(){L(),f=!0,c!==l&&(c=l,m(c.object))}function L(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:W,resetDefaultState:L,dispose:J,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:M,disableUnusedAttributes:U}}function _T(o,t,i){let a;function l(m){a=m}function c(m,g){o.drawArrays(a,m,g),i.update(g,a,1)}function f(m,g,v){v!==0&&(o.drawArraysInstanced(a,m,g,v),i.update(g,a,v))}function d(m,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,g,0,v);let S=0;for(let E=0;E<v;E++)S+=g[E];i.update(S,a,1)}function p(m,g,v,x){if(v===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)f(m[E],g[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(a,m,0,g,0,x,0,v);let E=0;for(let b=0;b<v;b++)E+=g[b]*x[b];i.update(E,a,1)}}this.setMode=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function xT(o,t,i,a){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(P){return!(P!==bi&&a.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const W=P===Zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==fa&&a.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==oa&&!W)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),_=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),J=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:w,vertexTextures:J,maxSamples:F}}function yT(o){const t=this;let i=null,a=0,l=!1,c=!1;const f=new Ss,d=new le,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const S=v.length!==0||x||a!==0||l;return l=x,a=v.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){i=g(v,x,0)},this.setState=function(v,x,S){const E=v.clippingPlanes,b=v.clipIntersection,M=v.clipShadows,_=o.get(v);if(!l||E===null||E.length===0||c&&!M)c?g(null):m();else{const U=c?0:a,N=U*4;let w=_.clippingState||null;p.value=w,w=g(E,x,N,S);for(let J=0;J!==N;++J)w[J]=i[J];_.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,x,S,E){const b=v!==null?v.length:0;let M=null;if(b!==0){if(M=p.value,E!==!0||M===null){const _=S+b*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<_)&&(M=new Float32Array(_));for(let N=0,w=S;N!==b;++N,w+=4)f.copy(v[N]).applyMatrix4(U,d),f.normal.toArray(M,w),M[w+3]=f.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,M}}function ST(o){let t=new WeakMap;function i(f,d){return d===ad?f.mapping=Ur:d===sd&&(f.mapping=Lr),f}function a(f){if(f&&f.isTexture){const d=f.mapping;if(d===ad||d===sd)if(t.has(f)){const p=t.get(f).texture;return i(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new UM(p.height);return m.fromEquirectangularTexture(o,f),t.set(f,m),f.addEventListener("dispose",l),i(m.texture,f.mapping)}else return null}}return f}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}class L_ extends D_{constructor(t=-1,i=1,a=1,l=-1,c=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=a,this.bottom=l,this.near=c,this.far=f,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,a,l,c,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=a,this.view.offsetY=l,this.view.width=c,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=a-t,f=a+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,f=c+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(c,f,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Rr=4,M0=[.125,.215,.35,.446,.526,.582],bs=20,Oh=new L_,E0=new pe;let zh=null,Ph=0,Bh=0,Ih=!1;const Ms=(1+Math.sqrt(5))/2,Mr=1/Ms,b0=[new H(-Ms,Mr,0),new H(Ms,Mr,0),new H(-Mr,0,Ms),new H(Mr,0,Ms),new H(0,Ms,-Mr),new H(0,Ms,Mr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class T0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,a=.1,l=100){zh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,a,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zh,Ph,Bh),this._renderer.xr.enabled=Ih,t.scissorTest=!1,Rc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Ur||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zh=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=i||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,a={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Zo,format:bi,colorSpace:Br,depthBuffer:!1},l=A0(t,i,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=A0(t,i,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MT(c)),this._blurMaterial=ET(c,t,i)}return l}_compileMaterial(t){const i=new gn(this._lodPlanes[0],t);this._renderer.compile(i,Oh)}_sceneToCubeUV(t,i,a,l){const d=new Vn(90,1,i,a),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(E0),g.toneMapping=Wa,g.autoClear=!1;const S=new Ei({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),E=new gn(new Za,S);let b=!1;const M=t.background;M?M.isColor&&(S.color.copy(M),t.background=null,b=!0):(S.color.copy(E0),b=!0);for(let _=0;_<6;_++){const U=_%3;U===0?(d.up.set(0,p[_],0),d.lookAt(m[_],0,0)):U===1?(d.up.set(0,0,p[_]),d.lookAt(0,m[_],0)):(d.up.set(0,p[_],0),d.lookAt(0,0,m[_]));const N=this._cubeSize;Rc(l,U*N,_>2?N:0,N,N),g.setRenderTarget(l),b&&g.render(E,d),g.render(t,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=v,t.background=M}_textureToCubeUV(t,i){const a=this._renderer,l=t.mapping===Ur||t.mapping===Lr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R0());const c=l?this._cubemapMaterial:this._equirectMaterial,f=new gn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;Rc(i,0,0,3*p,2*p),a.setRenderTarget(i),a.render(f,Oh)}_applyPMREM(t){const i=this._renderer,a=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const f=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=b0[(l-c-1)%b0.length];this._blur(t,c-1,c,f,d)}i.autoClear=a}_blur(t,i,a,l,c){const f=this._pingPongRenderTarget;this._halfBlur(t,f,i,a,l,"latitudinal",c),this._halfBlur(f,t,a,a,l,"longitudinal",c)}_halfBlur(t,i,a,l,c,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new gn(this._lodPlanes[l],m),x=m.uniforms,S=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*bs-1),b=c/E,M=isFinite(c)?1+Math.floor(g*b):bs;M>bs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${bs}`);const _=[];let U=0;for(let P=0;P<bs;++P){const W=P/b,L=Math.exp(-W*W/2);_.push(L),P===0?U+=L:P<M&&(U+=2*L)}for(let P=0;P<_.length;P++)_[P]=_[P]/U;x.envMap.value=t.texture,x.samples.value=M,x.weights.value=_,x.latitudinal.value=f==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-a;const w=this._sizeLods[l],J=3*w*(l>N-Rr?l-N+Rr:0),F=4*(this._cubeSize-w);Rc(i,J,F,3*w,2*w),p.setRenderTarget(i),p.render(v,Oh)}}function MT(o){const t=[],i=[],a=[];let l=o;const c=o-Rr+1+M0.length;for(let f=0;f<c;f++){const d=Math.pow(2,l);i.push(d);let p=1/d;f>o-Rr?p=M0[f-o+Rr-1]:f===0&&(p=0),a.push(p);const m=1/(d-2),g=-m,v=1+m,x=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,E=6,b=3,M=2,_=1,U=new Float32Array(b*E*S),N=new Float32Array(M*E*S),w=new Float32Array(_*E*S);for(let F=0;F<S;F++){const P=F%3*2/3-1,W=F>2?0:-1,L=[P,W,0,P+2/3,W,0,P+2/3,W+1,0,P,W,0,P+2/3,W+1,0,P,W+1,0];U.set(L,b*E*F),N.set(x,M*E*F);const D=[F,F,F,F,F,F];w.set(D,_*E*F)}const J=new Nn;J.setAttribute("position",new ti(U,b)),J.setAttribute("uv",new ti(N,M)),J.setAttribute("faceIndex",new ti(w,_)),t.push(J),l>Rr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:a}}function A0(o,t,i){const a=new Cs(o,t,i);return a.texture.mapping=Yc,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Rc(o,t,i,a,l){o.viewport.set(t,i,a,l),o.scissor.set(t,i,a,l)}function ET(o,t,i){const a=new Float32Array(bs),l=new H(0,1,0);return new Ka({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function R0(){return new Ka({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function C0(){return new Ka({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ja,depthTest:!1,depthWrite:!1})}function Zd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bT(o){let t=new WeakMap,i=null;function a(d){if(d&&d.isTexture){const p=d.mapping,m=p===ad||p===sd,g=p===Ur||p===Lr;if(m||g){let v=t.get(d);const x=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new T0(o)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{const S=d.image;return m&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new T0(o)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function l(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:f}}function TT(o){const t={};function i(a){if(t[a]!==void 0)return t[a];let l;switch(a){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(a)}return t[a]=l,l}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){const l=i(a);return l===null&&ko("THREE.WebGLRenderer: "+a+" extension not supported."),l}}}function AT(o,t,i,a){const l={},c=new WeakMap;function f(v){const x=v.target;x.index!==null&&t.remove(x.index);for(const E in x.attributes)t.remove(x.attributes[E]);for(const E in x.morphAttributes){const b=x.morphAttributes[E];for(let M=0,_=b.length;M<_;M++)t.remove(b[M])}x.removeEventListener("dispose",f),delete l[x.id];const S=c.get(x);S&&(t.remove(S),c.delete(x)),a.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(v,x){return l[x.id]===!0||(x.addEventListener("dispose",f),l[x.id]=!0,i.memory.geometries++),x}function p(v){const x=v.attributes;for(const E in x)t.update(x[E],o.ARRAY_BUFFER);const S=v.morphAttributes;for(const E in S){const b=S[E];for(let M=0,_=b.length;M<_;M++)t.update(b[M],o.ARRAY_BUFFER)}}function m(v){const x=[],S=v.index,E=v.attributes.position;let b=0;if(S!==null){const U=S.array;b=S.version;for(let N=0,w=U.length;N<w;N+=3){const J=U[N+0],F=U[N+1],P=U[N+2];x.push(J,F,F,P,P,J)}}else if(E!==void 0){const U=E.array;b=E.version;for(let N=0,w=U.length/3-1;N<w;N+=3){const J=N+0,F=N+1,P=N+2;x.push(J,F,F,P,P,J)}}else return;const M=new(M_(x)?C_:R_)(x,1);M.version=b;const _=c.get(v);_&&t.remove(_),c.set(v,M)}function g(v){const x=c.get(v);if(x){const S=v.index;S!==null&&x.version<S.version&&m(v)}else m(v);return c.get(v)}return{get:d,update:p,getWireframeAttribute:g}}function RT(o,t,i){let a;function l(x){a=x}let c,f;function d(x){c=x.type,f=x.bytesPerElement}function p(x,S){o.drawElements(a,S,c,x*f),i.update(S,a,1)}function m(x,S,E){E!==0&&(o.drawElementsInstanced(a,S,c,x*f,E),i.update(S,a,E))}function g(x,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,S,0,c,x,0,E);let M=0;for(let _=0;_<E;_++)M+=S[_];i.update(M,a,1)}function v(x,S,E,b){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let _=0;_<x.length;_++)m(x[_]/f,S[_],b[_]);else{M.multiDrawElementsInstancedWEBGL(a,S,0,c,x,0,b,0,E);let _=0;for(let U=0;U<E;U++)_+=S[U]*b[U];i.update(_,a,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function CT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,f,d){switch(i.calls++,f){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:a}}function wT(o,t,i){const a=new WeakMap,l=new Ge;function c(f,d,p){const m=f.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let x=a.get(d);if(x===void 0||x.count!==v){let D=function(){W.dispose(),a.delete(d),d.removeEventListener("dispose",D)};var S=D;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),b===!0&&(w=2),M===!0&&(w=3);let J=d.attributes.position.count*w,F=1;J>t.maxTextureSize&&(F=Math.ceil(J/t.maxTextureSize),J=t.maxTextureSize);const P=new Float32Array(J*F*4*v),W=new b_(P,J,F,v);W.type=oa,W.needsUpdate=!0;const L=w*4;for(let V=0;V<v;V++){const ct=_[V],rt=U[V],pt=N[V],_t=J*F*4*V;for(let B=0;B<ct.count;B++){const k=B*L;E===!0&&(l.fromBufferAttribute(ct,B),P[_t+k+0]=l.x,P[_t+k+1]=l.y,P[_t+k+2]=l.z,P[_t+k+3]=0),b===!0&&(l.fromBufferAttribute(rt,B),P[_t+k+4]=l.x,P[_t+k+5]=l.y,P[_t+k+6]=l.z,P[_t+k+7]=0),M===!0&&(l.fromBufferAttribute(pt,B),P[_t+k+8]=l.x,P[_t+k+9]=l.y,P[_t+k+10]=l.z,P[_t+k+11]=pt.itemSize===4?l.w:1)}}x={count:v,texture:W,size:new zt(J,F)},a.set(d,x),d.addEventListener("dispose",D)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",f.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function DT(o,t,i,a){let l=new WeakMap;function c(p){const m=a.render.frame,g=p.geometry,v=t.get(p,g);if(l.get(v)!==m&&(t.update(v),l.set(v,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return v}function f(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:f}}class O_ extends Xn{constructor(t,i,a,l,c,f,d,p,m,g=wr){if(g!==wr&&g!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");a===void 0&&g===wr&&(a=Rs),a===void 0&&g===zr&&(a=Or),super(null,l,c,f,d,p,g,a,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Ti,this.minFilter=p!==void 0?p:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const z_=new Xn,w0=new O_(1,1),P_=new b_,B_=new gM,I_=new N_,D0=[],N0=[],U0=new Float32Array(16),L0=new Float32Array(9),O0=new Float32Array(4);function Fr(o,t,i){const a=o[0];if(a<=0||a>0)return o;const l=t*i;let c=D0[l];if(c===void 0&&(c=new Float32Array(l),D0[l]=c),t!==0){a.toArray(c,0);for(let f=1,d=0;f!==t;++f)d+=i,o[f].toArray(c,d)}return c}function fn(o,t){if(o.length!==t.length)return!1;for(let i=0,a=o.length;i<a;i++)if(o[i]!==t[i])return!1;return!0}function hn(o,t){for(let i=0,a=t.length;i<a;i++)o[i]=t[i]}function Qc(o,t){let i=N0[t];i===void 0&&(i=new Int32Array(t),N0[t]=i);for(let a=0;a!==t;++a)i[a]=o.allocateTextureUnit();return i}function NT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function UT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;o.uniform2fv(this.addr,t),hn(i,t)}}function LT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(fn(i,t))return;o.uniform3fv(this.addr,t),hn(i,t)}}function OT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;o.uniform4fv(this.addr,t),hn(i,t)}}function zT(o,t){const i=this.cache,a=t.elements;if(a===void 0){if(fn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,a))return;O0.set(a),o.uniformMatrix2fv(this.addr,!1,O0),hn(i,a)}}function PT(o,t){const i=this.cache,a=t.elements;if(a===void 0){if(fn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,a))return;L0.set(a),o.uniformMatrix3fv(this.addr,!1,L0),hn(i,a)}}function BT(o,t){const i=this.cache,a=t.elements;if(a===void 0){if(fn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),hn(i,t)}else{if(fn(i,a))return;U0.set(a),o.uniformMatrix4fv(this.addr,!1,U0),hn(i,a)}}function IT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function FT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;o.uniform2iv(this.addr,t),hn(i,t)}}function HT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fn(i,t))return;o.uniform3iv(this.addr,t),hn(i,t)}}function GT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;o.uniform4iv(this.addr,t),hn(i,t)}}function VT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function kT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(fn(i,t))return;o.uniform2uiv(this.addr,t),hn(i,t)}}function XT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(fn(i,t))return;o.uniform3uiv(this.addr,t),hn(i,t)}}function jT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(fn(i,t))return;o.uniform4uiv(this.addr,t),hn(i,t)}}function WT(o,t,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(o.uniform1i(this.addr,l),a[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(w0.compareFunction=S_,c=w0):c=z_,i.setTexture2D(t||c,l)}function qT(o,t,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(o.uniform1i(this.addr,l),a[0]=l),i.setTexture3D(t||B_,l)}function YT(o,t,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(o.uniform1i(this.addr,l),a[0]=l),i.setTextureCube(t||I_,l)}function ZT(o,t,i){const a=this.cache,l=i.allocateTextureUnit();a[0]!==l&&(o.uniform1i(this.addr,l),a[0]=l),i.setTexture2DArray(t||P_,l)}function KT(o){switch(o){case 5126:return NT;case 35664:return UT;case 35665:return LT;case 35666:return OT;case 35674:return zT;case 35675:return PT;case 35676:return BT;case 5124:case 35670:return IT;case 35667:case 35671:return FT;case 35668:case 35672:return HT;case 35669:case 35673:return GT;case 5125:return VT;case 36294:return kT;case 36295:return XT;case 36296:return jT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return qT;case 35680:case 36300:case 36308:case 36293:return YT;case 36289:case 36303:case 36311:case 36292:return ZT}}function QT(o,t){o.uniform1fv(this.addr,t)}function JT(o,t){const i=Fr(t,this.size,2);o.uniform2fv(this.addr,i)}function $T(o,t){const i=Fr(t,this.size,3);o.uniform3fv(this.addr,i)}function t1(o,t){const i=Fr(t,this.size,4);o.uniform4fv(this.addr,i)}function e1(o,t){const i=Fr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function n1(o,t){const i=Fr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function i1(o,t){const i=Fr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function a1(o,t){o.uniform1iv(this.addr,t)}function s1(o,t){o.uniform2iv(this.addr,t)}function r1(o,t){o.uniform3iv(this.addr,t)}function o1(o,t){o.uniform4iv(this.addr,t)}function l1(o,t){o.uniform1uiv(this.addr,t)}function c1(o,t){o.uniform2uiv(this.addr,t)}function u1(o,t){o.uniform3uiv(this.addr,t)}function f1(o,t){o.uniform4uiv(this.addr,t)}function h1(o,t,i){const a=this.cache,l=t.length,c=Qc(i,l);fn(a,c)||(o.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==l;++f)i.setTexture2D(t[f]||z_,c[f])}function d1(o,t,i){const a=this.cache,l=t.length,c=Qc(i,l);fn(a,c)||(o.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==l;++f)i.setTexture3D(t[f]||B_,c[f])}function p1(o,t,i){const a=this.cache,l=t.length,c=Qc(i,l);fn(a,c)||(o.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==l;++f)i.setTextureCube(t[f]||I_,c[f])}function m1(o,t,i){const a=this.cache,l=t.length,c=Qc(i,l);fn(a,c)||(o.uniform1iv(this.addr,c),hn(a,c));for(let f=0;f!==l;++f)i.setTexture2DArray(t[f]||P_,c[f])}function g1(o){switch(o){case 5126:return QT;case 35664:return JT;case 35665:return $T;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return a1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}class v1{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.setValue=KT(i.type)}}class _1{constructor(t,i,a){this.id=t,this.addr=a,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=g1(i.type)}}class x1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,a){const l=this.seq;for(let c=0,f=l.length;c!==f;++c){const d=l[c];d.setValue(t,i[d.id],a)}}}const Fh=/(\w+)(\])?(\[|\.)?/g;function z0(o,t){o.seq.push(t),o.map[t.id]=t}function y1(o,t,i){const a=o.name,l=a.length;for(Fh.lastIndex=0;;){const c=Fh.exec(a),f=Fh.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===l){z0(i,m===void 0?new v1(d,o,t):new _1(d,o,t));break}else{let v=i.map[d];v===void 0&&(v=new x1(d),z0(i,v)),i=v}}}class Vc{constructor(t,i){this.seq=[],this.map={};const a=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){const c=t.getActiveUniform(i,l),f=t.getUniformLocation(i,c.name);y1(c,f,this)}}setValue(t,i,a,l){const c=this.map[i];c!==void 0&&c.setValue(t,a,l)}setOptional(t,i,a){const l=i[a];l!==void 0&&this.setValue(t,a,l)}static upload(t,i,a,l){for(let c=0,f=i.length;c!==f;++c){const d=i[c],p=a[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const a=[];for(let l=0,c=t.length;l!==c;++l){const f=t[l];f.id in i&&a.push(f)}return a}}function P0(o,t,i){const a=o.createShader(t);return o.shaderSource(a,i),o.compileShader(a),a}const S1=37297;let M1=0;function E1(o,t){const i=o.split(`
`),a=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let f=l;f<c;f++){const d=f+1;a.push(`${d===t?">":" "} ${d}: ${i[f]}`)}return a.join(`
`)}const B0=new le;function b1(o){Ee._getMatrix(B0,Ee.workingColorSpace,o);const t=`mat3( ${B0.elements.map(i=>i.toFixed(4))} )`;switch(Ee.getTransfer(o)){case Zc:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function I0(o,t,i){const a=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(a&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+E1(o.getShaderSource(t),f)}else return l}function T1(o,t){const i=b1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function A1(o,t){let i;switch(t){case VS:i="Linear";break;case kS:i="Reinhard";break;case XS:i="Cineon";break;case jS:i="ACESFilmic";break;case qS:i="AgX";break;case YS:i="Neutral";break;case WS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new H;function R1(){Ee.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),t=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function w1(o){const t=[];for(const i in o){const a=o[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function D1(o,t){const i={},a=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<a;l++){const c=o.getActiveAttrib(t,l),f=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[f]={type:c.type,location:o.getAttribLocation(t,f),locationSize:d}}return i}function Xo(o){return o!==""}function F0(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function H0(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(o){return o.replace(N1,L1)}const U1=new Map;function L1(o,t){let i=ce[t];if(i===void 0){const a=U1.get(t);if(a!==void 0)i=ce[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return Pd(i)}const O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(o){return o.replace(O1,z1)}function z1(o,t,i,a){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function V0(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P1(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===l_?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===SS?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ra&&(t="SHADOWMAP_TYPE_VSM"),t}function B1(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ur:case Lr:t="ENVMAP_TYPE_CUBE";break;case Yc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I1(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function F1(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case c_:t="ENVMAP_BLENDING_MULTIPLY";break;case HS:t="ENVMAP_BLENDING_MIX";break;case GS:t="ENVMAP_BLENDING_ADD";break}return t}function H1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:a,maxMip:i}}function G1(o,t,i,a){const l=o.getContext(),c=i.defines;let f=i.vertexShader,d=i.fragmentShader;const p=P1(i),m=B1(i),g=I1(i),v=F1(i),x=H1(i),S=C1(i),E=w1(c),b=l.createProgram();let M,_,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Xo).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Xo).join(`
`),_.length>0&&(_+=`
`)):(M=[V0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),_=[V0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wa?"#define TONE_MAPPING":"",i.toneMapping!==Wa?ce.tonemapping_pars_fragment:"",i.toneMapping!==Wa?A1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,T1("linearToOutputTexel",i.outputColorSpace),R1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Xo).join(`
`)),f=Pd(f),f=F0(f,i),f=H0(f,i),d=Pd(d),d=F0(d,i),d=H0(d,i),f=G0(f),d=G0(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",i.glslVersion===e0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===e0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const N=U+M+f,w=U+_+d,J=P0(l,l.VERTEX_SHADER,N),F=P0(l,l.FRAGMENT_SHADER,w);l.attachShader(b,J),l.attachShader(b,F),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function P(V){if(o.debug.checkShaderErrors){const ct=l.getProgramInfoLog(b).trim(),rt=l.getShaderInfoLog(J).trim(),pt=l.getShaderInfoLog(F).trim();let _t=!0,B=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(_t=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,J,F);else{const k=I0(l,J,"vertex"),X=I0(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ct+`
`+k+`
`+X)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(rt===""||pt==="")&&(B=!1);B&&(V.diagnostics={runnable:_t,programLog:ct,vertexShader:{log:rt,prefix:M},fragmentShader:{log:pt,prefix:_}})}l.deleteShader(J),l.deleteShader(F),W=new Vc(l,b),L=D1(l,b)}let W;this.getUniforms=function(){return W===void 0&&P(this),W};let L;this.getAttributes=function(){return L===void 0&&P(this),L};let D=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=l.getProgramParameter(b,S1)),D},this.destroy=function(){a.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=M1++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=J,this.fragmentShader=F,this}let V1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,a=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(a),f=this._getShaderCacheForMaterial(t);return f.has(l)===!1&&(f.add(l),l.usedTimes++),f.has(c)===!1&&(f.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const a of i)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let a=i.get(t);return a===void 0&&(a=new Set,i.set(t,a)),a}_getShaderStage(t){const i=this.shaderCache;let a=i.get(t);return a===void 0&&(a=new X1(t),i.set(t,a)),a}}class X1{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}}function j1(o,t,i,a,l,c,f){const d=new T_,p=new k1,m=new Set,g=[],v=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(L){return m.add(L),L===0?"uv":`uv${L}`}function M(L,D,V,ct,rt){const pt=ct.fog,_t=rt.geometry,B=L.isMeshStandardMaterial?ct.environment:null,k=(L.isMeshStandardMaterial?i:t).get(L.envMap||B),X=k&&k.mapping===Yc?k.image.height:null,mt=E[L.type];L.precision!==null&&(S=l.getMaxPrecision(L.precision),S!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",S,"instead."));const Mt=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,z=Mt!==void 0?Mt.length:0;let nt=0;_t.morphAttributes.position!==void 0&&(nt=1),_t.morphAttributes.normal!==void 0&&(nt=2),_t.morphAttributes.color!==void 0&&(nt=3);let yt,Q,ut,bt;if(mt){const Me=Ni[mt];yt=Me.vertexShader,Q=Me.fragmentShader}else yt=L.vertexShader,Q=L.fragmentShader,p.update(L),ut=p.getVertexShaderID(L),bt=p.getFragmentShaderID(L);const St=o.getRenderTarget(),Gt=o.state.buffers.depth.getReversed(),Ht=rt.isInstancedMesh===!0,ie=rt.isBatchedMesh===!0,Le=!!L.map,fe=!!L.matcap,We=!!k,Z=!!L.aoMap,Tn=!!L.lightMap,ue=!!L.bumpMap,me=!!L.normalMap,Kt=!!L.displacementMap,we=!!L.emissiveMap,Yt=!!L.metalnessMap,O=!!L.roughnessMap,A=L.anisotropy>0,it=L.clearcoat>0,ht=L.dispersion>0,Et=L.iridescence>0,gt=L.sheen>0,jt=L.transmission>0,Nt=A&&!!L.anisotropyMap,Pt=it&&!!L.clearcoatMap,ge=it&&!!L.clearcoatNormalMap,At=it&&!!L.clearcoatRoughnessMap,Bt=Et&&!!L.iridescenceMap,Zt=Et&&!!L.iridescenceThicknessMap,Wt=gt&&!!L.sheenColorMap,Ot=gt&&!!L.sheenRoughnessMap,$t=!!L.specularMap,se=!!L.specularColorMap,Oe=!!L.specularIntensityMap,j=jt&&!!L.transmissionMap,Rt=jt&&!!L.thicknessMap,lt=!!L.gradientMap,xt=!!L.alphaMap,Ct=L.alphaTest>0,Ut=!!L.alphaHash,te=!!L.extensions;let qe=Wa;L.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(qe=o.toneMapping);const on={shaderID:mt,shaderType:L.type,shaderName:L.name,vertexShader:yt,fragmentShader:Q,defines:L.defines,customVertexShaderID:ut,customFragmentShaderID:bt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:S,batching:ie,batchingColor:ie&&rt._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&rt.instanceColor!==null,instancingMorph:Ht&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:St===null?o.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Br,alphaToCoverage:!!L.alphaToCoverage,map:Le,matcap:fe,envMap:We,envMapMode:We&&k.mapping,envMapCubeUVHeight:X,aoMap:Z,lightMap:Tn,bumpMap:ue,normalMap:me,displacementMap:x&&Kt,emissiveMap:we,normalMapObjectSpace:me&&L.normalMapType===$S,normalMapTangentSpace:me&&L.normalMapType===JS,metalnessMap:Yt,roughnessMap:O,anisotropy:A,anisotropyMap:Nt,clearcoat:it,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:At,dispersion:ht,iridescence:Et,iridescenceMap:Bt,iridescenceThicknessMap:Zt,sheen:gt,sheenColorMap:Wt,sheenRoughnessMap:Ot,specularMap:$t,specularColorMap:se,specularIntensityMap:Oe,transmission:jt,transmissionMap:j,thicknessMap:Rt,gradientMap:lt,opaque:L.transparent===!1&&L.blending===Cr&&L.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ct,alphaHash:Ut,combine:L.combine,mapUv:Le&&b(L.map.channel),aoMapUv:Z&&b(L.aoMap.channel),lightMapUv:Tn&&b(L.lightMap.channel),bumpMapUv:ue&&b(L.bumpMap.channel),normalMapUv:me&&b(L.normalMap.channel),displacementMapUv:Kt&&b(L.displacementMap.channel),emissiveMapUv:we&&b(L.emissiveMap.channel),metalnessMapUv:Yt&&b(L.metalnessMap.channel),roughnessMapUv:O&&b(L.roughnessMap.channel),anisotropyMapUv:Nt&&b(L.anisotropyMap.channel),clearcoatMapUv:Pt&&b(L.clearcoatMap.channel),clearcoatNormalMapUv:ge&&b(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&b(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&b(L.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&b(L.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&b(L.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&b(L.sheenRoughnessMap.channel),specularMapUv:$t&&b(L.specularMap.channel),specularColorMapUv:se&&b(L.specularColorMap.channel),specularIntensityMapUv:Oe&&b(L.specularIntensityMap.channel),transmissionMapUv:j&&b(L.transmissionMap.channel),thicknessMapUv:Rt&&b(L.thicknessMap.channel),alphaMapUv:xt&&b(L.alphaMap.channel),vertexTangents:!!_t.attributes.tangent&&(me||A),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!_t.attributes.uv&&(Le||xt),fog:!!pt,useFog:L.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Gt,skinning:rt.isSkinnedMesh===!0,morphTargets:_t.morphAttributes.position!==void 0,morphNormals:_t.morphAttributes.normal!==void 0,morphColors:_t.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:nt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:L.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:qe,decodeVideoTexture:Le&&L.map.isVideoTexture===!0&&Ee.getTransfer(L.map.colorSpace)===Fe,decodeVideoTextureEmissive:we&&L.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(L.emissiveMap.colorSpace)===Fe,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Ui,flipSided:L.side===kn,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:te&&L.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&L.extensions.multiDraw===!0||ie)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return on.vertexUv1s=m.has(1),on.vertexUv2s=m.has(2),on.vertexUv3s=m.has(3),m.clear(),on}function _(L){const D=[];if(L.shaderID?D.push(L.shaderID):(D.push(L.customVertexShaderID),D.push(L.customFragmentShaderID)),L.defines!==void 0)for(const V in L.defines)D.push(V),D.push(L.defines[V]);return L.isRawShaderMaterial===!1&&(U(D,L),N(D,L),D.push(o.outputColorSpace)),D.push(L.customProgramCacheKey),D.join()}function U(L,D){L.push(D.precision),L.push(D.outputColorSpace),L.push(D.envMapMode),L.push(D.envMapCubeUVHeight),L.push(D.mapUv),L.push(D.alphaMapUv),L.push(D.lightMapUv),L.push(D.aoMapUv),L.push(D.bumpMapUv),L.push(D.normalMapUv),L.push(D.displacementMapUv),L.push(D.emissiveMapUv),L.push(D.metalnessMapUv),L.push(D.roughnessMapUv),L.push(D.anisotropyMapUv),L.push(D.clearcoatMapUv),L.push(D.clearcoatNormalMapUv),L.push(D.clearcoatRoughnessMapUv),L.push(D.iridescenceMapUv),L.push(D.iridescenceThicknessMapUv),L.push(D.sheenColorMapUv),L.push(D.sheenRoughnessMapUv),L.push(D.specularMapUv),L.push(D.specularColorMapUv),L.push(D.specularIntensityMapUv),L.push(D.transmissionMapUv),L.push(D.thicknessMapUv),L.push(D.combine),L.push(D.fogExp2),L.push(D.sizeAttenuation),L.push(D.morphTargetsCount),L.push(D.morphAttributeCount),L.push(D.numDirLights),L.push(D.numPointLights),L.push(D.numSpotLights),L.push(D.numSpotLightMaps),L.push(D.numHemiLights),L.push(D.numRectAreaLights),L.push(D.numDirLightShadows),L.push(D.numPointLightShadows),L.push(D.numSpotLightShadows),L.push(D.numSpotLightShadowsWithMaps),L.push(D.numLightProbes),L.push(D.shadowMapType),L.push(D.toneMapping),L.push(D.numClippingPlanes),L.push(D.numClipIntersection),L.push(D.depthPacking)}function N(L,D){d.disableAll(),D.supportsVertexTextures&&d.enable(0),D.instancing&&d.enable(1),D.instancingColor&&d.enable(2),D.instancingMorph&&d.enable(3),D.matcap&&d.enable(4),D.envMap&&d.enable(5),D.normalMapObjectSpace&&d.enable(6),D.normalMapTangentSpace&&d.enable(7),D.clearcoat&&d.enable(8),D.iridescence&&d.enable(9),D.alphaTest&&d.enable(10),D.vertexColors&&d.enable(11),D.vertexAlphas&&d.enable(12),D.vertexUv1s&&d.enable(13),D.vertexUv2s&&d.enable(14),D.vertexUv3s&&d.enable(15),D.vertexTangents&&d.enable(16),D.anisotropy&&d.enable(17),D.alphaHash&&d.enable(18),D.batching&&d.enable(19),D.dispersion&&d.enable(20),D.batchingColor&&d.enable(21),L.push(d.mask),d.disableAll(),D.fog&&d.enable(0),D.useFog&&d.enable(1),D.flatShading&&d.enable(2),D.logarithmicDepthBuffer&&d.enable(3),D.reverseDepthBuffer&&d.enable(4),D.skinning&&d.enable(5),D.morphTargets&&d.enable(6),D.morphNormals&&d.enable(7),D.morphColors&&d.enable(8),D.premultipliedAlpha&&d.enable(9),D.shadowMapEnabled&&d.enable(10),D.doubleSided&&d.enable(11),D.flipSided&&d.enable(12),D.useDepthPacking&&d.enable(13),D.dithering&&d.enable(14),D.transmission&&d.enable(15),D.sheen&&d.enable(16),D.opaque&&d.enable(17),D.pointsUvs&&d.enable(18),D.decodeVideoTexture&&d.enable(19),D.decodeVideoTextureEmissive&&d.enable(20),D.alphaToCoverage&&d.enable(21),L.push(d.mask)}function w(L){const D=E[L.type];let V;if(D){const ct=Ni[D];V=CM.clone(ct.uniforms)}else V=L.uniforms;return V}function J(L,D){let V;for(let ct=0,rt=g.length;ct<rt;ct++){const pt=g[ct];if(pt.cacheKey===D){V=pt,++V.usedTimes;break}}return V===void 0&&(V=new G1(o,D,L,c),g.push(V)),V}function F(L){if(--L.usedTimes===0){const D=g.indexOf(L);g[D]=g[g.length-1],g.pop(),L.destroy()}}function P(L){p.remove(L)}function W(){p.dispose()}return{getParameters:M,getProgramCacheKey:_,getUniforms:w,acquireProgram:J,releaseProgram:F,releaseShaderCache:P,programs:g,dispose:W}}function W1(){let o=new WeakMap;function t(f){return o.has(f)}function i(f){let d=o.get(f);return d===void 0&&(d={},o.set(f,d)),d}function a(f){o.delete(f)}function l(f,d,p){o.get(f)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:a,update:l,dispose:c}}function q1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function k0(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function X0(){const o=[];let t=0;const i=[],a=[],l=[];function c(){t=0,i.length=0,a.length=0,l.length=0}function f(v,x,S,E,b,M){let _=o[t];return _===void 0?(_={id:v.id,object:v,geometry:x,material:S,groupOrder:E,renderOrder:v.renderOrder,z:b,group:M},o[t]=_):(_.id=v.id,_.object=v,_.geometry=x,_.material=S,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=b,_.group=M),t++,_}function d(v,x,S,E,b,M){const _=f(v,x,S,E,b,M);S.transmission>0?a.push(_):S.transparent===!0?l.push(_):i.push(_)}function p(v,x,S,E,b,M){const _=f(v,x,S,E,b,M);S.transmission>0?a.unshift(_):S.transparent===!0?l.unshift(_):i.unshift(_)}function m(v,x){i.length>1&&i.sort(v||q1),a.length>1&&a.sort(x||k0),l.length>1&&l.sort(x||k0)}function g(){for(let v=t,x=o.length;v<x;v++){const S=o[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:a,transparent:l,init:c,push:d,unshift:p,finish:g,sort:m}}function Y1(){let o=new WeakMap;function t(a,l){const c=o.get(a);let f;return c===void 0?(f=new X0,o.set(a,[f])):l>=c.length?(f=new X0,c.push(f)):f=c[l],f}function i(){o=new WeakMap}return{get:t,dispose:i}}function Z1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new H,color:new pe};break;case"SpotLight":i={position:new H,direction:new H,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new H,color:new pe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new H,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":i={color:new pe,position:new H,halfWidth:new H,halfHeight:new H};break}return o[t.id]=i,i}}}function K1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let Q1=0;function J1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function $1(o){const t=new Z1,i=K1(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)a.probe.push(new H);const l=new H,c=new ke,f=new ke;function d(m){let g=0,v=0,x=0;for(let L=0;L<9;L++)a.probe[L].set(0,0,0);let S=0,E=0,b=0,M=0,_=0,U=0,N=0,w=0,J=0,F=0,P=0;m.sort(J1);for(let L=0,D=m.length;L<D;L++){const V=m[L],ct=V.color,rt=V.intensity,pt=V.distance,_t=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)g+=ct.r*rt,v+=ct.g*rt,x+=ct.b*rt;else if(V.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(V.sh.coefficients[B],rt);P++}else if(V.isDirectionalLight){const B=t.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const k=V.shadow,X=i.get(V);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,a.directionalShadow[S]=X,a.directionalShadowMap[S]=_t,a.directionalShadowMatrix[S]=V.shadow.matrix,U++}a.directional[S]=B,S++}else if(V.isSpotLight){const B=t.get(V);B.position.setFromMatrixPosition(V.matrixWorld),B.color.copy(ct).multiplyScalar(rt),B.distance=pt,B.coneCos=Math.cos(V.angle),B.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),B.decay=V.decay,a.spot[b]=B;const k=V.shadow;if(V.map&&(a.spotLightMap[J]=V.map,J++,k.updateMatrices(V),V.castShadow&&F++),a.spotLightMatrix[b]=k.matrix,V.castShadow){const X=i.get(V);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,a.spotShadow[b]=X,a.spotShadowMap[b]=_t,w++}b++}else if(V.isRectAreaLight){const B=t.get(V);B.color.copy(ct).multiplyScalar(rt),B.halfWidth.set(V.width*.5,0,0),B.halfHeight.set(0,V.height*.5,0),a.rectArea[M]=B,M++}else if(V.isPointLight){const B=t.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),B.distance=V.distance,B.decay=V.decay,V.castShadow){const k=V.shadow,X=i.get(V);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,a.pointShadow[E]=X,a.pointShadowMap[E]=_t,a.pointShadowMatrix[E]=V.shadow.matrix,N++}a.point[E]=B,E++}else if(V.isHemisphereLight){const B=t.get(V);B.skyColor.copy(V.color).multiplyScalar(rt),B.groundColor.copy(V.groundColor).multiplyScalar(rt),a.hemi[_]=B,_++}}M>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Lt.LTC_FLOAT_1,a.rectAreaLTC2=Lt.LTC_FLOAT_2):(a.rectAreaLTC1=Lt.LTC_HALF_1,a.rectAreaLTC2=Lt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=x;const W=a.hash;(W.directionalLength!==S||W.pointLength!==E||W.spotLength!==b||W.rectAreaLength!==M||W.hemiLength!==_||W.numDirectionalShadows!==U||W.numPointShadows!==N||W.numSpotShadows!==w||W.numSpotMaps!==J||W.numLightProbes!==P)&&(a.directional.length=S,a.spot.length=b,a.rectArea.length=M,a.point.length=E,a.hemi.length=_,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.pointShadow.length=N,a.pointShadowMap.length=N,a.spotShadow.length=w,a.spotShadowMap.length=w,a.directionalShadowMatrix.length=U,a.pointShadowMatrix.length=N,a.spotLightMatrix.length=w+J-F,a.spotLightMap.length=J,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=P,W.directionalLength=S,W.pointLength=E,W.spotLength=b,W.rectAreaLength=M,W.hemiLength=_,W.numDirectionalShadows=U,W.numPointShadows=N,W.numSpotShadows=w,W.numSpotMaps=J,W.numLightProbes=P,a.version=Q1++)}function p(m,g){let v=0,x=0,S=0,E=0,b=0;const M=g.matrixWorldInverse;for(let _=0,U=m.length;_<U;_++){const N=m[_];if(N.isDirectionalLight){const w=a.directional[v];w.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),v++}else if(N.isSpotLight){const w=a.spot[S];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const w=a.rectArea[E];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),f.identity(),c.copy(N.matrixWorld),c.premultiply(M),f.extractRotation(c),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),w.halfWidth.applyMatrix4(f),w.halfHeight.applyMatrix4(f),E++}else if(N.isPointLight){const w=a.point[x];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(M),x++}else if(N.isHemisphereLight){const w=a.hemi[b];w.direction.setFromMatrixPosition(N.matrixWorld),w.direction.transformDirection(M),b++}}}return{setup:d,setupView:p,state:a}}function j0(o){const t=new $1(o),i=[],a=[];function l(g){m.camera=g,i.length=0,a.length=0}function c(g){i.push(g)}function f(g){a.push(g)}function d(){t.setup(i)}function p(g){t.setupView(i,g)}const m={lightsArray:i,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:f}}function tA(o){let t=new WeakMap;function i(l,c=0){const f=t.get(l);let d;return f===void 0?(d=new j0(o),t.set(l,[d])):c>=f.length?(d=new j0(o),f.push(d)):d=f[c],d}function a(){t=new WeakMap}return{get:i,dispose:a}}class eA extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=KS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nA extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const iA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sA(o,t,i){let a=new Yd;const l=new zt,c=new zt,f=new Ge,d=new eA({depthPacking:QS}),p=new nA,m={},g=i.maxTextureSize,v={[Ya]:kn,[kn]:Ya,[Ui]:Ui},x=new Ka({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:iA,fragmentShader:aA}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Nn;E.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new gn(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l_;let _=this.type;this.render=function(F,P,W){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const L=o.getRenderTarget(),D=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(ja),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const rt=_!==ra&&this.type===ra,pt=_===ra&&this.type!==ra;for(let _t=0,B=F.length;_t<B;_t++){const k=F[_t],X=k.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const mt=X.getFrameExtents();if(l.multiply(mt),c.copy(X.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/mt.x),l.x=c.x*mt.x,X.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/mt.y),l.y=c.y*mt.y,X.mapSize.y=c.y)),X.map===null||rt===!0||pt===!0){const z=this.type!==ra?{minFilter:Ti,magFilter:Ti}:{};X.map!==null&&X.map.dispose(),X.map=new Cs(l.x,l.y,z),X.map.texture.name=k.name+".shadowMap",X.camera.updateProjectionMatrix()}o.setRenderTarget(X.map),o.clear();const Mt=X.getViewportCount();for(let z=0;z<Mt;z++){const nt=X.getViewport(z);f.set(c.x*nt.x,c.y*nt.y,c.x*nt.z,c.y*nt.w),ct.viewport(f),X.updateMatrices(k,z),a=X.getFrustum(),w(P,W,X.camera,k,this.type)}X.isPointLightShadow!==!0&&this.type===ra&&U(X,W),X.needsUpdate=!1}_=this.type,M.needsUpdate=!1,o.setRenderTarget(L,D,V)};function U(F,P){const W=t.update(b);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,S.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Cs(l.x,l.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,W,x,b,null),S.uniforms.shadow_pass.value=F.mapPass.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,W,S,b,null)}function N(F,P,W,L){let D=null;const V=W.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(V!==void 0)D=V;else if(D=W.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const ct=D.uuid,rt=P.uuid;let pt=m[ct];pt===void 0&&(pt={},m[ct]=pt);let _t=pt[rt];_t===void 0&&(_t=D.clone(),pt[rt]=_t,P.addEventListener("dispose",J)),D=_t}if(D.visible=P.visible,D.wireframe=P.wireframe,L===ra?D.side=P.shadowSide!==null?P.shadowSide:P.side:D.side=P.shadowSide!==null?P.shadowSide:v[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,W.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const ct=o.properties.get(D);ct.light=W}return D}function w(F,P,W,L,D){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&D===ra)&&(!F.frustumCulled||a.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,F.matrixWorld);const rt=t.update(F),pt=F.material;if(Array.isArray(pt)){const _t=rt.groups;for(let B=0,k=_t.length;B<k;B++){const X=_t[B],mt=pt[X.materialIndex];if(mt&&mt.visible){const Mt=N(F,mt,L,D);F.onBeforeShadow(o,F,P,W,rt,Mt,X),o.renderBufferDirect(W,null,rt,Mt,F,X),F.onAfterShadow(o,F,P,W,rt,Mt,X)}}}else if(pt.visible){const _t=N(F,pt,L,D);F.onBeforeShadow(o,F,P,W,rt,_t,null),o.renderBufferDirect(W,null,rt,_t,F,null),F.onAfterShadow(o,F,P,W,rt,_t,null)}}const ct=F.children;for(let rt=0,pt=ct.length;rt<pt;rt++)w(ct[rt],P,W,L,D)}function J(F){F.target.removeEventListener("dispose",J);for(const W in m){const L=m[W],D=F.target.uuid;D in L&&(L[D].dispose(),delete L[D])}}}const rA={[Qh]:Jh,[$h]:nd,[td]:id,[Nr]:ed,[Jh]:Qh,[nd]:$h,[id]:td,[ed]:Nr};function oA(o,t){function i(){let j=!1;const Rt=new Ge;let lt=null;const xt=new Ge(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!j&&(o.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){j=Ct},setClear:function(Ct,Ut,te,qe,on){on===!0&&(Ct*=qe,Ut*=qe,te*=qe),Rt.set(Ct,Ut,te,qe),xt.equals(Rt)===!1&&(o.clearColor(Ct,Ut,te,qe),xt.copy(Rt))},reset:function(){j=!1,lt=null,xt.set(-1,0,0,0)}}}function a(){let j=!1,Rt=!1,lt=null,xt=null,Ct=null;return{setReversed:function(Ut){if(Rt!==Ut){const te=t.get("EXT_clip_control");Rt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const qe=Ct;Ct=null,this.setClear(qe)}Rt=Ut},getReversed:function(){return Rt},setTest:function(Ut){Ut?St(o.DEPTH_TEST):Gt(o.DEPTH_TEST)},setMask:function(Ut){lt!==Ut&&!j&&(o.depthMask(Ut),lt=Ut)},setFunc:function(Ut){if(Rt&&(Ut=rA[Ut]),xt!==Ut){switch(Ut){case Qh:o.depthFunc(o.NEVER);break;case Jh:o.depthFunc(o.ALWAYS);break;case $h:o.depthFunc(o.LESS);break;case Nr:o.depthFunc(o.LEQUAL);break;case td:o.depthFunc(o.EQUAL);break;case ed:o.depthFunc(o.GEQUAL);break;case nd:o.depthFunc(o.GREATER);break;case id:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Ut}},setLocked:function(Ut){j=Ut},setClear:function(Ut){Ct!==Ut&&(Rt&&(Ut=1-Ut),o.clearDepth(Ut),Ct=Ut)},reset:function(){j=!1,lt=null,xt=null,Ct=null,Rt=!1}}}function l(){let j=!1,Rt=null,lt=null,xt=null,Ct=null,Ut=null,te=null,qe=null,on=null;return{setTest:function(Me){j||(Me?St(o.STENCIL_TEST):Gt(o.STENCIL_TEST))},setMask:function(Me){Rt!==Me&&!j&&(o.stencilMask(Me),Rt=Me)},setFunc:function(Me,vn,pi){(lt!==Me||xt!==vn||Ct!==pi)&&(o.stencilFunc(Me,vn,pi),lt=Me,xt=vn,Ct=pi)},setOp:function(Me,vn,pi){(Ut!==Me||te!==vn||qe!==pi)&&(o.stencilOp(Me,vn,pi),Ut=Me,te=vn,qe=pi)},setLocked:function(Me){j=Me},setClear:function(Me){on!==Me&&(o.clearStencil(Me),on=Me)},reset:function(){j=!1,Rt=null,lt=null,xt=null,Ct=null,Ut=null,te=null,qe=null,on=null}}}const c=new i,f=new a,d=new l,p=new WeakMap,m=new WeakMap;let g={},v={},x=new WeakMap,S=[],E=null,b=!1,M=null,_=null,U=null,N=null,w=null,J=null,F=null,P=new pe(0,0,0),W=0,L=!1,D=null,V=null,ct=null,rt=null,pt=null;const _t=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const X=o.getParameter(o.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=k>=2);let mt=null,Mt={};const z=o.getParameter(o.SCISSOR_BOX),nt=o.getParameter(o.VIEWPORT),yt=new Ge().fromArray(z),Q=new Ge().fromArray(nt);function ut(j,Rt,lt,xt){const Ct=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(j,Ut),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<lt;te++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(Rt+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Ut}const bt={};bt[o.TEXTURE_2D]=ut(o.TEXTURE_2D,o.TEXTURE_2D,1),bt[o.TEXTURE_CUBE_MAP]=ut(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[o.TEXTURE_2D_ARRAY]=ut(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),bt[o.TEXTURE_3D]=ut(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),f.setClear(1),d.setClear(0),St(o.DEPTH_TEST),f.setFunc(Nr),ue(!1),me(Kv),St(o.CULL_FACE),Z(ja);function St(j){g[j]!==!0&&(o.enable(j),g[j]=!0)}function Gt(j){g[j]!==!1&&(o.disable(j),g[j]=!1)}function Ht(j,Rt){return v[j]!==Rt?(o.bindFramebuffer(j,Rt),v[j]=Rt,j===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),j===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function ie(j,Rt){let lt=S,xt=!1;if(j){lt=x.get(Rt),lt===void 0&&(lt=[],x.set(Rt,lt));const Ct=j.textures;if(lt.length!==Ct.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,te=Ct.length;Ut<te;Ut++)lt[Ut]=o.COLOR_ATTACHMENT0+Ut;lt.length=Ct.length,xt=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,xt=!0);xt&&o.drawBuffers(lt)}function Le(j){return E!==j?(o.useProgram(j),E=j,!0):!1}const fe={[Es]:o.FUNC_ADD,[ES]:o.FUNC_SUBTRACT,[bS]:o.FUNC_REVERSE_SUBTRACT};fe[TS]=o.MIN,fe[AS]=o.MAX;const We={[RS]:o.ZERO,[CS]:o.ONE,[wS]:o.SRC_COLOR,[Zh]:o.SRC_ALPHA,[zS]:o.SRC_ALPHA_SATURATE,[LS]:o.DST_COLOR,[NS]:o.DST_ALPHA,[DS]:o.ONE_MINUS_SRC_COLOR,[Kh]:o.ONE_MINUS_SRC_ALPHA,[OS]:o.ONE_MINUS_DST_COLOR,[US]:o.ONE_MINUS_DST_ALPHA,[PS]:o.CONSTANT_COLOR,[BS]:o.ONE_MINUS_CONSTANT_COLOR,[IS]:o.CONSTANT_ALPHA,[FS]:o.ONE_MINUS_CONSTANT_ALPHA};function Z(j,Rt,lt,xt,Ct,Ut,te,qe,on,Me){if(j===ja){b===!0&&(Gt(o.BLEND),b=!1);return}if(b===!1&&(St(o.BLEND),b=!0),j!==MS){if(j!==M||Me!==L){if((_!==Es||w!==Es)&&(o.blendEquation(o.FUNC_ADD),_=Es,w=Es),Me)switch(j){case Cr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Qv:o.blendFunc(o.ONE,o.ONE);break;case Jv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $v:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Cr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Qv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Jv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $v:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}U=null,N=null,J=null,F=null,P.set(0,0,0),W=0,M=j,L=Me}return}Ct=Ct||Rt,Ut=Ut||lt,te=te||xt,(Rt!==_||Ct!==w)&&(o.blendEquationSeparate(fe[Rt],fe[Ct]),_=Rt,w=Ct),(lt!==U||xt!==N||Ut!==J||te!==F)&&(o.blendFuncSeparate(We[lt],We[xt],We[Ut],We[te]),U=lt,N=xt,J=Ut,F=te),(qe.equals(P)===!1||on!==W)&&(o.blendColor(qe.r,qe.g,qe.b,on),P.copy(qe),W=on),M=j,L=!1}function Tn(j,Rt){j.side===Ui?Gt(o.CULL_FACE):St(o.CULL_FACE);let lt=j.side===kn;Rt&&(lt=!lt),ue(lt),j.blending===Cr&&j.transparent===!1?Z(ja):Z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),f.setFunc(j.depthFunc),f.setTest(j.depthTest),f.setMask(j.depthWrite),c.setMask(j.colorWrite);const xt=j.stencilWrite;d.setTest(xt),xt&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),we(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?St(o.SAMPLE_ALPHA_TO_COVERAGE):Gt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ue(j){D!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),D=j)}function me(j){j!==xS?(St(o.CULL_FACE),j!==V&&(j===Kv?o.cullFace(o.BACK):j===yS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Gt(o.CULL_FACE),V=j}function Kt(j){j!==ct&&(B&&o.lineWidth(j),ct=j)}function we(j,Rt,lt){j?(St(o.POLYGON_OFFSET_FILL),(rt!==Rt||pt!==lt)&&(o.polygonOffset(Rt,lt),rt=Rt,pt=lt)):Gt(o.POLYGON_OFFSET_FILL)}function Yt(j){j?St(o.SCISSOR_TEST):Gt(o.SCISSOR_TEST)}function O(j){j===void 0&&(j=o.TEXTURE0+_t-1),mt!==j&&(o.activeTexture(j),mt=j)}function A(j,Rt,lt){lt===void 0&&(mt===null?lt=o.TEXTURE0+_t-1:lt=mt);let xt=Mt[lt];xt===void 0&&(xt={type:void 0,texture:void 0},Mt[lt]=xt),(xt.type!==j||xt.texture!==Rt)&&(mt!==lt&&(o.activeTexture(lt),mt=lt),o.bindTexture(j,Rt||bt[j]),xt.type=j,xt.texture=Rt)}function it(){const j=Mt[mt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ht(){try{o.compressedTexImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{o.compressedTexImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function gt(){try{o.texSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{o.texStorage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{o.texStorage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Bt(){try{o.texImage2D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Zt(){try{o.texImage3D.apply(o,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Wt(j){yt.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),yt.copy(j))}function Ot(j){Q.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),Q.copy(j))}function $t(j,Rt){let lt=m.get(Rt);lt===void 0&&(lt=new WeakMap,m.set(Rt,lt));let xt=lt.get(j);xt===void 0&&(xt=o.getUniformBlockIndex(Rt,j.name),lt.set(j,xt))}function se(j,Rt){const xt=m.get(Rt).get(j);p.get(Rt)!==xt&&(o.uniformBlockBinding(Rt,xt,j.__bindingPointIndex),p.set(Rt,xt))}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),f.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},mt=null,Mt={},v={},x=new WeakMap,S=[],E=null,b=!1,M=null,_=null,U=null,N=null,w=null,J=null,F=null,P=new pe(0,0,0),W=0,L=!1,D=null,V=null,ct=null,rt=null,pt=null,yt.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),c.reset(),f.reset(),d.reset()}return{buffers:{color:c,depth:f,stencil:d},enable:St,disable:Gt,bindFramebuffer:Ht,drawBuffers:ie,useProgram:Le,setBlending:Z,setMaterial:Tn,setFlipSided:ue,setCullFace:me,setLineWidth:Kt,setPolygonOffset:we,setScissorTest:Yt,activeTexture:O,bindTexture:A,unbindTexture:it,compressedTexImage2D:ht,compressedTexImage3D:Et,texImage2D:Bt,texImage3D:Zt,updateUBOMapping:$t,uniformBlockBinding:se,texStorage2D:ge,texStorage3D:At,texSubImage2D:gt,texSubImage3D:jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Pt,scissor:Wt,viewport:Ot,reset:Oe}}function W0(o,t,i,a){const l=lA(a);switch(i){case p_:return o*t;case g_:return o*t;case v_:return o*t*2;case __:return o*t/l.components*l.byteLength;case Xd:return o*t/l.components*l.byteLength;case x_:return o*t*2/l.components*l.byteLength;case jd:return o*t*2/l.components*l.byteLength;case m_:return o*t*3/l.components*l.byteLength;case bi:return o*t*4/l.components*l.byteLength;case Wd:return o*t*4/l.components*l.byteLength;case Bc:case Ic:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Fc:case Hc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case cd:case fd:return Math.max(o,16)*Math.max(t,8)/4;case ld:case ud:return Math.max(o,8)*Math.max(t,8)/2;case hd:case dd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case pd:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case md:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case gd:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case vd:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case _d:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case xd:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case yd:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Sd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Md:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Ed:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case bd:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Td:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ad:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Rd:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Cd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Gc:case wd:case Dd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case y_:case Nd:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ud:case Ld:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function lA(o){switch(o){case fa:case f_:return{byteLength:1,components:1};case qo:case h_:case Zo:return{byteLength:2,components:1};case Vd:case kd:return{byteLength:2,components:4};case Rs:case Gd:case oa:return{byteLength:4,components:1};case d_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function cA(o,t,i,a,l,c,f){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new zt,g=new WeakMap;let v;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return S?new OffscreenCanvas(O,A):Xc("canvas")}function b(O,A,it){let ht=1;const Et=Yt(O);if((Et.width>it||Et.height>it)&&(ht=it/Math.max(Et.width,Et.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const gt=Math.floor(ht*Et.width),jt=Math.floor(ht*Et.height);v===void 0&&(v=E(gt,jt));const Nt=A?E(gt,jt):v;return Nt.width=gt,Nt.height=jt,Nt.getContext("2d").drawImage(O,0,0,gt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+gt+"x"+jt+")."),Nt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),O;return O}function M(O){return O.generateMipmaps}function _(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,A,it,ht,Et=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let gt=A;if(A===o.RED&&(it===o.FLOAT&&(gt=o.R32F),it===o.HALF_FLOAT&&(gt=o.R16F),it===o.UNSIGNED_BYTE&&(gt=o.R8)),A===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.R8UI),it===o.UNSIGNED_SHORT&&(gt=o.R16UI),it===o.UNSIGNED_INT&&(gt=o.R32UI),it===o.BYTE&&(gt=o.R8I),it===o.SHORT&&(gt=o.R16I),it===o.INT&&(gt=o.R32I)),A===o.RG&&(it===o.FLOAT&&(gt=o.RG32F),it===o.HALF_FLOAT&&(gt=o.RG16F),it===o.UNSIGNED_BYTE&&(gt=o.RG8)),A===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RG8UI),it===o.UNSIGNED_SHORT&&(gt=o.RG16UI),it===o.UNSIGNED_INT&&(gt=o.RG32UI),it===o.BYTE&&(gt=o.RG8I),it===o.SHORT&&(gt=o.RG16I),it===o.INT&&(gt=o.RG32I)),A===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),it===o.UNSIGNED_INT&&(gt=o.RGB32UI),it===o.BYTE&&(gt=o.RGB8I),it===o.SHORT&&(gt=o.RGB16I),it===o.INT&&(gt=o.RGB32I)),A===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),it===o.UNSIGNED_INT&&(gt=o.RGBA32UI),it===o.BYTE&&(gt=o.RGBA8I),it===o.SHORT&&(gt=o.RGBA16I),it===o.INT&&(gt=o.RGBA32I)),A===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),A===o.RGBA){const jt=Et?Zc:Ee.getTransfer(ht);it===o.FLOAT&&(gt=o.RGBA32F),it===o.HALF_FLOAT&&(gt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(gt=jt===Fe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function w(O,A){let it;return O?A===null||A===Rs||A===Or?it=o.DEPTH24_STENCIL8:A===oa?it=o.DEPTH32F_STENCIL8:A===qo&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Rs||A===Or?it=o.DEPTH_COMPONENT24:A===oa?it=o.DEPTH_COMPONENT32F:A===qo&&(it=o.DEPTH_COMPONENT16),it}function J(O,A){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ti&&O.minFilter!==Oi?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function F(O){const A=O.target;A.removeEventListener("dispose",F),W(A),A.isVideoTexture&&g.delete(A)}function P(O){const A=O.target;A.removeEventListener("dispose",P),D(A)}function W(O){const A=a.get(O);if(A.__webglInit===void 0)return;const it=O.source,ht=x.get(it);if(ht){const Et=ht[A.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&L(O),Object.keys(ht).length===0&&x.delete(it)}a.remove(O)}function L(O){const A=a.get(O);o.deleteTexture(A.__webglTexture);const it=O.source,ht=x.get(it);delete ht[A.__cacheKey],f.memory.textures--}function D(O){const A=a.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),a.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(A.__webglFramebuffer[ht]))for(let Et=0;Et<A.__webglFramebuffer[ht].length;Et++)o.deleteFramebuffer(A.__webglFramebuffer[ht][Et]);else o.deleteFramebuffer(A.__webglFramebuffer[ht]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[ht])}else{if(Array.isArray(A.__webglFramebuffer))for(let ht=0;ht<A.__webglFramebuffer.length;ht++)o.deleteFramebuffer(A.__webglFramebuffer[ht]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ht=0;ht<A.__webglColorRenderbuffer.length;ht++)A.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[ht]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const it=O.textures;for(let ht=0,Et=it.length;ht<Et;ht++){const gt=a.get(it[ht]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),f.memory.textures--),a.remove(it[ht])}a.remove(O)}let V=0;function ct(){V=0}function rt(){const O=V;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),V+=1,O}function pt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function _t(O,A){const it=a.get(O);if(O.isVideoTexture&&Kt(O),O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){const ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(it,O,A);return}}i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+A)}function B(O,A){const it=a.get(O);if(O.version>0&&it.__version!==O.version){Q(it,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+A)}function k(O,A){const it=a.get(O);if(O.version>0&&it.__version!==O.version){Q(it,O,A);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+A)}function X(O,A){const it=a.get(O);if(O.version>0&&it.__version!==O.version){ut(it,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+A)}const mt={[rd]:o.REPEAT,[Ts]:o.CLAMP_TO_EDGE,[od]:o.MIRRORED_REPEAT},Mt={[Ti]:o.NEAREST,[ZS]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[fh]:o.LINEAR_MIPMAP_NEAREST,[As]:o.LINEAR_MIPMAP_LINEAR},z={[tM]:o.NEVER,[rM]:o.ALWAYS,[eM]:o.LESS,[S_]:o.LEQUAL,[nM]:o.EQUAL,[sM]:o.GEQUAL,[iM]:o.GREATER,[aM]:o.NOTEQUAL};function nt(O,A){if(A.type===oa&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Oi||A.magFilter===fh||A.magFilter===lc||A.magFilter===As||A.minFilter===Oi||A.minFilter===fh||A.minFilter===lc||A.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,mt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,mt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,mt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Mt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Mt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,z[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ti||A.minFilter!==lc&&A.minFilter!==As||A.type===oa&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||a.get(A).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),a.get(A).__currentAnisotropy=A.anisotropy}}}function yt(O,A){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",F));const ht=A.source;let Et=x.get(ht);Et===void 0&&(Et={},x.set(ht,Et));const gt=pt(A);if(gt!==O.__cacheKey){Et[gt]===void 0&&(Et[gt]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,it=!0),Et[gt].usedTimes++;const jt=Et[O.__cacheKey];jt!==void 0&&(Et[O.__cacheKey].usedTimes--,jt.usedTimes===0&&L(A)),O.__cacheKey=gt,O.__webglTexture=Et[gt].texture}return it}function Q(O,A,it){let ht=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=o.TEXTURE_3D);const Et=yt(O,A),gt=A.source;i.bindTexture(ht,O.__webglTexture,o.TEXTURE0+it);const jt=a.get(gt);if(gt.version!==jt.__version||Et===!0){i.activeTexture(o.TEXTURE0+it);const Nt=Ee.getPrimaries(Ee.workingColorSpace),Pt=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),ge=A.colorSpace===Xa||Nt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let At=b(A.image,!1,l.maxTextureSize);At=we(A,At);const Bt=c.convert(A.format,A.colorSpace),Zt=c.convert(A.type);let Wt=N(A.internalFormat,Bt,Zt,A.colorSpace,A.isVideoTexture);nt(ht,A);let Ot;const $t=A.mipmaps,se=A.isVideoTexture!==!0,Oe=jt.__version===void 0||Et===!0,j=gt.dataReady,Rt=J(A,At);if(A.isDepthTexture)Wt=w(A.format===zr,A.type),Oe&&(se?i.texStorage2D(o.TEXTURE_2D,1,Wt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Bt,Zt,null));else if(A.isDataTexture)if($t.length>0){se&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,$t[0].width,$t[0].height);for(let lt=0,xt=$t.length;lt<xt;lt++)Ot=$t[lt],se?j&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Bt,Zt,Ot.data):i.texImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Bt,Zt,Ot.data);A.generateMipmaps=!1}else se?(Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,At.width,At.height,Bt,Zt,At.data)):i.texImage2D(o.TEXTURE_2D,0,Wt,At.width,At.height,0,Bt,Zt,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,$t[0].width,$t[0].height,At.depth);for(let lt=0,xt=$t.length;lt<xt;lt++)if(Ot=$t[lt],A.format!==bi)if(Bt!==null)if(se){if(j)if(A.layerUpdates.size>0){const Ct=W0(Ot.width,Ot.height,A.format,A.type);for(const Ut of A.layerUpdates){const te=Ot.data.subarray(Ut*Ct/Ot.data.BYTES_PER_ELEMENT,(Ut+1)*Ct/Ot.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,Ut,Ot.width,Ot.height,1,Bt,te)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Bt,Ot.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,Wt,Ot.width,Ot.height,At.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ot.width,Ot.height,At.depth,Bt,Zt,Ot.data):i.texImage3D(o.TEXTURE_2D_ARRAY,lt,Wt,Ot.width,Ot.height,At.depth,0,Bt,Zt,Ot.data)}else{se&&Oe&&i.texStorage2D(o.TEXTURE_2D,Rt,Wt,$t[0].width,$t[0].height);for(let lt=0,xt=$t.length;lt<xt;lt++)Ot=$t[lt],A.format!==bi?Bt!==null?se?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Bt,Ot.data):i.compressedTexImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?j&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ot.width,Ot.height,Bt,Zt,Ot.data):i.texImage2D(o.TEXTURE_2D,lt,Wt,Ot.width,Ot.height,0,Bt,Zt,Ot.data)}else if(A.isDataArrayTexture)if(se){if(Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Rt,Wt,At.width,At.height,At.depth),j)if(A.layerUpdates.size>0){const lt=W0(At.width,At.height,A.format,A.type);for(const xt of A.layerUpdates){const Ct=At.data.subarray(xt*lt/At.data.BYTES_PER_ELEMENT,(xt+1)*lt/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,At.width,At.height,1,Bt,Zt,Ct)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Bt,Zt,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Wt,At.width,At.height,At.depth,0,Bt,Zt,At.data);else if(A.isData3DTexture)se?(Oe&&i.texStorage3D(o.TEXTURE_3D,Rt,Wt,At.width,At.height,At.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Bt,Zt,At.data)):i.texImage3D(o.TEXTURE_3D,0,Wt,At.width,At.height,At.depth,0,Bt,Zt,At.data);else if(A.isFramebufferTexture){if(Oe)if(se)i.texStorage2D(o.TEXTURE_2D,Rt,Wt,At.width,At.height);else{let lt=At.width,xt=At.height;for(let Ct=0;Ct<Rt;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,Wt,lt,xt,0,Bt,Zt,null),lt>>=1,xt>>=1}}else if($t.length>0){if(se&&Oe){const lt=Yt($t[0]);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,lt.width,lt.height)}for(let lt=0,xt=$t.length;lt<xt;lt++)Ot=$t[lt],se?j&&i.texSubImage2D(o.TEXTURE_2D,lt,0,0,Bt,Zt,Ot):i.texImage2D(o.TEXTURE_2D,lt,Wt,Bt,Zt,Ot);A.generateMipmaps=!1}else if(se){if(Oe){const lt=Yt(At);i.texStorage2D(o.TEXTURE_2D,Rt,Wt,lt.width,lt.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Bt,Zt,At)}else i.texImage2D(o.TEXTURE_2D,0,Wt,Bt,Zt,At);M(A)&&_(ht),jt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ut(O,A,it){if(A.image.length!==6)return;const ht=yt(O,A),Et=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const gt=a.get(Et);if(Et.version!==gt.__version||ht===!0){i.activeTexture(o.TEXTURE0+it);const jt=Ee.getPrimaries(Ee.workingColorSpace),Nt=A.colorSpace===Xa?null:Ee.getPrimaries(A.colorSpace),Pt=A.colorSpace===Xa||jt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,Bt=[];for(let xt=0;xt<6;xt++)!ge&&!At?Bt[xt]=b(A.image[xt],!0,l.maxCubemapSize):Bt[xt]=At?A.image[xt].image:A.image[xt],Bt[xt]=we(A,Bt[xt]);const Zt=Bt[0],Wt=c.convert(A.format,A.colorSpace),Ot=c.convert(A.type),$t=N(A.internalFormat,Wt,Ot,A.colorSpace),se=A.isVideoTexture!==!0,Oe=gt.__version===void 0||ht===!0,j=Et.dataReady;let Rt=J(A,Zt);nt(o.TEXTURE_CUBE_MAP,A);let lt;if(ge){se&&Oe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,$t,Zt.width,Zt.height);for(let xt=0;xt<6;xt++){lt=Bt[xt].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){const Ut=lt[Ct];A.format!==bi?Wt!==null?se?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct,0,0,Ut.width,Ut.height,Wt,Ut.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct,$t,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct,0,0,Ut.width,Ut.height,Wt,Ot,Ut.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct,$t,Ut.width,Ut.height,0,Wt,Ot,Ut.data)}}}else{if(lt=A.mipmaps,se&&Oe){lt.length>0&&Rt++;const xt=Yt(Bt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Rt,$t,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(At){se?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Bt[xt].width,Bt[xt].height,Wt,Ot,Bt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,$t,Bt[xt].width,Bt[xt].height,0,Wt,Ot,Bt[xt].data);for(let Ct=0;Ct<lt.length;Ct++){const te=lt[Ct].image[xt].image;se?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct+1,0,0,te.width,te.height,Wt,Ot,te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct+1,$t,te.width,te.height,0,Wt,Ot,te.data)}}else{se?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Wt,Ot,Bt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,$t,Wt,Ot,Bt[xt]);for(let Ct=0;Ct<lt.length;Ct++){const Ut=lt[Ct];se?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct+1,0,0,Wt,Ot,Ut.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ct+1,$t,Wt,Ot,Ut.image[xt])}}}M(A)&&_(o.TEXTURE_CUBE_MAP),gt.__version=Et.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function bt(O,A,it,ht,Et,gt){const jt=c.convert(it.format,it.colorSpace),Nt=c.convert(it.type),Pt=N(it.internalFormat,jt,Nt,it.colorSpace),ge=a.get(A),At=a.get(it);if(At.__renderTarget=A,!ge.__hasExternalTextures){const Bt=Math.max(1,A.width>>gt),Zt=Math.max(1,A.height>>gt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,gt,Pt,Bt,Zt,A.depth,0,jt,Nt,null):i.texImage2D(Et,gt,Pt,Bt,Zt,0,jt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),me(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,Et,At.__webglTexture,0,ue(A)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,Et,At.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function St(O,A,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const ht=A.depthTexture,Et=ht&&ht.isDepthTexture?ht.type:null,gt=w(A.stencilBuffer,Et),jt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ue(A);me(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,gt,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,O)}else{const ht=A.textures;for(let Et=0;Et<ht.length;Et++){const gt=ht[Et],jt=c.convert(gt.format,gt.colorSpace),Nt=c.convert(gt.type),Pt=N(gt.internalFormat,jt,Nt,gt.colorSpace),ge=ue(A);it&&me(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,Pt,A.width,A.height):me(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,Pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Gt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=a.get(A.depthTexture);ht.__renderTarget=A,(!ht.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),_t(A.depthTexture,0);const Et=ht.__webglTexture,gt=ue(A);if(A.depthTexture.format===wr)me(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(A.depthTexture.format===zr)me(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function Ht(O){const A=a.get(O),it=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const ht=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){const Et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",Et)};ht.addEventListener("dispose",Et),A.__depthDisposeCallback=Et}A.__boundDepthTexture=ht}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Gt(A.__webglFramebuffer,O)}else if(it){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=o.createRenderbuffer(),St(A.__webglDepthbuffer[ht],O,!1);else{const Et=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,gt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),St(A.__webglDepthbuffer,O,!1);else{const ht=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,ht,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function ie(O,A,it){const ht=a.get(O);A!==void 0&&bt(ht.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Ht(O)}function Le(O){const A=O.texture,it=a.get(O),ht=a.get(A);O.addEventListener("dispose",P);const Et=O.textures,gt=O.isWebGLCubeRenderTarget===!0,jt=Et.length>1;if(jt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=A.version,f.memory.textures++),gt){it.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[Nt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)it.__webglFramebuffer[Nt][Pt]=o.createFramebuffer()}else it.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)it.__webglFramebuffer[Nt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Nt=0,Pt=Et.length;Nt<Pt;Nt++){const ge=a.get(Et[Nt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),f.memory.textures++)}if(O.samples>0&&me(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Nt=0;Nt<Et.length;Nt++){const Pt=Et[Nt];it.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Nt]);const ge=c.convert(Pt.format,Pt.colorSpace),At=c.convert(Pt.type),Bt=N(Pt.internalFormat,ge,At,Pt.colorSpace,O.isXRRenderTarget===!0),Zt=ue(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,Bt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),St(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),nt(o.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)bt(it.__webglFramebuffer[Nt][Pt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pt);else bt(it.__webglFramebuffer[Nt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);M(A)&&_(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Nt=0,Pt=Et.length;Nt<Pt;Nt++){const ge=Et[Nt],At=a.get(ge);i.bindTexture(o.TEXTURE_2D,At.__webglTexture),nt(o.TEXTURE_2D,ge),bt(it.__webglFramebuffer,O,ge,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),M(ge)&&_(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Nt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,ht.__webglTexture),nt(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)bt(it.__webglFramebuffer[Pt],O,A,o.COLOR_ATTACHMENT0,Nt,Pt);else bt(it.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Nt,0);M(A)&&_(Nt),i.unbindTexture()}O.depthBuffer&&Ht(O)}function fe(O){const A=O.textures;for(let it=0,ht=A.length;it<ht;it++){const Et=A[it];if(M(Et)){const gt=U(O),jt=a.get(Et).__webglTexture;i.bindTexture(gt,jt),_(gt),i.unbindTexture()}}}const We=[],Z=[];function Tn(O){if(O.samples>0){if(me(O)===!1){const A=O.textures,it=O.width,ht=O.height;let Et=o.COLOR_BUFFER_BIT;const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=a.get(O),Nt=A.length>1;if(Nt)for(let Pt=0;Pt<A.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Pt]);const ge=a.get(A[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,it,ht,0,0,it,ht,Et,o.NEAREST),p===!0&&(We.length=0,Z.length=0,We.push(o.COLOR_ATTACHMENT0+Pt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(We.push(gt),Z.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Z)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,We))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Pt=0;Pt<A.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Pt]);const ge=a.get(A[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ue(O){return Math.min(l.maxSamples,O.samples)}function me(O){const A=a.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Kt(O){const A=f.render.frame;g.get(O)!==A&&(g.set(O,A),O.update())}function we(O,A){const it=O.colorSpace,ht=O.format,Et=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==Br&&it!==Xa&&(Ee.getTransfer(it)===Fe?(ht!==bi||Et!==fa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function Yt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=rt,this.resetTextureUnits=ct,this.setTexture2D=_t,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=X,this.rebindTextures=ie,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=me}function uA(o,t){function i(a,l=Xa){let c;const f=Ee.getTransfer(l);if(a===fa)return o.UNSIGNED_BYTE;if(a===Vd)return o.UNSIGNED_SHORT_4_4_4_4;if(a===kd)return o.UNSIGNED_SHORT_5_5_5_1;if(a===d_)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===f_)return o.BYTE;if(a===h_)return o.SHORT;if(a===qo)return o.UNSIGNED_SHORT;if(a===Gd)return o.INT;if(a===Rs)return o.UNSIGNED_INT;if(a===oa)return o.FLOAT;if(a===Zo)return o.HALF_FLOAT;if(a===p_)return o.ALPHA;if(a===m_)return o.RGB;if(a===bi)return o.RGBA;if(a===g_)return o.LUMINANCE;if(a===v_)return o.LUMINANCE_ALPHA;if(a===wr)return o.DEPTH_COMPONENT;if(a===zr)return o.DEPTH_STENCIL;if(a===__)return o.RED;if(a===Xd)return o.RED_INTEGER;if(a===x_)return o.RG;if(a===jd)return o.RG_INTEGER;if(a===Wd)return o.RGBA_INTEGER;if(a===Bc||a===Ic||a===Fc||a===Hc)if(f===Fe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Bc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Ic)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Fc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Hc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Bc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Ic)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Fc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Hc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===ld||a===cd||a===ud||a===fd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===ld)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===cd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===ud)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===fd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===hd||a===dd||a===pd)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===hd||a===dd)return f===Fe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===pd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===md||a===gd||a===vd||a===_d||a===xd||a===yd||a===Sd||a===Md||a===Ed||a===bd||a===Td||a===Ad||a===Rd||a===Cd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===md)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===gd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===vd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===_d)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===xd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===yd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Sd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Md)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Ed)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===bd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Td)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Ad)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Rd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Cd)return f===Fe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Gc||a===wd||a===Dd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===Gc)return f===Fe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===wd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Dd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===y_||a===Nd||a===Ud||a===Ld)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===Gc)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Nd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Ud)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Ld)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Or?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:i}}class fA extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ca extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hA={type:"move"};class Hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const a of t.hand.values())this._getHandJoint(i,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,a){let l=null,c=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){f=!0;for(const b of t.hand.values()){const M=i.getJointPose(b,a),_=this._getHandJoint(m,b);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=g.position.distanceTo(v.position),S=.02,E=.005;m.inputState.pinching&&x>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,a),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(hA)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const a=new ca;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[i.jointName]=a,t.add(a)}return t.joints[i.jointName]}}const dA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class mA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,a){if(this.texture===null){const l=new Xn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=a.depthNear||i.depthFar!=a.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,a=new Ka({vertexShader:dA,fragmentShader:pA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new gn(new Kc(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gA extends Ir{constructor(t,i){super();const a=this;let l=null,c=1,f=null,d="local-floor",p=1,m=null,g=null,v=null,x=null,S=null,E=null;const b=new mA,M=i.getContextAttributes();let _=null,U=null;const N=[],w=[],J=new zt;let F=null;const P=new Vn;P.viewport=new Ge;const W=new Vn;W.viewport=new Ge;const L=[P,W],D=new fA;let V=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ut=N[Q];return ut===void 0&&(ut=new Hh,N[Q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Q){let ut=N[Q];return ut===void 0&&(ut=new Hh,N[Q]=ut),ut.getGripSpace()},this.getHand=function(Q){let ut=N[Q];return ut===void 0&&(ut=new Hh,N[Q]=ut),ut.getHandSpace()};function rt(Q){const ut=w.indexOf(Q.inputSource);if(ut===-1)return;const bt=N[ut];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,m||f),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function pt(){l.removeEventListener("select",rt),l.removeEventListener("selectstart",rt),l.removeEventListener("selectend",rt),l.removeEventListener("squeeze",rt),l.removeEventListener("squeezestart",rt),l.removeEventListener("squeezeend",rt),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",_t);for(let Q=0;Q<N.length;Q++){const ut=w[Q];ut!==null&&(w[Q]=null,N[Q].disconnect(ut))}V=null,ct=null,b.reset(),t.setRenderTarget(_),S=null,x=null,v=null,l=null,U=null,yt.stop(),a.isPresenting=!1,t.setPixelRatio(F),t.setSize(J.width,J.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){d=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(Q){m=Q},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(Q){if(l=Q,l!==null){if(_=t.getRenderTarget(),l.addEventListener("select",rt),l.addEventListener("selectstart",rt),l.addEventListener("selectend",rt),l.addEventListener("squeeze",rt),l.addEventListener("squeezestart",rt),l.addEventListener("squeezeend",rt),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",_t),M.xrCompatible!==!0&&await i.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(J),l.renderState.layers===void 0){const ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,ut),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new Cs(S.framebufferWidth,S.framebufferHeight,{format:bi,type:fa,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let ut=null,bt=null,St=null;M.depth&&(St=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ut=M.stencil?zr:wr,bt=M.stencil?Or:Rs);const Gt={colorFormat:i.RGBA8,depthFormat:St,scaleFactor:c};v=new XRWebGLBinding(l,i),x=v.createProjectionLayer(Gt),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),U=new Cs(x.textureWidth,x.textureHeight,{format:bi,type:fa,depthTexture:new O_(x.textureWidth,x.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function _t(Q){for(let ut=0;ut<Q.removed.length;ut++){const bt=Q.removed[ut],St=w.indexOf(bt);St>=0&&(w[St]=null,N[St].disconnect(bt))}for(let ut=0;ut<Q.added.length;ut++){const bt=Q.added[ut];let St=w.indexOf(bt);if(St===-1){for(let Ht=0;Ht<N.length;Ht++)if(Ht>=w.length){w.push(bt),St=Ht;break}else if(w[Ht]===null){w[Ht]=bt,St=Ht;break}if(St===-1)break}const Gt=N[St];Gt&&Gt.connect(bt)}}const B=new H,k=new H;function X(Q,ut,bt){B.setFromMatrixPosition(ut.matrixWorld),k.setFromMatrixPosition(bt.matrixWorld);const St=B.distanceTo(k),Gt=ut.projectionMatrix.elements,Ht=bt.projectionMatrix.elements,ie=Gt[14]/(Gt[10]-1),Le=Gt[14]/(Gt[10]+1),fe=(Gt[9]+1)/Gt[5],We=(Gt[9]-1)/Gt[5],Z=(Gt[8]-1)/Gt[0],Tn=(Ht[8]+1)/Ht[0],ue=ie*Z,me=ie*Tn,Kt=St/(-Z+Tn),we=Kt*-Z;if(ut.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(we),Q.translateZ(Kt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Gt[10]===-1)Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Yt=ie+Kt,O=Le+Kt,A=ue-we,it=me+(St-we),ht=fe*Le/O*Yt,Et=We*Le/O*Yt;Q.projectionMatrix.makePerspective(A,it,ht,Et,Yt,O),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function mt(Q,ut){ut===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ut.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(l===null)return;let ut=Q.near,bt=Q.far;b.texture!==null&&(b.depthNear>0&&(ut=b.depthNear),b.depthFar>0&&(bt=b.depthFar)),D.near=W.near=P.near=ut,D.far=W.far=P.far=bt,(V!==D.near||ct!==D.far)&&(l.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,ct=D.far),P.layers.mask=Q.layers.mask|2,W.layers.mask=Q.layers.mask|4,D.layers.mask=P.layers.mask|W.layers.mask;const St=Q.parent,Gt=D.cameras;mt(D,St);for(let Ht=0;Ht<Gt.length;Ht++)mt(Gt[Ht],St);Gt.length===2?X(D,P,W):D.projectionMatrix.copy(P.projectionMatrix),Mt(Q,D,St)};function Mt(Q,ut,bt){bt===null?Q.matrix.copy(ut.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ut.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ut.projectionMatrix),Q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=zd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(Q){p=Q,x!==null&&(x.fixedFoveation=Q),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=Q)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(D)};let z=null;function nt(Q,ut){if(g=ut.getViewerPose(m||f),E=ut,g!==null){const bt=g.views;S!==null&&(t.setRenderTargetFramebuffer(U,S.framebuffer),t.setRenderTarget(U));let St=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let Ht=0;Ht<bt.length;Ht++){const ie=bt[Ht];let Le=null;if(S!==null)Le=S.getViewport(ie);else{const We=v.getViewSubImage(x,ie);Le=We.viewport,Ht===0&&(t.setRenderTargetTextures(U,We.colorTexture,x.ignoreDepthValues?void 0:We.depthStencilTexture),t.setRenderTarget(U))}let fe=L[Ht];fe===void 0&&(fe=new Vn,fe.layers.enable(Ht),fe.viewport=new Ge,L[Ht]=fe),fe.matrix.fromArray(ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ht===0&&(D.matrix.copy(fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(fe)}const Gt=l.enabledFeatures;if(Gt&&Gt.includes("depth-sensing")){const Ht=v.getDepthInformation(bt[0]);Ht&&Ht.isValid&&Ht.texture&&b.init(t,Ht,l.renderState)}}for(let bt=0;bt<N.length;bt++){const St=w[bt],Gt=N[bt];St!==null&&Gt!==void 0&&Gt.update(St,ut,m||f)}z&&z(Q,ut),ut.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ut}),E=null}const yt=new U_;yt.setAnimationLoop(nt),this.setAnimationLoop=function(Q){z=Q},this.dispose=function(){}}}const ys=new ha,vA=new ke;function _A(o,t){function i(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function a(M,_){_.color.getRGB(M.fogColor.value,w_(o)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function l(M,_,U,N,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?c(M,_):_.isMeshToonMaterial?(c(M,_),v(M,_)):_.isMeshPhongMaterial?(c(M,_),g(M,_)):_.isMeshStandardMaterial?(c(M,_),x(M,_),_.isMeshPhysicalMaterial&&S(M,_,w)):_.isMeshMatcapMaterial?(c(M,_),E(M,_)):_.isMeshDepthMaterial?c(M,_):_.isMeshDistanceMaterial?(c(M,_),b(M,_)):_.isMeshNormalMaterial?c(M,_):_.isLineBasicMaterial?(f(M,_),_.isLineDashedMaterial&&d(M,_)):_.isPointsMaterial?p(M,_,U,N):_.isSpriteMaterial?m(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function c(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,i(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===kn&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,i(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===kn&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,i(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,i(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);const U=t.get(_),N=U.envMap,w=U.envMapRotation;N&&(M.envMap.value=N,ys.copy(w),ys.x*=-1,ys.y*=-1,ys.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),M.envMapRotation.value.setFromMatrix4(vA.makeRotationFromEuler(ys)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,M.aoMapTransform))}function f(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform))}function d(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function p(M,_,U,N){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*U,M.scale.value=N*.5,_.map&&(M.map.value=_.map,i(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function m(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,i(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,i(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function g(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function v(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function x(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function S(M,_,U){M.ior.value=_.ior,_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===kn&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,_){_.matcap&&(M.matcap.value=_.matcap)}function b(M,_){const U=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:l}}function xA(o,t,i,a){let l={},c={},f=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,N){const w=N.program;a.uniformBlockBinding(U,w)}function m(U,N){let w=l[U.id];w===void 0&&(E(U),w=g(U),l[U.id]=w,U.addEventListener("dispose",M));const J=N.program;a.updateUBOMapping(U,J);const F=t.render.frame;c[U.id]!==F&&(x(U),c[U.id]=F)}function g(U){const N=v();U.__bindingPointIndex=N;const w=o.createBuffer(),J=U.__size,F=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,J,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,w),w}function v(){for(let U=0;U<d;U++)if(f.indexOf(U)===-1)return f.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const N=l[U.id],w=U.uniforms,J=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,P=w.length;F<P;F++){const W=Array.isArray(w[F])?w[F]:[w[F]];for(let L=0,D=W.length;L<D;L++){const V=W[L];if(S(V,F,L,J)===!0){const ct=V.__offset,rt=Array.isArray(V.value)?V.value:[V.value];let pt=0;for(let _t=0;_t<rt.length;_t++){const B=rt[_t],k=b(B);typeof B=="number"||typeof B=="boolean"?(V.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,ct+pt,V.__data)):B.isMatrix3?(V.__data[0]=B.elements[0],V.__data[1]=B.elements[1],V.__data[2]=B.elements[2],V.__data[3]=0,V.__data[4]=B.elements[3],V.__data[5]=B.elements[4],V.__data[6]=B.elements[5],V.__data[7]=0,V.__data[8]=B.elements[6],V.__data[9]=B.elements[7],V.__data[10]=B.elements[8],V.__data[11]=0):(B.toArray(V.__data,pt),pt+=k.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,N,w,J){const F=U.value,P=N+"_"+w;if(J[P]===void 0)return typeof F=="number"||typeof F=="boolean"?J[P]=F:J[P]=F.clone(),!0;{const W=J[P];if(typeof F=="number"||typeof F=="boolean"){if(W!==F)return J[P]=F,!0}else if(W.equals(F)===!1)return W.copy(F),!0}return!1}function E(U){const N=U.uniforms;let w=0;const J=16;for(let P=0,W=N.length;P<W;P++){const L=Array.isArray(N[P])?N[P]:[N[P]];for(let D=0,V=L.length;D<V;D++){const ct=L[D],rt=Array.isArray(ct.value)?ct.value:[ct.value];for(let pt=0,_t=rt.length;pt<_t;pt++){const B=rt[pt],k=b(B),X=w%J,mt=X%k.boundary,Mt=X+mt;w+=mt,Mt!==0&&J-Mt<k.storage&&(w+=J-Mt),ct.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=w,w+=k.storage}}}const F=w%J;return F>0&&(w+=J-F),U.__size=w,U.__cache={},this}function b(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const w=f.indexOf(N.__bindingPointIndex);f.splice(w,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function _(){for(const U in l)o.deleteBuffer(l[U]);f=[],l={},c={}}return{bind:p,update:m,dispose:_}}class F_{constructor(t={}){const{canvas:i=lM(),context:a=null,depth:l=!0,stencil:c=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let S;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=a.getContextAttributes().alpha}else S=f;const E=new Uint32Array(4),b=new Int32Array(4);let M=null,_=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=Wa,this.toneMappingExposure=1;const w=this;let J=!1,F=0,P=0,W=null,L=-1,D=null;const V=new Ge,ct=new Ge;let rt=null;const pt=new pe(0);let _t=0,B=i.width,k=i.height,X=1,mt=null,Mt=null;const z=new Ge(0,0,B,k),nt=new Ge(0,0,B,k);let yt=!1;const Q=new Yd;let ut=!1,bt=!1;const St=new ke,Gt=new ke,Ht=new H,ie=new Ge,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let fe=!1;function We(){return W===null?X:1}let Z=a;function Tn(R,q){return i.getContext(R,q)}try{const R={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Hd}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),Z===null){const q="webgl2";if(Z=Tn(q,R),Z===null)throw Tn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ue,me,Kt,we,Yt,O,A,it,ht,Et,gt,jt,Nt,Pt,ge,At,Bt,Zt,Wt,Ot,$t,se,Oe,j;function Rt(){ue=new TT(Z),ue.init(),se=new uA(Z,ue),me=new xT(Z,ue,t,se),Kt=new oA(Z,ue),me.reverseDepthBuffer&&x&&Kt.buffers.depth.setReversed(!0),we=new CT(Z),Yt=new W1,O=new cA(Z,ue,Kt,Yt,me,se,we),A=new ST(w),it=new bT(w),ht=new zM(Z),Oe=new vT(Z,ht),Et=new AT(Z,ht,we,Oe),gt=new DT(Z,Et,ht,we),Wt=new wT(Z,me,O),At=new yT(Yt),jt=new j1(w,A,it,ue,me,Oe,At),Nt=new _A(w,Yt),Pt=new Y1,ge=new tA(ue),Zt=new gT(w,A,it,Kt,gt,S,p),Bt=new sA(w,gt,me),j=new xA(Z,we,me,Kt),Ot=new _T(Z,ue,we),$t=new RT(Z,ue,we),we.programs=jt.programs,w.capabilities=me,w.extensions=ue,w.properties=Yt,w.renderLists=Pt,w.shadowMap=Bt,w.state=Kt,w.info=we}Rt();const lt=new gA(w,Z);this.xr=lt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const R=ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(B,k,!1))},this.getSize=function(R){return R.set(B,k)},this.setSize=function(R,q,st=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,k=q,i.width=Math.floor(R*X),i.height=Math.floor(q*X),st===!0&&(i.style.width=R+"px",i.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(B*X,k*X).floor()},this.setDrawingBufferSize=function(R,q,st){B=R,k=q,X=st,i.width=Math.floor(R*st),i.height=Math.floor(q*st),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,q,st,at){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,q,st,at),Kt.viewport(V.copy(z).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,q,st,at){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,q,st,at),Kt.scissor(ct.copy(nt).multiplyScalar(X).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){Kt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(R=!0,q=!0,st=!0){let at=0;if(R){let Y=!1;if(W!==null){const Tt=W.texture.format;Y=Tt===Wd||Tt===jd||Tt===Xd}if(Y){const Tt=W.texture.type,wt=Tt===fa||Tt===Rs||Tt===qo||Tt===Or||Tt===Vd||Tt===kd,Dt=Zt.getClearColor(),Vt=Zt.getClearAlpha(),ee=Dt.r,Jt=Dt.g,It=Dt.b;wt?(E[0]=ee,E[1]=Jt,E[2]=It,E[3]=Vt,Z.clearBufferuiv(Z.COLOR,0,E)):(b[0]=ee,b[1]=Jt,b[2]=It,b[3]=Vt,Z.clearBufferiv(Z.COLOR,0,b))}else at|=Z.COLOR_BUFFER_BIT}q&&(at|=Z.DEPTH_BUFFER_BIT),st&&(at|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),Pt.dispose(),ge.dispose(),Yt.dispose(),A.dispose(),it.dispose(),gt.dispose(),Oe.dispose(),j.dispose(),jt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Hr),lt.removeEventListener("sessionend",Gr),Ai.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),J=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),J=!1;const R=we.autoReset,q=Bt.enabled,st=Bt.autoUpdate,at=Bt.needsUpdate,Y=Bt.type;Rt(),we.autoReset=R,Bt.enabled=q,Bt.autoUpdate=st,Bt.needsUpdate=at,Bt.type=Y}function Ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){const q=R.target;q.removeEventListener("dispose",te),qe(q)}function qe(R){on(R),Yt.remove(R)}function on(R){const q=Yt.get(R).programs;q!==void 0&&(q.forEach(function(st){jt.releaseProgram(st)}),R.isShaderMaterial&&jt.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,st,at,Y,Tt){q===null&&(q=Le);const wt=Y.isMesh&&Y.matrixWorld.determinant()<0,Dt=kr(R,q,st,at,Y);Kt.setMaterial(at,wt);let Vt=st.index,ee=1;if(at.wireframe===!0){if(Vt=Et.getWireframeAttribute(st),Vt===void 0)return;ee=2}const Jt=st.drawRange,It=st.attributes.position;let Se=Jt.start*ee,De=(Jt.start+Jt.count)*ee;Tt!==null&&(Se=Math.max(Se,Tt.start*ee),De=Math.min(De,(Tt.start+Tt.count)*ee)),Vt!==null?(Se=Math.max(Se,0),De=Math.min(De,Vt.count)):It!=null&&(Se=Math.max(Se,0),De=Math.min(De,It.count));const ze=De-Se;if(ze<0||ze===1/0)return;Oe.setup(Y,at,Dt,st,Vt);let An,xe=Ot;if(Vt!==null&&(An=ht.get(Vt),xe=$t,xe.setIndex(An)),Y.isMesh)at.wireframe===!0?(Kt.setLineWidth(at.wireframeLinewidth*We()),xe.setMode(Z.LINES)):xe.setMode(Z.TRIANGLES);else if(Y.isLine){let kt=at.linewidth;kt===void 0&&(kt=1),Kt.setLineWidth(kt*We()),Y.isLineSegments?xe.setMode(Z.LINES):Y.isLineLoop?xe.setMode(Z.LINE_LOOP):xe.setMode(Z.LINE_STRIP)}else Y.isPoints?xe.setMode(Z.POINTS):Y.isSprite&&xe.setMode(Z.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const kt=Y._multiDrawStarts,ln=Y._multiDrawCounts,ae=Y._multiDrawCount,zn=Vt?ht.get(Vt).bytesPerElement:1,da=Yt.get(at).currentProgram.getUniforms();for(let xn=0;xn<ae;xn++)da.setValue(Z,"_gl_DrawID",xn),xe.render(kt[xn]/zn,ln[xn])}else if(Y.isInstancedMesh)xe.renderInstances(Se,ze,Y.count);else if(st.isInstancedBufferGeometry){const kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ln=Math.min(st.instanceCount,kt);xe.renderInstances(Se,ze,ln)}else xe.render(Se,ze)};function Me(R,q,st){R.transparent===!0&&R.side===Ui&&R.forceSinglePass===!1?(R.side=kn,R.needsUpdate=!0,Ke(R,q,st),R.side=Ya,R.needsUpdate=!0,Ke(R,q,st),R.side=Ui):Ke(R,q,st)}this.compile=function(R,q,st=null){st===null&&(st=R),_=ge.get(st),_.init(q),N.push(_),st.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),R!==st&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights();const at=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let wt=0;wt<Tt.length;wt++){const Dt=Tt[wt];Me(Dt,st,Y),at.add(Dt)}else Me(Tt,st,Y),at.add(Tt)}),N.pop(),_=null,at},this.compileAsync=function(R,q,st=null){const at=this.compile(R,q,st);return new Promise(Y=>{function Tt(){if(at.forEach(function(wt){Yt.get(wt).currentProgram.isReady()&&at.delete(wt)}),at.size===0){Y(R);return}setTimeout(Tt,10)}ue.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let vn=null;function pi(R){vn&&vn(R)}function Hr(){Ai.stop()}function Gr(){Ai.start()}const Ai=new U_;Ai.setAnimationLoop(pi),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){vn=R,lt.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},lt.addEventListener("sessionstart",Hr),lt.addEventListener("sessionend",Gr),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(q),q=lt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,q,W),_=ge.get(R,N.length),_.init(q),N.push(_),Gt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(Gt),bt=this.localClippingEnabled,ut=At.init(this.clippingPlanes,bt),M=Pt.get(R,U.length),M.init(),U.push(M),lt.enabled===!0&&lt.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Qa(Tt,q,-1/0,w.sortObjects)}Qa(R,q,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(mt,Mt),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Zt.addToRenderList(M,R),this.info.render.frame++,ut===!0&&At.beginShadows();const st=_.state.shadowsArray;Bt.render(st,R,q),ut===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=M.opaque,Y=M.transmissive;if(_.setupLights(),q.isArrayCamera){const Tt=q.cameras;if(Y.length>0)for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Vt=Tt[wt];Vr(at,Y,R,Vt)}fe&&Zt.render(R);for(let wt=0,Dt=Tt.length;wt<Dt;wt++){const Vt=Tt[wt];Ds(M,R,Vt,Vt.viewport)}}else Y.length>0&&Vr(at,Y,R,q),fe&&Zt.render(R),Ds(M,R,q);W!==null&&(O.updateMultisampleRenderTarget(W),O.updateRenderTargetMipmap(W)),R.isScene===!0&&R.onAfterRender(w,R,q),Oe.resetDefaultState(),L=-1,D=null,N.pop(),N.length>0?(_=N[N.length-1],ut===!0&&At.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Qa(R,q,st,at){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){at&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Gt);const wt=gt.update(R),Dt=R.material;Dt.visible&&M.push(R,wt,Dt,st,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const wt=gt.update(R),Dt=R.material;if(at&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ie.copy(wt.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Gt)),Array.isArray(Dt)){const Vt=wt.groups;for(let ee=0,Jt=Vt.length;ee<Jt;ee++){const It=Vt[ee],Se=Dt[It.materialIndex];Se&&Se.visible&&M.push(R,wt,Se,st,ie.z,It)}}else Dt.visible&&M.push(R,wt,Dt,st,ie.z,null)}}const Tt=R.children;for(let wt=0,Dt=Tt.length;wt<Dt;wt++)Qa(Tt[wt],q,st,at)}function Ds(R,q,st,at){const Y=R.opaque,Tt=R.transmissive,wt=R.transparent;_.setupLightsView(st),ut===!0&&At.setGlobalState(w.clippingPlanes,st),at&&Kt.viewport(V.copy(at)),Y.length>0&&Ja(Y,q,st),Tt.length>0&&Ja(Tt,q,st),wt.length>0&&Ja(wt,q,st),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function Vr(R,q,st,at){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[at.id]===void 0&&(_.state.transmissionRenderTarget[at.id]=new Cs(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Zo:fa,minFilter:As,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const Tt=_.state.transmissionRenderTarget[at.id],wt=at.viewport||V;Tt.setSize(wt.z,wt.w);const Dt=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(pt),_t=w.getClearAlpha(),_t<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Zt.render(st);const Vt=w.toneMapping;w.toneMapping=Wa;const ee=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),_.setupLightsView(at),ut===!0&&At.setGlobalState(w.clippingPlanes,at),Ja(R,st,at),O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let It=0,Se=q.length;It<Se;It++){const De=q[It],ze=De.object,An=De.geometry,xe=De.material,kt=De.group;if(xe.side===Ui&&ze.layers.test(at.layers)){const ln=xe.side;xe.side=kn,xe.needsUpdate=!0,mi(ze,st,at,An,xe,kt),xe.side=ln,xe.needsUpdate=!0,Jt=!0}}Jt===!0&&(O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Dt),w.setClearColor(pt,_t),ee!==void 0&&(at.viewport=ee),w.toneMapping=Vt}function Ja(R,q,st){const at=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Tt=R.length;Y<Tt;Y++){const wt=R[Y],Dt=wt.object,Vt=wt.geometry,ee=at===null?wt.material:at,Jt=wt.group;Dt.layers.test(st.layers)&&mi(Dt,q,st,Vt,ee,Jt)}}function mi(R,q,st,at,Y,Tt){R.onBeforeRender(w,q,st,at,Y,Tt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(w,q,st,at,R,Tt),Y.transparent===!0&&Y.side===Ui&&Y.forceSinglePass===!1?(Y.side=kn,Y.needsUpdate=!0,w.renderBufferDirect(st,q,at,Y,R,Tt),Y.side=Ya,Y.needsUpdate=!0,w.renderBufferDirect(st,q,at,Y,R,Tt),Y.side=Ui):w.renderBufferDirect(st,q,at,Y,R,Tt),R.onAfterRender(w,q,st,at,Y,Tt)}function Ke(R,q,st){q.isScene!==!0&&(q=Le);const at=Yt.get(R),Y=_.state.lights,Tt=_.state.shadowsArray,wt=Y.state.version,Dt=jt.getParameters(R,Y.state,Tt,q,st),Vt=jt.getProgramCacheKey(Dt);let ee=at.programs;at.environment=R.isMeshStandardMaterial?q.environment:null,at.fog=q.fog,at.envMap=(R.isMeshStandardMaterial?it:A).get(R.envMap||at.environment),at.envMapRotation=at.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",te),ee=new Map,at.programs=ee);let Jt=ee.get(Vt);if(Jt!==void 0){if(at.currentProgram===Jt&&at.lightsStateVersion===wt)return Pi(R,Dt),Jt}else Dt.uniforms=jt.getUniforms(R),R.onBeforeCompile(Dt,w),Jt=jt.acquireProgram(Dt,Vt),ee.set(Vt,Jt),at.uniforms=Dt.uniforms;const It=at.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=At.uniform),Pi(R,Dt),at.needsLights=$c(R),at.lightsStateVersion=wt,at.needsLights&&(It.ambientLightColor.value=Y.state.ambient,It.lightProbe.value=Y.state.probe,It.directionalLights.value=Y.state.directional,It.directionalLightShadows.value=Y.state.directionalShadow,It.spotLights.value=Y.state.spot,It.spotLightShadows.value=Y.state.spotShadow,It.rectAreaLights.value=Y.state.rectArea,It.ltc_1.value=Y.state.rectAreaLTC1,It.ltc_2.value=Y.state.rectAreaLTC2,It.pointLights.value=Y.state.point,It.pointLightShadows.value=Y.state.pointShadow,It.hemisphereLights.value=Y.state.hemi,It.directionalShadowMap.value=Y.state.directionalShadowMap,It.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,It.spotShadowMap.value=Y.state.spotShadowMap,It.spotLightMatrix.value=Y.state.spotLightMatrix,It.spotLightMap.value=Y.state.spotLightMap,It.pointShadowMap.value=Y.state.pointShadowMap,It.pointShadowMatrix.value=Y.state.pointShadowMatrix),at.currentProgram=Jt,at.uniformsList=null,Jt}function _n(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=Vc.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Pi(R,q){const st=Yt.get(R);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function kr(R,q,st,at,Y){q.isScene!==!0&&(q=Le),O.resetTextureUnits();const Tt=q.fog,wt=at.isMeshStandardMaterial?q.environment:null,Dt=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Br,Vt=(at.isMeshStandardMaterial?it:A).get(at.envMap||wt),ee=at.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Jt=!!st.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),It=!!st.morphAttributes.position,Se=!!st.morphAttributes.normal,De=!!st.morphAttributes.color;let ze=Wa;at.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ze=w.toneMapping);const An=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,xe=An!==void 0?An.length:0,kt=Yt.get(at),ln=_.state.lights;if(ut===!0&&(bt===!0||R!==D)){const Rn=R===D&&at.id===L;At.setState(at,R,Rn)}let ae=!1;at.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ln.state.version||kt.outputColorSpace!==Dt||Y.isBatchedMesh&&kt.batching===!1||!Y.isBatchedMesh&&kt.batching===!0||Y.isBatchedMesh&&kt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&kt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&kt.instancing===!1||!Y.isInstancedMesh&&kt.instancing===!0||Y.isSkinnedMesh&&kt.skinning===!1||!Y.isSkinnedMesh&&kt.skinning===!0||Y.isInstancedMesh&&kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&kt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&kt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&kt.instancingMorph===!1&&Y.morphTexture!==null||kt.envMap!==Vt||at.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==At.numPlanes||kt.numIntersection!==At.numIntersection)||kt.vertexAlphas!==ee||kt.vertexTangents!==Jt||kt.morphTargets!==It||kt.morphNormals!==Se||kt.morphColors!==De||kt.toneMapping!==ze||kt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,kt.__version=at.version);let zn=kt.currentProgram;ae===!0&&(zn=Ke(at,q,Y));let da=!1,xn=!1,pa=!1;const Ce=zn.getUniforms(),ei=kt.uniforms;if(Kt.useProgram(zn.program)&&(da=!0,xn=!0,pa=!0),at.id!==L&&(L=at.id,xn=!0),da||D!==R){Kt.buffers.depth.getReversed()?(St.copy(R.projectionMatrix),uM(St),fM(St),Ce.setValue(Z,"projectionMatrix",St)):Ce.setValue(Z,"projectionMatrix",R.projectionMatrix),Ce.setValue(Z,"viewMatrix",R.matrixWorldInverse);const gi=Ce.map.cameraPosition;gi!==void 0&&gi.setValue(Z,Ht.setFromMatrixPosition(R.matrixWorld)),me.logarithmicDepthBuffer&&Ce.setValue(Z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ce.setValue(Z,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,xn=!0,pa=!0)}if(Y.isSkinnedMesh){Ce.setOptional(Z,Y,"bindMatrix"),Ce.setOptional(Z,Y,"bindMatrixInverse");const Rn=Y.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ce.setValue(Z,"boneTexture",Rn.boneTexture,O))}Y.isBatchedMesh&&(Ce.setOptional(Z,Y,"batchingTexture"),Ce.setValue(Z,"batchingTexture",Y._matricesTexture,O),Ce.setOptional(Z,Y,"batchingIdTexture"),Ce.setValue(Z,"batchingIdTexture",Y._indirectTexture,O),Ce.setOptional(Z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ce.setValue(Z,"batchingColorTexture",Y._colorsTexture,O));const dn=st.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Wt.update(Y,st,zn),(xn||kt.receiveShadow!==Y.receiveShadow)&&(kt.receiveShadow=Y.receiveShadow,Ce.setValue(Z,"receiveShadow",Y.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(ei.envMap.value=Vt,ei.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&q.environment!==null&&(ei.envMapIntensity.value=q.environmentIntensity),xn&&(Ce.setValue(Z,"toneMappingExposure",w.toneMappingExposure),kt.needsLights&&Jc(ei,pa),Tt&&at.fog===!0&&Nt.refreshFogUniforms(ei,Tt),Nt.refreshMaterialUniforms(ei,at,X,k,_.state.transmissionRenderTarget[R.id]),Vc.upload(Z,_n(kt),ei,O)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Vc.upload(Z,_n(kt),ei,O),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ce.setValue(Z,"center",Y.center),Ce.setValue(Z,"modelViewMatrix",Y.modelViewMatrix),Ce.setValue(Z,"normalMatrix",Y.normalMatrix),Ce.setValue(Z,"modelMatrix",Y.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const Rn=at.uniformsGroups;for(let gi=0,ni=Rn.length;gi<ni;gi++){const Bi=Rn[gi];j.update(Bi,zn),j.bind(Bi,zn)}}return zn}function Jc(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function $c(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,q,st){Yt.get(R.texture).__webglTexture=q,Yt.get(R.depthTexture).__webglTexture=st;const at=Yt.get(R);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=st===void 0,at.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const st=Yt.get(R);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,st=0){W=R,F=q,P=st;let at=!0,Y=null,Tt=!1,wt=!1;if(R){const Vt=Yt.get(R);if(Vt.__useDefaultFramebuffer!==void 0)Kt.bindFramebuffer(Z.FRAMEBUFFER,null),at=!1;else if(Vt.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Vt.__hasExternalTextures)O.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const It=R.depthTexture;if(Vt.__boundDepthTexture!==It){if(It!==null&&Yt.has(It)&&(R.width!==It.image.width||R.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(wt=!0);const Jt=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?Y=Jt[q][st]:Y=Jt[q],Tt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?Y=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[st]:Y=Jt,V.copy(R.viewport),ct.copy(R.scissor),rt=R.scissorTest}else V.copy(z).multiplyScalar(X).floor(),ct.copy(nt).multiplyScalar(X).floor(),rt=yt;if(Kt.bindFramebuffer(Z.FRAMEBUFFER,Y)&&at&&Kt.drawBuffers(R,Y),Kt.viewport(V),Kt.scissor(ct),Kt.setScissorTest(rt),Tt){const Vt=Yt.get(R.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Vt.__webglTexture,st)}else if(wt){const Vt=Yt.get(R.texture),ee=q||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Vt.__webglTexture,st||0,ee)}L=-1},this.readRenderTargetPixels=function(R,q,st,at,Y,Tt,wt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){Kt.bindFramebuffer(Z.FRAMEBUFFER,Dt);try{const Vt=R.texture,ee=Vt.format,Jt=Vt.type;if(!me.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-at&&st>=0&&st<=R.height-Y&&Z.readPixels(q,st,at,Y,se.convert(ee),se.convert(Jt),Tt)}finally{const Vt=W!==null?Yt.get(W).__webglFramebuffer:null;Kt.bindFramebuffer(Z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,q,st,at,Y,Tt,wt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){const Vt=R.texture,ee=Vt.format,Jt=Vt.type;if(!me.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-at&&st>=0&&st<=R.height-Y){Kt.bindFramebuffer(Z.FRAMEBUFFER,Dt);const It=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,It),Z.bufferData(Z.PIXEL_PACK_BUFFER,Tt.byteLength,Z.STREAM_READ),Z.readPixels(q,st,at,Y,se.convert(ee),se.convert(Jt),0);const Se=W!==null?Yt.get(W).__webglFramebuffer:null;Kt.bindFramebuffer(Z.FRAMEBUFFER,Se);const De=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await cM(Z,De,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,It),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Tt),Z.deleteBuffer(It),Z.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,st=0){R.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const at=Math.pow(2,-st),Y=Math.floor(R.image.width*at),Tt=Math.floor(R.image.height*at),wt=q!==null?q.x:0,Dt=q!==null?q.y:0;O.setTexture2D(R,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,st,0,0,wt,Dt,Y,Tt),Kt.unbindTexture()},this.copyTextureToTexture=function(R,q,st=null,at=null,Y=0){R.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,R=arguments[1],q=arguments[2],Y=arguments[3]||0,st=null);let Tt,wt,Dt,Vt,ee,Jt,It,Se,De;const ze=R.isCompressedTexture?R.mipmaps[Y]:R.image;st!==null?(Tt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Vt=st.min.x,ee=st.min.y,Jt=st.isBox3?st.min.z:0):(Tt=ze.width,wt=ze.height,Dt=ze.depth||1,Vt=0,ee=0,Jt=0),at!==null?(It=at.x,Se=at.y,De=at.z):(It=0,Se=0,De=0);const An=se.convert(q.format),xe=se.convert(q.type);let kt;q.isData3DTexture?(O.setTexture3D(q,0),kt=Z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(O.setTexture2DArray(q,0),kt=Z.TEXTURE_2D_ARRAY):(O.setTexture2D(q,0),kt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,q.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,q.unpackAlignment);const ln=Z.getParameter(Z.UNPACK_ROW_LENGTH),ae=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),zn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),da=Z.getParameter(Z.UNPACK_SKIP_ROWS),xn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,ze.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ze.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Vt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ee),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Jt);const pa=R.isDataArrayTexture||R.isData3DTexture,Ce=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const ei=Yt.get(R),dn=Yt.get(q),Rn=Yt.get(ei.__renderTarget),gi=Yt.get(dn.__renderTarget);Kt.bindFramebuffer(Z.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Kt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let ni=0;ni<Dt;ni++)pa&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,Y,Jt+ni),R.isDepthTexture?(Ce&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Yt.get(q).__webglTexture,Y,De+ni),Z.blitFramebuffer(Vt,ee,Tt,wt,It,Se,Tt,wt,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Ce?Z.copyTexSubImage3D(kt,Y,It,Se,De+ni,Vt,ee,Tt,wt):Z.copyTexSubImage2D(kt,Y,It,Se,De+ni,Vt,ee,Tt,wt);Kt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Kt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?Z.texSubImage3D(kt,Y,It,Se,De,Tt,wt,Dt,An,xe,ze.data):q.isCompressedArrayTexture?Z.compressedTexSubImage3D(kt,Y,It,Se,De,Tt,wt,Dt,An,ze.data):Z.texSubImage3D(kt,Y,It,Se,De,Tt,wt,Dt,An,xe,ze):R.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Y,It,Se,Tt,wt,An,xe,ze.data):R.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Y,It,Se,ze.width,ze.height,An,ze.data):Z.texSubImage2D(Z.TEXTURE_2D,Y,It,Se,Tt,wt,An,xe,ze);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,ln),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ae),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,zn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,da),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,xn),Y===0&&q.generateMipmaps&&Z.generateMipmap(kt),Kt.unbindTexture()},this.copyTextureToTexture3D=function(R,q,st=null,at=null,Y=0){return R.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,at=arguments[1]||null,R=arguments[2],q=arguments[3],Y=arguments[4]||0),ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,st,at,Y)},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),Kt.unbindTexture()},this.resetState=function(){F=0,P=0,W=null,Kt.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ee._getUnpackColorSpace()}}class H_ extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class yA{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Od,this.updateRanges=[],this.version=0,this.uuid=qa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,a){t*=this.stride,a*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[a+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new H;class jc{constructor(t,i,a,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=a,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,a=this.data.count;i<a;i++)Ln.fromBufferAttribute(this,i),Ln.applyMatrix4(t),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)Ln.fromBufferAttribute(this,i),Ln.applyNormalMatrix(t),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)Ln.fromBufferAttribute(this,i),Ln.transformDirection(t),this.setXYZ(i,Ln.x,Ln.y,Ln.z);return this}getComponent(t,i){let a=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(a=Li(a,this.array)),a}setComponent(t,i,a){return this.normalized&&(a=He(a,this.array)),this.data.array[t*this.data.stride+this.offset+i]=a,this}setX(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Li(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Li(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Li(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Li(i,this.array)),i}setXY(t,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),a=He(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this}setXYZ(t,i,a,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),a=He(a,this.array),l=He(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=l,this}setXYZW(t,i,a,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),a=He(a,this.array),l=He(l,this.array),c=He(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new ti(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let a=0;a<this.count;a++){const l=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class G_ extends ws{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Er;const Io=new H,br=new H,Tr=new H,Ar=new zt,Fo=new zt,V_=new ke,wc=new H,Ho=new H,Dc=new H,q0=new zt,Gh=new zt,Y0=new zt;class SA extends un{constructor(t=new G_){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Nn;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new yA(i,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new jc(a,3,0,!1)),Er.setAttribute("uv",new jc(a,2,3,!1))}this.geometry=Er,this.material=t,this.center=new zt(.5,.5)}raycast(t,i){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),V_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Tr.z);const a=this.material.rotation;let l,c;a!==0&&(c=Math.cos(a),l=Math.sin(a));const f=this.center;Nc(wc.set(-.5,-.5,0),Tr,f,br,l,c),Nc(Ho.set(.5,-.5,0),Tr,f,br,l,c),Nc(Dc.set(.5,.5,0),Tr,f,br,l,c),q0.set(0,0),Gh.set(1,0),Y0.set(1,1);let d=t.ray.intersectTriangle(wc,Ho,Dc,!1,Io);if(d===null&&(Nc(Ho.set(-.5,.5,0),Tr,f,br,l,c),Gh.set(0,1),d=t.ray.intersectTriangle(wc,Dc,Ho,!1,Io),d===null))return;const p=t.ray.origin.distanceTo(Io);p<t.near||p>t.far||i.push({distance:p,point:Io.clone(),uv:di.getInterpolation(Io,wc,Ho,Dc,q0,Gh,Y0,new zt),face:null,object:this})}copy(t,i){return super.copy(t,i),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Nc(o,t,i,a,l,c){Ar.subVectors(o,i).addScalar(.5).multiply(a),l!==void 0?(Fo.x=c*Ar.x-l*Ar.y,Fo.y=l*Ar.x+c*Ar.y):Fo.copy(Ar),o.copy(t),o.x+=Fo.x,o.y+=Fo.y,o.applyMatrix4(V_)}class k_ extends ws{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wc=new H,qc=new H,Z0=new ke,Go=new qd,Uc=new Jo,Vh=new H,K0=new H;class MA extends un{constructor(t=new Nn,i=new k_){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,a=[0];for(let l=1,c=i.count;l<c;l++)Wc.fromBufferAttribute(i,l-1),qc.fromBufferAttribute(i,l),a[l]=a[l-1],a[l]+=Wc.distanceTo(qc);t.setAttribute("lineDistance",new Ze(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const a=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Uc.copy(a.boundingSphere),Uc.applyMatrix4(l),Uc.radius+=c,t.ray.intersectsSphere(Uc)===!1)return;Z0.copy(l).invert(),Go.copy(t.ray).applyMatrix4(Z0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,g=a.index,x=a.attributes.position;if(g!==null){const S=Math.max(0,f.start),E=Math.min(g.count,f.start+f.count);for(let b=S,M=E-1;b<M;b+=m){const _=g.getX(b),U=g.getX(b+1),N=Lc(this,t,Go,p,_,U);N&&i.push(N)}if(this.isLineLoop){const b=g.getX(E-1),M=g.getX(S),_=Lc(this,t,Go,p,b,M);_&&i.push(_)}}else{const S=Math.max(0,f.start),E=Math.min(x.count,f.start+f.count);for(let b=S,M=E-1;b<M;b+=m){const _=Lc(this,t,Go,p,b,b+1);_&&i.push(_)}if(this.isLineLoop){const b=Lc(this,t,Go,p,E-1,S);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Lc(o,t,i,a,l,c){const f=o.geometry.attributes.position;if(Wc.fromBufferAttribute(f,l),qc.fromBufferAttribute(f,c),i.distanceSqToSegment(Wc,qc,Vh,K0)>a)return;Vh.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Vh);if(!(p<t.near||p>t.far))return{distance:p,point:K0.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const Q0=new H,J0=new H;class EA extends MA{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,a=[];for(let l=0,c=i.count;l<c;l+=2)Q0.fromBufferAttribute(i,l),J0.fromBufferAttribute(i,l+1),a[l]=l===0?0:a[l-1],a[l+1]=a[l]+Q0.distanceTo(J0);t.setAttribute("lineDistance",new Ze(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class X_ extends ws{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $0=new ke,Bd=new qd,Oc=new Jo,zc=new H;class bA extends un{constructor(t=new Nn,i=new X_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const a=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,f=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Oc.copy(a.boundingSphere),Oc.applyMatrix4(l),Oc.radius+=c,t.ray.intersectsSphere(Oc)===!1)return;$0.copy(l).invert(),Bd.copy(t.ray).applyMatrix4($0);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=a.index,v=a.attributes.position;if(m!==null){const x=Math.max(0,f.start),S=Math.min(m.count,f.start+f.count);for(let E=x,b=S;E<b;E++){const M=m.getX(E);zc.fromBufferAttribute(v,M),t_(zc,M,p,l,t,i,this)}}else{const x=Math.max(0,f.start),S=Math.min(v.count,f.start+f.count);for(let E=x,b=S;E<b;E++)zc.fromBufferAttribute(v,E),t_(zc,E,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,a=Object.keys(i);if(a.length>0){const l=i[a[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,f=l.length;c<f;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function t_(o,t,i,a,l,c,f){const d=Bd.distanceSqToPoint(o);if(d<i){const p=new H;Bd.closestPointToPoint(o,p),p.applyMatrix4(a);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(d),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:f})}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,i){const a=this.getUtoTmapping(t);return this.getPoint(a,i)}getPoints(t=5){const i=[];for(let a=0;a<=t;a++)i.push(this.getPoint(a/t));return i}getSpacedPoints(t=5){const i=[];for(let a=0;a<=t;a++)i.push(this.getPointAt(a/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let a,l=this.getPoint(0),c=0;i.push(0);for(let f=1;f<=t;f++)a=this.getPoint(f/t),c+=a.distanceTo(l),i.push(c),l=a;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i){const a=this.getLengths();let l=0;const c=a.length;let f;i?f=i:f=t*a[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=a[l]-f,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,a[l]===f)return l/(c-1);const g=a[l],x=a[l+1]-g,S=(f-g)/x;return(l+S)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const f=this.getPoint(l),d=this.getPoint(c),p=i||(f.isVector2?new zt:new H);return p.copy(d).sub(f).normalize(),p}getTangentAt(t,i){const a=this.getUtoTmapping(t);return this.getTangent(a,i)}computeFrenetFrames(t,i){const a=new H,l=[],c=[],f=[],d=new H,p=new ke;for(let S=0;S<=t;S++){const E=S/t;l[S]=this.getTangentAt(E,new H)}c[0]=new H,f[0]=new H;let m=Number.MAX_VALUE;const g=Math.abs(l[0].x),v=Math.abs(l[0].y),x=Math.abs(l[0].z);g<=m&&(m=g,a.set(1,0,0)),v<=m&&(m=v,a.set(0,1,0)),x<=m&&a.set(0,0,1),d.crossVectors(l[0],a).normalize(),c[0].crossVectors(l[0],d),f[0].crossVectors(l[0],c[0]);for(let S=1;S<=t;S++){if(c[S]=c[S-1].clone(),f[S]=f[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(bn(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,E))}f[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(bn(c[0].dot(c[t]),-1,1));S/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(S=-S);for(let E=1;E<=t;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),f[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:f}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kd extends zi{constructor(t=0,i=0,a=1,l=1,c=0,f=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=a,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=f,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new zt){const a=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const f=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(f?c=0:c=l),this.aClockwise===!0&&!f&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=p-this.aX,S=m-this.aY;p=x*g-S*v+this.aX,m=x*v+S*g+this.aY}return a.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class TA extends Kd{constructor(t,i,a,l,c,f){super(t,i,a,a,l,c,f),this.isArcCurve=!0,this.type="ArcCurve"}}function Qd(){let o=0,t=0,i=0,a=0;function l(c,f,d,p){o=c,t=d,i=-3*c+3*f-2*d-p,a=2*c-2*f+d+p}return{initCatmullRom:function(c,f,d,p,m){l(f,d,m*(d-c),m*(p-f))},initNonuniformCatmullRom:function(c,f,d,p,m,g,v){let x=(f-c)/m-(d-c)/(m+g)+(d-f)/g,S=(d-f)/g-(p-f)/(g+v)+(p-d)/v;x*=g,S*=g,l(f,d,x,S)},calc:function(c){const f=c*c,d=f*c;return o+t*c+i*f+a*d}}}const Pc=new H,kh=new Qd,Xh=new Qd,jh=new Qd;class j_ extends zi{constructor(t=[],i=!1,a="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=a,this.tension=l}getPoint(t,i=new H){const a=i,l=this.points,c=l.length,f=(c-(this.closed?0:1))*t;let d=Math.floor(f),p=f-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,g;this.closed||d>0?m=l[(d-1)%c]:(Pc.subVectors(l[0],l[1]).add(l[0]),m=Pc);const v=l[d%c],x=l[(d+1)%c];if(this.closed||d+2<c?g=l[(d+2)%c]:(Pc.subVectors(l[c-1],l[c-2]).add(l[c-1]),g=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(v),S),b=Math.pow(v.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(g),S);b<1e-4&&(b=1),E<1e-4&&(E=b),M<1e-4&&(M=b),kh.initNonuniformCatmullRom(m.x,v.x,x.x,g.x,E,b,M),Xh.initNonuniformCatmullRom(m.y,v.y,x.y,g.y,E,b,M),jh.initNonuniformCatmullRom(m.z,v.z,x.z,g.z,E,b,M)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(m.x,v.x,x.x,g.x,this.tension),Xh.initCatmullRom(m.y,v.y,x.y,g.y,this.tension),jh.initCatmullRom(m.z,v.z,x.z,g.z,this.tension));return a.set(kh.calc(p),Xh.calc(p),jh.calc(p)),a}copy(t){super.copy(t),this.points=[];for(let i=0,a=t.points.length;i<a;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,a=this.points.length;i<a;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,a=t.points.length;i<a;i++){const l=t.points[i];this.points.push(new H().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function e_(o,t,i,a,l){const c=(a-t)*.5,f=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*a+c+f)*p+(-3*i+3*a-2*c-f)*d+c*o+i}function AA(o,t){const i=1-o;return i*i*t}function RA(o,t){return 2*(1-o)*o*t}function CA(o,t){return o*o*t}function jo(o,t,i,a){return AA(o,t)+RA(o,i)+CA(o,a)}function wA(o,t){const i=1-o;return i*i*i*t}function DA(o,t){const i=1-o;return 3*i*i*o*t}function NA(o,t){return 3*(1-o)*o*o*t}function UA(o,t){return o*o*o*t}function Wo(o,t,i,a,l){return wA(o,t)+DA(o,i)+NA(o,a)+UA(o,l)}class W_ extends zi{constructor(t=new zt,i=new zt,a=new zt,l=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=a,this.v3=l}getPoint(t,i=new zt){const a=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return a.set(Wo(t,l.x,c.x,f.x,d.x),Wo(t,l.y,c.y,f.y,d.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class LA extends zi{constructor(t=new H,i=new H,a=new H,l=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=a,this.v3=l}getPoint(t,i=new H){const a=i,l=this.v0,c=this.v1,f=this.v2,d=this.v3;return a.set(Wo(t,l.x,c.x,f.x,d.x),Wo(t,l.y,c.y,f.y,d.y),Wo(t,l.z,c.z,f.z,d.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class q_ extends zi{constructor(t=new zt,i=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new zt){const a=i;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new zt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class OA extends zi{constructor(t=new H,i=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new H){const a=i;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new H){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y_ extends zi{constructor(t=new zt,i=new zt,a=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=a}getPoint(t,i=new zt){const a=i,l=this.v0,c=this.v1,f=this.v2;return a.set(jo(t,l.x,c.x,f.x),jo(t,l.y,c.y,f.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z_ extends zi{constructor(t=new H,i=new H,a=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=a}getPoint(t,i=new H){const a=i,l=this.v0,c=this.v1,f=this.v2;return a.set(jo(t,l.x,c.x,f.x),jo(t,l.y,c.y,f.y),jo(t,l.z,c.z,f.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class K_ extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new zt){const a=i,l=this.points,c=(l.length-1)*t,f=Math.floor(c),d=c-f,p=l[f===0?f:f-1],m=l[f],g=l[f>l.length-2?l.length-1:f+1],v=l[f>l.length-3?l.length-1:f+2];return a.set(e_(d,p.x,m.x,g.x,v.x),e_(d,p.y,m.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let i=0,a=t.points.length;i<a;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,a=this.points.length;i<a;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,a=t.points.length;i<a;i++){const l=t.points[i];this.points.push(new zt().fromArray(l))}return this}}var Id=Object.freeze({__proto__:null,ArcCurve:TA,CatmullRomCurve3:j_,CubicBezierCurve:W_,CubicBezierCurve3:LA,EllipseCurve:Kd,LineCurve:q_,LineCurve3:OA,QuadraticBezierCurve:Y_,QuadraticBezierCurve3:Z_,SplineCurve:K_});class zA extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Id[a](i,t))}return this}getPoint(t,i){const a=t*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=a){const f=l[c]-a,d=this.curves[c],p=d.getLength(),m=p===0?0:1-f/p;return d.getPointAt(m,i)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let i=0;for(let a=0,l=this.curves.length;a<l;a++)i+=this.curves[a].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){const i=[];for(let a=0;a<=t;a++)i.push(this.getPoint(a/t));return this.autoClose&&i.push(i[0]),i}getPoints(t=12){const i=[];let a;for(let l=0,c=this.curves;l<c.length;l++){const f=c[l],d=f.isEllipseCurve?t*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?t*f.points.length:t,p=f.getPoints(d);for(let m=0;m<p.length;m++){const g=p[m];a&&a.equals(g)||(i.push(g),a=g)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(t){super.copy(t),this.curves=[];for(let i=0,a=t.curves.length;i<a;i++){const l=t.curves[i];this.curves.push(l.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,a=this.curves.length;i<a;i++){const l=this.curves[i];t.curves.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,a=t.curves.length;i<a;i++){const l=t.curves[i];this.curves.push(new Id[l.type]().fromJSON(l))}return this}}class PA extends zA{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,a=t.length;i<a;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){const a=new q_(this.currentPoint.clone(),new zt(t,i));return this.curves.push(a),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,a,l){const c=new Y_(this.currentPoint.clone(),new zt(t,i),new zt(a,l));return this.curves.push(c),this.currentPoint.set(a,l),this}bezierCurveTo(t,i,a,l,c,f){const d=new W_(this.currentPoint.clone(),new zt(t,i),new zt(a,l),new zt(c,f));return this.curves.push(d),this.currentPoint.set(c,f),this}splineThru(t){const i=[this.currentPoint.clone()].concat(t),a=new K_(i);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,a,l,c,f){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+d,i+p,a,l,c,f),this}absarc(t,i,a,l,c,f){return this.absellipse(t,i,a,a,l,c,f),this}ellipse(t,i,a,l,c,f,d,p){const m=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+m,i+g,a,l,c,f,d,p),this}absellipse(t,i,a,l,c,f,d,p){const m=new Kd(t,i,a,l,c,f,d,p);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const g=m.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Jd extends Nn{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],i=12,a=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:a,phiLength:l},i=Math.floor(i),l=bn(l,0,Math.PI*2);const c=[],f=[],d=[],p=[],m=[],g=1/i,v=new H,x=new zt,S=new H,E=new H,b=new H;let M=0,_=0;for(let U=0;U<=t.length-1;U++)switch(U){case 0:M=t[U+1].x-t[U].x,_=t[U+1].y-t[U].y,S.x=_*1,S.y=-M,S.z=_*0,b.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case t.length-1:p.push(b.x,b.y,b.z);break;default:M=t[U+1].x-t[U].x,_=t[U+1].y-t[U].y,S.x=_*1,S.y=-M,S.z=_*0,E.copy(S),S.x+=b.x,S.y+=b.y,S.z+=b.z,S.normalize(),p.push(S.x,S.y,S.z),b.copy(E)}for(let U=0;U<=i;U++){const N=a+U*g*l,w=Math.sin(N),J=Math.cos(N);for(let F=0;F<=t.length-1;F++){v.x=t[F].x*w,v.y=t[F].y,v.z=t[F].x*J,f.push(v.x,v.y,v.z),x.x=U/i,x.y=F/(t.length-1),d.push(x.x,x.y);const P=p[3*F+0]*w,W=p[3*F+1],L=p[3*F+0]*J;m.push(P,W,L)}}for(let U=0;U<i;U++)for(let N=0;N<t.length-1;N++){const w=N+U*t.length,J=w,F=w+t.length,P=w+t.length+1,W=w+1;c.push(J,F,W),c.push(P,W,F)}this.setIndex(c),this.setAttribute("position",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2)),this.setAttribute("normal",new Ze(m,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jd(t.points,t.segments,t.phiStart,t.phiLength)}}class $d extends Jd{constructor(t=1,i=1,a=4,l=8){const c=new PA;c.absarc(0,-i/2,t,Math.PI*1.5,0),c.absarc(0,i/2,t,0,Math.PI*.5),super(c.getPoints(a),l),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:a,radialSegments:l}}static fromJSON(t){return new $d(t.radius,t.length,t.capSegments,t.radialSegments)}}class tp extends Nn{constructor(t=.5,i=1,a=32,l=1,c=0,f=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:a,phiSegments:l,thetaStart:c,thetaLength:f},a=Math.max(3,a),l=Math.max(1,l);const d=[],p=[],m=[],g=[];let v=t;const x=(i-t)/l,S=new H,E=new zt;for(let b=0;b<=l;b++){for(let M=0;M<=a;M++){const _=c+M/a*f;S.x=v*Math.cos(_),S.y=v*Math.sin(_),p.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/i+1)/2,E.y=(S.y/i+1)/2,g.push(E.x,E.y)}v+=x}for(let b=0;b<l;b++){const M=b*(a+1);for(let _=0;_<a;_++){const U=_+M,N=U,w=U+a+1,J=U+a+2,F=U+1;d.push(N,w,F),d.push(w,J,F)}}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(m,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yo extends Nn{constructor(t=1,i=32,a=16,l=0,c=Math.PI*2,f=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:a,phiStart:l,phiLength:c,thetaStart:f,thetaLength:d},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));const p=Math.min(f+d,Math.PI);let m=0;const g=[],v=new H,x=new H,S=[],E=[],b=[],M=[];for(let _=0;_<=a;_++){const U=[],N=_/a;let w=0;_===0&&f===0?w=.5/i:_===a&&p===Math.PI&&(w=-.5/i);for(let J=0;J<=i;J++){const F=J/i;v.x=-t*Math.cos(l+F*c)*Math.sin(f+N*d),v.y=t*Math.cos(f+N*d),v.z=t*Math.sin(l+F*c)*Math.sin(f+N*d),E.push(v.x,v.y,v.z),x.copy(v).normalize(),b.push(x.x,x.y,x.z),M.push(F+w,1-N),U.push(m++)}g.push(U)}for(let _=0;_<a;_++)for(let U=0;U<i;U++){const N=g[_][U+1],w=g[_][U],J=g[_+1][U],F=g[_+1][U+1];(_!==0||f>0)&&S.push(N,w,F),(_!==a-1||p<Math.PI)&&S.push(w,J,F)}this.setIndex(S),this.setAttribute("position",new Ze(E,3)),this.setAttribute("normal",new Ze(b,3)),this.setAttribute("uv",new Ze(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ep extends Nn{constructor(t=new Z_(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),i=64,a=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:a,radialSegments:l,closed:c};const f=t.computeFrenetFrames(i,c);this.tangents=f.tangents,this.normals=f.normals,this.binormals=f.binormals;const d=new H,p=new H,m=new zt;let g=new H;const v=[],x=[],S=[],E=[];b(),this.setIndex(E),this.setAttribute("position",new Ze(v,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(S,2));function b(){for(let N=0;N<i;N++)M(N);M(c===!1?i:0),U(),_()}function M(N){g=t.getPointAt(N/i,g);const w=f.normals[N],J=f.binormals[N];for(let F=0;F<=l;F++){const P=F/l*Math.PI*2,W=Math.sin(P),L=-Math.cos(P);p.x=L*w.x+W*J.x,p.y=L*w.y+W*J.y,p.z=L*w.z+W*J.z,p.normalize(),x.push(p.x,p.y,p.z),d.x=g.x+a*p.x,d.y=g.y+a*p.y,d.z=g.z+a*p.z,v.push(d.x,d.y,d.z)}}function _(){for(let N=1;N<=i;N++)for(let w=1;w<=l;w++){const J=(l+1)*(N-1)+(w-1),F=(l+1)*N+(w-1),P=(l+1)*N+w,W=(l+1)*(N-1)+w;E.push(J,F,W),E.push(F,P,W)}}function U(){for(let N=0;N<=i;N++)for(let w=0;w<=l;w++)m.x=N/i,m.y=w/l,S.push(m.x,m.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ep(new Id[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class np extends un{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Wh=new ke,n_=new H,i_=new H;class Q_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yd,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,a=this.matrix;n_.setFromMatrixPosition(t.matrixWorld),i.position.copy(n_),i_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(i_),i.updateMatrixWorld(),Wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh),a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const a_=new ke,Vo=new H,qh=new H;class BA extends Q_{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,i=0){const a=this.camera,l=this.matrix,c=t.distance||a.far;c!==a.far&&(a.far=c,a.updateProjectionMatrix()),Vo.setFromMatrixPosition(t.matrixWorld),a.position.copy(Vo),qh.copy(a.position),qh.add(this._cubeDirections[i]),a.up.copy(this._cubeUps[i]),a.lookAt(qh),a.updateMatrixWorld(),l.makeTranslation(-Vo.x,-Vo.y,-Vo.z),a_.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(a_)}}class IA extends np{constructor(t,i,a=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=l,this.shadow=new BA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class FA extends Q_{constructor(){super(new L_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class HA extends np{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new FA}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class J_ extends np{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class $_ extends EA{constructor(t=10,i=10,a=4473924,l=8947848){a=new pe(a),l=new pe(l);const c=i/2,f=t/i,d=t/2,p=[],m=[];for(let x=0,S=0,E=-d;x<=i;x++,E+=f){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const b=x===c?a:l;b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3}const g=new Nn;g.setAttribute("position",new Ze(p,3)),g.setAttribute("color",new Ze(m,3));const v=new k_({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);function GA({points:o,obstacles:t,pedestrians:i}){const a=be.useRef(null),l=be.useRef(null),c=be.useRef(null),f=be.useRef(null),d=be.useRef(null);return be.useEffect(()=>{if(!a.current)return;const p=new H_;p.background=new pe(657935),l.current=p;const m=new Vn(60,a.current.clientWidth/a.current.clientHeight,.1,1e3);m.position.set(0,-30,20),m.lookAt(0,10,0),f.current=m;const g=new F_({antialias:!0});g.setSize(a.current.clientWidth,a.current.clientHeight),a.current.appendChild(g.domElement),c.current=g;const v=new $_(100,50,54527,3355460);v.rotation.x=Math.PI/2,p.add(v);const x=new J_(16777215,.5);p.add(x);const S=new HA(16777215,.8);S.position.set(10,10,10),p.add(S);const E=()=>{d.current=requestAnimationFrame(E);const M=Date.now()*1e-4;m.position.x=Math.sin(M)*30,m.position.y=-Math.cos(M)*30,m.lookAt(0,10,0),g.render(p,m)};E();const b=()=>{if(!a.current)return;const M=a.current.clientWidth,_=a.current.clientHeight;m.aspect=M/_,m.updateProjectionMatrix(),g.setSize(M,_)};return window.addEventListener("resize",b),()=>{window.removeEventListener("resize",b),d.current&&cancelAnimationFrame(d.current),c.current&&a.current&&a.current.removeChild(c.current.domElement),g.dispose()}},[]),be.useEffect(()=>{if(!l.current||!o)return;const p=l.current.getObjectByName("pointCloud");p&&(l.current.remove(p),p.geometry.dispose(),p.material.dispose());const m=new Nn,g=new Float32Array(o.length*3),v=new Float32Array(o.length*3);o.forEach((U,N)=>{g[N*3]=U.x,g[N*3+1]=U.y,g[N*3+2]=U.z;const w=(U.z+1)/3;v[N*3]=0+w*.5,v[N*3+1]=.8-w*.3,v[N*3+2]=1-w*.5}),m.setAttribute("position",new ti(g,3)),m.setAttribute("color",new ti(v,3));const x=new X_({size:.15,vertexColors:!0,transparent:!0,opacity:.8}),S=new bA(m,x);S.name="pointCloud",l.current.add(S);const E=l.current.getObjectByName("obstacles");E&&(l.current.remove(E),E.children.forEach(U=>{U.geometry.dispose(),U.material.dispose()}));const b=new ca;b.name="obstacles",t==null||t.forEach(U=>{const N=new Za(2,2,2),w=new Ei({color:U.type==="vehicle"?16729156:4521796,wireframe:!0,transparent:!0,opacity:.6}),J=new gn(N,w);J.position.set(U.position.x,U.position.y,U.position.z+1),b.add(J)}),l.current.add(b);const M=l.current.getObjectByName("pedestrians");M&&(l.current.remove(M),M.children.forEach(U=>{U.geometry.dispose(),U.material.dispose()}));const _=new ca;_.name="pedestrians",i==null||i.forEach(U=>{const N=new Yo(.5,16,16),w=new Ei({color:U.intent==="crossing"?16755200:43775,transparent:!0,opacity:.7}),J=new gn(N,w);J.position.set(U.position.x,U.position.y,U.position.z+.85),_.add(J)}),l.current.add(_)},[o,t,i]),C.jsx("div",{className:"point-cloud-viewer",ref:a,children:C.jsxs("div",{className:"viewer-legend",children:[C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#ff4444"}}),C.jsx("span",{children:"Vehicles"})]}),C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#ffaa00"}}),C.jsx("span",{children:"Crossing"})]}),C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#00aaff"}}),C.jsx("span",{children:"Walking"})]})]})})}function VA(){const[o,t]=be.useState(!1),[i,a]=be.useState(null),[l,c]=be.useState(null),[f,d]=be.useState(10),p=be.useRef(null),m=be.useRef(null),g=be.useRef(null);be.useEffect(()=>(p.current=new o_,m.current=new Yh,v(),()=>{g.current&&clearInterval(g.current)}),[]);const v=()=>{const b=p.current.generateSnapshot();a(b);const M=m.current.fuse(b);c(M)},x=()=>{o?(clearInterval(g.current),g.current=null):g.current=setInterval(v,1e3/f),t(!o)},S=b=>{const M=parseInt(b.target.value);d(M),o&&(clearInterval(g.current),g.current=setInterval(v,1e3/M))},E=()=>{p.current.reset(),m.current=new Yh,v()};return!i||!l?C.jsx("div",{className:"dashboard-loading",children:"Initializing sensors..."}):C.jsxs("div",{className:"sensor-dashboard container",children:[C.jsxs("div",{className:"dashboard-header",children:[C.jsx("h1",{children:"Multi-Modal Sensor Fusion"}),C.jsx("p",{children:"Real-time Kalman filtering across LiDAR, Camera, IMU, and Audio"})]}),C.jsxs("div",{className:"dashboard-controls card",children:[C.jsxs("div",{className:"control-group",children:[C.jsxs("button",{className:"btn btn-primary",onClick:x,children:[o?"⏸ Pause":"▶ Start"," Live Feed"]}),C.jsx("button",{className:"btn btn-secondary",onClick:E,children:"🔄 Reset Scenario"})]}),C.jsx("div",{className:"control-group",children:C.jsxs("label",{children:["Update Rate: ",f," Hz",C.jsx("input",{type:"range",min:"1",max:"30",value:f,onChange:S,className:"rate-slider"})]})})]}),C.jsxs("div",{className:"dashboard-content grid grid-2",children:[C.jsxs("div",{className:"sensor-panel card",children:[C.jsx("h2",{children:"LiDAR Point Cloud"}),C.jsx(GA,{points:i.lidar,obstacles:i.groundTruth.obstacles,pedestrians:i.groundTruth.pedestrians}),C.jsxs("div",{className:"sensor-stats",children:[C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Points:"}),C.jsx("span",{className:"stat-value",children:i.lidar.length})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Clusters:"}),C.jsx("span",{className:"stat-value",children:l.lidar.clusters.length})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Nearest Obstacle:"}),C.jsxs("span",{className:"stat-value",children:[l.lidar.nearestObstacle.distance.toFixed(2),"m"]})]})]})]}),C.jsxs("div",{className:"sensor-panel card",children:[C.jsx("h2",{children:"Camera Vision"}),C.jsx("div",{className:"camera-histogram",children:i.camera.slice(0,100).map((b,M)=>C.jsx("div",{className:"histogram-bar",style:{height:`${b*100}%`,background:`hsl(${200+M*1.6}, 70%, 50%)`}},M))}),C.jsxs("div",{className:"sensor-stats",children:[C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Brightness:"}),C.jsx("span",{className:"stat-value",children:l.camera.brightness.toFixed(2)})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Edge Density:"}),C.jsx("span",{className:"stat-value",children:l.camera.edges.density.toFixed(3)})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Optical Flow:"}),C.jsx("span",{className:"stat-value",children:l.camera.opticalFlow.magnitude.toFixed(2)})]})]})]}),C.jsxs("div",{className:"sensor-panel card",children:[C.jsx("h2",{children:"IMU (Inertial Measurement)"}),C.jsxs("div",{className:"imu-visualizer",children:[C.jsxs("div",{className:"imu-vector",children:[C.jsx("div",{className:"vector-label",children:"Acceleration"}),C.jsxs("div",{className:"vector-display",children:[C.jsxs("div",{className:"vector-axis",children:[C.jsx("span",{children:"X:"}),C.jsx("div",{className:"vector-bar",children:C.jsx("div",{className:"vector-fill",style:{width:`${Math.abs(l.imu.acceleration.x)*100}%`,background:l.imu.acceleration.x>0?"#00d4ff":"#ef4444"}})}),C.jsx("span",{children:l.imu.acceleration.x.toFixed(2)})]}),C.jsxs("div",{className:"vector-axis",children:[C.jsx("span",{children:"Y:"}),C.jsx("div",{className:"vector-bar",children:C.jsx("div",{className:"vector-fill",style:{width:`${Math.abs(l.imu.acceleration.y)*100}%`,background:l.imu.acceleration.y>0?"#00d4ff":"#ef4444"}})}),C.jsx("span",{children:l.imu.acceleration.y.toFixed(2)})]}),C.jsxs("div",{className:"vector-axis",children:[C.jsx("span",{children:"Z:"}),C.jsx("div",{className:"vector-bar",children:C.jsx("div",{className:"vector-fill",style:{width:`${Math.abs((l.imu.acceleration.z+9.81)/2)}%`,background:"#00d4ff"}})}),C.jsx("span",{children:l.imu.acceleration.z.toFixed(2)})]})]})]}),C.jsxs("div",{className:"imu-magnitude",children:[C.jsx("span",{className:"metric-label",children:"Magnitude"}),C.jsxs("span",{className:"metric-value",style:{fontSize:"2rem"},children:[l.imu.acceleration.magnitude.toFixed(2)," m/s²"]})]})]})]}),C.jsxs("div",{className:"sensor-panel card",children:[C.jsx("h2",{children:"Audio Spectrum"}),C.jsx("div",{className:"audio-spectrum",children:i.audio.map((b,M)=>C.jsx("div",{className:"spectrum-bar",style:{height:`${b*100}%`,background:`hsl(${280-M*2}, 70%, 50%)`}},M))}),C.jsxs("div",{className:"sensor-stats",children:[C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Energy:"}),C.jsx("span",{className:"stat-value",children:l.audio.energy.toFixed(3)})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Classification:"}),C.jsx("span",{className:"stat-value badge badge-primary",children:l.audio.classification})]})]})]})]}),C.jsxs("div",{className:"fused-state card",children:[C.jsx("h2",{children:"Kalman Filter Output"}),C.jsxs("div",{className:"fused-metrics grid grid-3",children:[C.jsxs("div",{className:"metric",children:[C.jsx("div",{className:"metric-label",children:"Position (m)"}),C.jsxs("div",{className:"metric-value",style:{fontSize:"1.8rem"},children:["[",l.state.position[0].toFixed(2),", ",l.state.position[1].toFixed(2),"]"]})]}),C.jsxs("div",{className:"metric",children:[C.jsx("div",{className:"metric-label",children:"Velocity (m/s)"}),C.jsxs("div",{className:"metric-value",style:{fontSize:"1.8rem"},children:["[",l.state.velocity[0].toFixed(2),", ",l.state.velocity[1].toFixed(2),"]"]})]}),C.jsxs("div",{className:"metric",children:[C.jsx("div",{className:"metric-label",children:"Uncertainty"}),C.jsx("div",{className:"metric-value",style:{fontSize:"1.8rem"},children:l.state.uncertainty.toFixed(3)})]})]})]})]})}class s_{constructor(t={}){this.inputDim=t.inputDim||512,this.hiddenDim=t.hiddenDim||256,this.numHeads=t.numHeads||8,this.numLayers=t.numLayers||4,this.trajectoryHorizon=t.trajectoryHorizon||30,this.reasoningVocabSize=t.reasoningVocabSize||1e3,this.initializeWeights()}initializeWeights(){this.encoderWeights=this.randomMatrix(this.inputDim,this.hiddenDim),this.attentionWeights={query:this.randomMatrix(this.hiddenDim,this.hiddenDim),key:this.randomMatrix(this.hiddenDim,this.hiddenDim),value:this.randomMatrix(this.hiddenDim,this.hiddenDim)},this.trajectoryDecoder=this.randomMatrix(this.hiddenDim,this.trajectoryHorizon*2),this.reasoningDecoder=this.randomMatrix(this.hiddenDim,this.reasoningVocabSize),this.layerNormGamma=new Array(this.hiddenDim).fill(1),this.layerNormBeta=new Array(this.hiddenDim).fill(0)}randomMatrix(t,i,a=.1){const l=[];for(let c=0;c<t;c++){l[c]=[];for(let f=0;f<i;f++)l[c][f]=(Math.random()-.5)*a}return l}selfAttention(t){const i=t.length,a=this.hiddenDim/this.numHeads,l=this.matMul(t,this.attentionWeights.query),c=this.matMul(t,this.attentionWeights.key),f=this.matMul(t,this.attentionWeights.value),d=Math.sqrt(a),p=[];for(let v=0;v<i;v++){p[v]=[];for(let x=0;x<i;x++){let S=0;for(let E=0;E<this.hiddenDim;E++)S+=l[v][E]*c[x][E];p[v][x]=S/d}}const m=p.map(v=>{const x=Math.max(...v),S=v.map(b=>Math.exp(b-x)),E=S.reduce((b,M)=>b+M,0);return S.map(b=>b/E)}),g=[];for(let v=0;v<i;v++){g[v]=new Array(this.hiddenDim).fill(0);for(let x=0;x<i;x++)for(let S=0;S<this.hiddenDim;S++)g[v][S]+=m[v][x]*f[x][S]}return g}layerNorm(t){return t.map(i=>{const a=i.reduce((f,d)=>f+d,0)/i.length,l=i.reduce((f,d)=>f+Math.pow(d-a,2),0)/i.length,c=Math.sqrt(l+1e-5);return i.map((f,d)=>this.layerNormGamma[d]*(f-a)/c+this.layerNormBeta[d])})}feedForward(t){return t.map(i=>i.map(a=>Math.max(0,a*1.5)))}matMul(t,i){const a=[],l=Array.isArray(t[0]),c=Array.isArray(i[0]);l||(t=[t]),c||(i=[i]);for(let f=0;f<t.length;f++){a[f]=[];for(let d=0;d<i[0].length;d++){let p=0;for(let m=0;m<i.length;m++)p+=t[f][m]*(c?i[m][d]:i[m]);a[f][d]=p}}return a}encode(t){let a=[this.flattenSensorData(t).map((l,c)=>{let f=0;for(let d=0;d<this.hiddenDim;d++)f+=l*this.encoderWeights[c%this.encoderWeights.length][d];return f})];for(let l=0;l<this.numLayers;l++){const c=this.selfAttention(a);a=a.map((d,p)=>d.map((m,g)=>m+c[p][g])),a=this.layerNorm(a);const f=this.feedForward(a);a=a.map((d,p)=>d.map((m,g)=>m+f[p][g])),a=this.layerNorm(a)}return a[0]}flattenSensorData(t){const i=[];for(i.push(...t.lidar.slice(0,128)),i.push(...t.camera.slice(0,128)),i.push(...t.imu),i.push(...t.audio);i.length<this.inputDim;)i.push(0);return i.slice(0,this.inputDim)}predictTrajectory(t){const i=new Array(this.trajectoryHorizon*2).fill(0);for(let l=0;l<this.trajectoryHorizon*2;l++)for(let c=0;c<this.hiddenDim;c++)i[l]+=t[c]*this.trajectoryDecoder[c][l];const a=[];for(let l=0;l<this.trajectoryHorizon;l++)a.push({x:i[l*2],y:i[l*2+1],time:l*.1});return a}generateReasoning(t,i){const a=new Array(this.reasoningVocabSize).fill(0);for(let p=0;p<this.reasoningVocabSize;p++)for(let m=0;m<this.hiddenDim;m++)a[p]+=t[m]*this.reasoningDecoder[m][p];const l=Math.max(...a),c=a.map(p=>Math.exp(p-l)),f=c.reduce((p,m)=>p+m,0),d=c.map(p=>p/f);return this.decodeReasoning(d,i)}decodeReasoning(t,i){const a=[],l=i.lidar.reduce((m,g)=>m+g,0)/i.lidar.length,c=Math.sqrt(i.imu[0]**2+i.imu[1]**2+i.imu[2]**2),f=i.audio.reduce((m,g)=>m+g,0);l>.7&&a.push({text:"High LiDAR return density indicates dense obstacle field",confidence:l,category:"perception"}),c>.5&&a.push({text:"Elevated IMU readings suggest rapid vehicle dynamics",confidence:Math.min(c,1),category:"dynamics"}),f>.3&&a.push({text:"Audio signature indicates pedestrian presence or vehicle approach",confidence:Math.min(f,1),category:"environmental"});const p=t.slice().sort((m,g)=>g-m).slice(0,3).reduce((m,g)=>m+g,0)/3;return p>.15?a.push({text:"Prediction confidence high - behavior pattern matches training data",confidence:p*5,category:"model"}):a.push({text:"Edge case detected - extrapolating from expert demonstrations",confidence:1-p*5,category:"model"}),a}forward(t){const i=this.encode(t),a=this.predictTrajectory(i),l=this.generateReasoning(i,t);return{trajectory:a,reasoning:l,confidence:this.computeConfidence(i),encodedState:i}}computeConfidence(t){const i=Math.sqrt(t.reduce((l,c)=>l+c*c,0));return Math.min(i/10,1)}}function kA({trajectory:o,groundTruth:t,obstacles:i,pedestrians:a}){const l=be.useRef(null),c=be.useRef(null),f=be.useRef(null),d=be.useRef(null),p=be.useRef(null);return be.useEffect(()=>{if(!l.current)return;const m=new H_;m.background=new pe(657935),c.current=m;const g=new Vn(50,l.current.clientWidth/l.current.clientHeight,.1,1e3);g.position.set(0,-25,15),g.lookAt(0,10,0),d.current=g;const v=new F_({antialias:!0});v.setSize(l.current.clientWidth,l.current.clientHeight),l.current.appendChild(v.domElement),f.current=v;const x=new $_(80,40,54527,2236979);x.rotation.x=Math.PI/2,m.add(x);const S=new J_(16777215,.6);m.add(S);const E=new IA(54527,.8);E.position.set(0,0,20),m.add(E);const b=()=>{p.current=requestAnimationFrame(b);const _=Date.now()*5e-5;g.position.x=Math.sin(_)*5,g.lookAt(0,15,0),v.render(m,g)};b();const M=()=>{if(!l.current)return;const _=l.current.clientWidth,U=l.current.clientHeight;g.aspect=_/U,g.updateProjectionMatrix(),v.setSize(_,U)};return window.addEventListener("resize",M),()=>{window.removeEventListener("resize",M),p.current&&cancelAnimationFrame(p.current),f.current&&l.current&&l.current.removeChild(f.current.domElement),v.dispose()}},[]),be.useEffect(()=>{var _t,B;if(!c.current||!o)return;const m=c.current.getObjectByName("trajectory");m&&(c.current.remove(m),m.children.forEach(k=>{var X,mt;(X=k.geometry)==null||X.dispose(),(mt=k.material)==null||mt.dispose()}));const g=new ca;g.name="trajectory";const v=o.map(k=>new H(k.x,k.y,.5)),x=new j_(v),S=new ep(x,50,.15,8,!1),E=new Ei({color:54527,transparent:!0,opacity:.8}),b=new gn(S,E);g.add(b),o.forEach((k,X)=>{const mt=new Yo(.2,16,16),Mt=new Ei({color:new pe().setHSL(.6-X/o.length*.3,.8,.6),transparent:!0,opacity:.9}),z=new gn(mt,Mt);if(z.position.set(k.x,k.y,.5),g.add(z),X%10===0){const nt=new G_({color:54527,transparent:!0,opacity:.8}),yt=new SA(nt);yt.position.set(k.x,k.y,1.5),yt.scale.set(.5,.5,.5),g.add(yt)}});const M=o[o.length-1],_=new Yo(.5,32,32),U=new Ei({color:8141549,transparent:!0,opacity:.9}),N=new gn(_,U);N.position.set(M.x,M.y,.5),g.add(N);const w=new tp(.6,.8,32),J=new Ei({color:8141549,side:Ui,transparent:!0,opacity:.5}),F=new gn(w,J);F.position.set(M.x,M.y,.1),g.add(F),c.current.add(g);const P=c.current.getObjectByName("vehicle");P&&(c.current.remove(P),(_t=P.geometry)==null||_t.dispose(),(B=P.material)==null||B.dispose());const W=new Za(1.8,4,1.5),L=new Ei({color:1096065,transparent:!0,opacity:.8}),D=new gn(W,L);D.name="vehicle",D.position.set(0,0,.75),c.current.add(D);const V=c.current.getObjectByName("obstacles");V&&(c.current.remove(V),V.children.forEach(k=>{var X,mt;(X=k.geometry)==null||X.dispose(),(mt=k.material)==null||mt.dispose()}));const ct=new ca;ct.name="obstacles",i==null||i.forEach(k=>{const X=new Za(2,2,1.5),mt=new Ei({color:k.type==="vehicle"?16729156:6710886,transparent:!0,opacity:.6,wireframe:!0}),Mt=new gn(X,mt);Mt.position.set(k.position.x,k.position.y,.75),ct.add(Mt)}),c.current.add(ct);const rt=c.current.getObjectByName("pedestrians");rt&&(c.current.remove(rt),rt.children.forEach(k=>{var X,mt;(X=k.geometry)==null||X.dispose(),(mt=k.material)==null||mt.dispose()}));const pt=new ca;pt.name="pedestrians",a==null||a.forEach(k=>{const X=new $d(.3,1.2,8,16),mt=new Ei({color:k.intent==="crossing"?16096779:3900150,transparent:!0,opacity:.7}),Mt=new gn(X,mt);Mt.position.set(k.position.x,k.position.y,.9),pt.add(Mt)}),c.current.add(pt)},[o,i,a]),C.jsx("div",{className:"trajectory-visualizer",ref:l,children:C.jsxs("div",{className:"trajectory-legend",children:[C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#10b981"}}),C.jsx("span",{children:"Ego Vehicle"})]}),C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#00d4ff"}}),C.jsx("span",{children:"Predicted Path"})]}),C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#7c3aed"}}),C.jsx("span",{children:"Goal Position"})]}),C.jsxs("div",{className:"legend-item",children:[C.jsx("span",{className:"legend-color",style:{background:"#f59e0b"}}),C.jsx("span",{children:"Crossing Risk"})]})]})})}function XA({reasoning:o,sensorData:t,confidence:i}){const a=f=>{switch(f){case"perception":return"👁️";case"dynamics":return"⚡";case"environmental":return"🌍";case"model":return"🧠";default:return"📊"}},l=f=>{switch(f){case"perception":return"#00d4ff";case"dynamics":return"#f59e0b";case"environmental":return"#10b981";case"model":return"#7c3aed";default:return"#6b7280"}},c=f=>f>.7?"confidence-high":f>.4?"confidence-medium":"confidence-low";return C.jsxs("div",{className:"expert-reasoning card",children:[C.jsxs("div",{className:"reasoning-header",children:[C.jsx("h2",{children:"Expert Decision Rationale"}),C.jsx("p",{children:"Natural language explanations generated by the reasoning decoder head"})]}),C.jsxs("div",{className:"reasoning-content",children:[C.jsx("div",{className:"reasoning-list",children:o.map((f,d)=>C.jsxs("div",{className:"reasoning-item",style:{borderLeftColor:l(f.category)},children:[C.jsxs("div",{className:"reasoning-item-header",children:[C.jsx("span",{className:"reasoning-icon",children:a(f.category)}),C.jsx("span",{className:"reasoning-category",style:{color:l(f.category)},children:f.category.toUpperCase()}),C.jsxs("div",{className:`confidence-badge ${c(f.confidence)}`,children:[(f.confidence*100).toFixed(0),"%"]})]}),C.jsx("div",{className:"reasoning-text",children:f.text}),C.jsx("div",{className:"confidence-bar",children:C.jsx("div",{className:"confidence-fill",style:{width:`${f.confidence*100}%`,background:l(f.category)}})})]},d))}),C.jsxs("div",{className:"reasoning-explanation",children:[C.jsx("h3",{children:"How Expert Reasoning Works"}),C.jsxs("div",{className:"explanation-content",children:[C.jsxs("div",{className:"explanation-step",children:[C.jsx("div",{className:"step-number",children:"1"}),C.jsxs("div",{className:"step-text",children:[C.jsx("h4",{children:"Sensor Pattern Recognition"}),C.jsx("p",{children:"The model analyzes multi-modal sensor inputs to detect patterns: high LiDAR density suggests obstacles, IMU spikes indicate rapid maneuvers, audio signatures reveal environmental context."})]})]}),C.jsxs("div",{className:"explanation-step",children:[C.jsx("div",{className:"step-number",children:"2"}),C.jsxs("div",{className:"step-text",children:[C.jsx("h4",{children:"Expert Narration Alignment"}),C.jsx("p",{children:'During training, safety drivers provided voice narrations like "pedestrian body language suggests jaywalking intent." The model learns to associate sensor patterns with these human explanations.'})]})]}),C.jsxs("div",{className:"explanation-step",children:[C.jsx("div",{className:"step-number",children:"3"}),C.jsxs("div",{className:"step-text",children:[C.jsx("h4",{children:"Contrastive Learning"}),C.jsx("p",{children:"Predictions with reasoning tokens that match expert explanations are boosted via contrastive learning. This creates a feedback loop where interpretability improves prediction accuracy."})]})]}),C.jsxs("div",{className:"explanation-step",children:[C.jsx("div",{className:"step-number",children:"4"}),C.jsxs("div",{className:"step-text",children:[C.jsx("h4",{children:"Confidence Scoring"}),C.jsx("p",{children:"Each reasoning token has a confidence score based on how well the current sensor pattern matches the training distribution. Low confidence indicates edge cases requiring human review."})]})]})]})]})]}),C.jsxs("div",{className:"reasoning-footer",children:[C.jsxs("div",{className:"footer-metric",children:[C.jsx("span",{className:"metric-label",children:"Overall Confidence:"}),C.jsxs("span",{className:"metric-value",children:[(i*100).toFixed(1),"%"]})]}),C.jsxs("div",{className:"footer-metric",children:[C.jsx("span",{className:"metric-label",children:"Reasoning Tokens:"}),C.jsx("span",{className:"metric-value",children:o.length})]}),C.jsxs("div",{className:"footer-metric",children:[C.jsx("span",{className:"metric-label",children:"Training Corpus:"}),C.jsx("span",{className:"metric-value",children:"Expert Interventions"})]})]})]})}function jA(){const[o,t]=be.useState(!1),[i,a]=be.useState(null),[l,c]=be.useState(null),[f,d]=be.useState({hiddenDim:256,numHeads:8,numLayers:4}),p=be.useRef(null),m=be.useRef(null),g=be.useRef(null),v=be.useRef(null);be.useEffect(()=>(p.current=new o_,m.current=new Yh,g.current=new s_(f),x(),()=>{v.current&&clearInterval(v.current)}),[]);const x=()=>{const b=p.current.generateSnapshot();m.current.fuse(b);const M={lidar:b.camera,camera:b.camera,imu:[b.imu.accel_x,b.imu.accel_y,b.imu.accel_z,b.imu.gyro_x,b.imu.gyro_y,b.imu.gyro_z],audio:b.audio},_=g.current.forward(M);_.groundTruth=b.groundTruth,a(b),c(_)},S=()=>{o?(clearInterval(v.current),v.current=null):v.current=setInterval(x,500),t(!o)},E=(b,M)=>{const _={...f,[b]:parseInt(M)};d(_),g.current=new s_(_),x()};return!i||!l?C.jsx("div",{className:"predictor-loading",children:"Initializing model..."}):C.jsxs("div",{className:"behavior-predictor container",children:[C.jsxs("div",{className:"predictor-header",children:[C.jsx("h1",{children:"Expert-Grounded Behavior Prediction"}),C.jsx("p",{children:"U-Net Transformer with dual-head architecture: trajectory + reasoning"})]}),C.jsxs("div",{className:"predictor-controls card",children:[C.jsxs("div",{className:"control-section",children:[C.jsx("h3",{children:"Prediction Controls"}),C.jsxs("div",{className:"control-buttons",children:[C.jsx("button",{className:"btn btn-primary",onClick:x,children:"🎯 Run Prediction"}),C.jsxs("button",{className:`btn ${o?"btn-warning":"btn-primary"}`,onClick:S,children:[o?"⏸ Stop":"▶ Continuous"," Mode"]})]})]}),C.jsxs("div",{className:"control-section",children:[C.jsx("h3",{children:"Model Configuration"}),C.jsxs("div",{className:"model-params",children:[C.jsx("div",{className:"param-control",children:C.jsxs("label",{children:["Hidden Dimension: ",f.hiddenDim,C.jsx("input",{type:"range",min:"64",max:"512",step:"64",value:f.hiddenDim,onChange:b=>E("hiddenDim",b.target.value),className:"param-slider"})]})}),C.jsx("div",{className:"param-control",children:C.jsxs("label",{children:["Attention Heads: ",f.numHeads,C.jsx("input",{type:"range",min:"2",max:"16",step:"2",value:f.numHeads,onChange:b=>E("numHeads",b.target.value),className:"param-slider"})]})}),C.jsx("div",{className:"param-control",children:C.jsxs("label",{children:["Transformer Layers: ",f.numLayers,C.jsx("input",{type:"range",min:"1",max:"8",value:f.numLayers,onChange:b=>E("numLayers",b.target.value),className:"param-slider"})]})})]})]})]}),C.jsxs("div",{className:"prediction-results",children:[C.jsxs("div",{className:"metrics-panel card",children:[C.jsx("h2",{children:"Prediction Confidence"}),C.jsxs("div",{className:"confidence-display",children:[C.jsx("div",{className:"confidence-gauge",children:C.jsxs("svg",{width:"200",height:"200",viewBox:"0 0 200 200",children:[C.jsx("circle",{cx:"100",cy:"100",r:"80",fill:"none",stroke:"rgba(0, 212, 255, 0.2)",strokeWidth:"20"}),C.jsx("circle",{cx:"100",cy:"100",r:"80",fill:"none",stroke:"url(#confidenceGradient)",strokeWidth:"20",strokeDasharray:`${l.confidence*502.4} 502.4`,strokeLinecap:"round",transform:"rotate(-90 100 100)"}),C.jsxs("text",{x:"100",y:"110",textAnchor:"middle",fontSize:"36",fill:"#00d4ff",fontWeight:"700",children:[(l.confidence*100).toFixed(0),"%"]}),C.jsx("defs",{children:C.jsxs("linearGradient",{id:"confidenceGradient",children:[C.jsx("stop",{offset:"0%",stopColor:"#00d4ff"}),C.jsx("stop",{offset:"100%",stopColor:"#7c3aed"})]})})]})}),C.jsxs("div",{className:"confidence-stats",children:[C.jsxs("div",{className:"stat-item",children:[C.jsx("span",{className:"stat-label",children:"Model Parameters"}),C.jsxs("span",{className:"stat-value",children:[(f.hiddenDim*f.hiddenDim*f.numLayers/1e3).toFixed(1),"K"]})]}),C.jsxs("div",{className:"stat-item",children:[C.jsx("span",{className:"stat-label",children:"Prediction Horizon"}),C.jsx("span",{className:"stat-value",children:"3.0s"})]}),C.jsxs("div",{className:"stat-item",children:[C.jsx("span",{className:"stat-label",children:"Update Rate"}),C.jsx("span",{className:"stat-value",children:o?"2Hz":"Manual"})]})]})]})]}),C.jsxs("div",{className:"trajectory-panel card",children:[C.jsx("h2",{children:"Predicted Trajectory"}),C.jsx(kA,{trajectory:l.trajectory,groundTruth:i.groundTruth,obstacles:i.groundTruth.obstacles,pedestrians:i.groundTruth.pedestrians}),C.jsxs("div",{className:"trajectory-stats",children:[C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Waypoints:"}),C.jsx("span",{className:"stat-value",children:l.trajectory.length})]}),C.jsxs("div",{className:"stat",children:[C.jsx("span",{className:"stat-label",children:"Final Position:"}),C.jsxs("span",{className:"stat-value",children:["[",l.trajectory[l.trajectory.length-1].x.toFixed(1),",",l.trajectory[l.trajectory.length-1].y.toFixed(1),"]"]})]})]})]})]}),C.jsx(XA,{reasoning:l.reasoning,sensorData:i,confidence:l.confidence}),C.jsxs("div",{className:"technical-details card",children:[C.jsx("h2",{children:"Architecture Details"}),C.jsxs("div",{className:"architecture-info",children:[C.jsxs("div",{className:"arch-section",children:[C.jsx("h3",{children:"🔍 Shared Encoder Backbone"}),C.jsxs("p",{children:["Multi-modal sensor inputs (LiDAR, camera, IMU, audio) are flattened and projected into a ",f.hiddenDim,"-dimensional latent space. The shared encoder uses ",f.numLayers," transformer layers with ",f.numHeads,"-head self-attention, achieving 100x parameter efficiency by reusing the same backbone for both output heads."]})]}),C.jsxs("div",{className:"arch-section",children:[C.jsx("h3",{children:"📍 Trajectory Decoder Head"}),C.jsx("p",{children:"The first decoder head predicts future vehicle trajectories over a 3-second horizon (30 waypoints at 10Hz). Each waypoint contains (x, y) coordinates representing the predicted position in vehicle-relative coordinates."})]}),C.jsxs("div",{className:"arch-section",children:[C.jsx("h3",{children:"💭 Reasoning Decoder Head"}),C.jsx("p",{children:"The second decoder head generates natural language reasoning tokens that explain the prediction. These tokens are trained via contrastive learning against expert narrations, learning to associate sensor patterns with human-interpretable explanations."})]}),C.jsxs("div",{className:"arch-section",children:[C.jsx("h3",{children:"⚡ Training Strategy"}),C.jsxs("p",{children:["The model is trained on ","{sensor_snapshot, expert_narration}"," pairs collected from safety driver interventions. Contrastive learning ensures predictions with expert-aligned reasoning receive higher weights, creating a virtuous cycle between accuracy and interpretability."]})]})]})]})]})}function WA(){const[o,t]=be.useState("hero"),i=()=>{switch(o){case"hero":return C.jsx(Zv,{onNavigate:t});case"sensors":return C.jsx(VA,{});case"prediction":return C.jsx(jA,{});default:return C.jsx(Zv,{onNavigate:t})}};return C.jsxs("div",{className:"app",children:[C.jsx(vS,{currentView:o,onNavigate:t}),C.jsx("main",{className:"app-main",children:i()})]})}gS.createRoot(document.getElementById("root")).render(C.jsx(lS.StrictMode,{children:C.jsx(WA,{})}));
//# sourceMappingURL=index-DuPQL0OE.js.map

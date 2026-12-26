// Thin optional adapter for a battle with its own clock and depth order.
// Does not replace the battle clock or decide who gets hit.
(function (root) {
'use strict';
const api=root.PoIMotion;
api.track=function track({box,now,scene,skip=()=>false}){
 let battle,rows=[];
 const behind=new Set(['shift','twin','self']);
 function clear(){rows=[];battle=scene()}
 function update(t){
  if(scene()!==battle||skip()){clear();return}
  rows=rows.filter(e=>t<e.stop&&(!e.opts.until||e.opts.until()))
 }
 // Keep the target list at launch. Resolve its positions on each frame to
 // follow viewport changes. One moving body per unit, any number of trails.
 function play(key,actor,targets=[],opts={}){
  const clip=api.clips[key];
  if(!clip||!actor||skip())return null;
  const start=now();
  update(start);
  const list=targets.filter(Boolean);
  const body=!opts.fxOnly&&clip.id!=='quyanh'&&!['return','finish'].includes(clip.style);
  if(body)for(const e of rows)if(e.actor===actor)e.body=false;
  rows.push({key,actor,list,opts,body,behind:behind.has(clip.style),start,stop:start+clip.end});
  return clip
 }
 function paint(c,e,t,pass){
  const a=box(e.actor);
  if(!a)return false;
  const ts=e.list.map(v=>v===e.actor?a:box(v)).filter(Boolean);
  if(e.list.length&&!ts.length)return false;
  // Keep targets readable underneath overlapping waves in the live HUD.
  const alpha=c.globalAlpha;
  try{
   if(pass==='fx')c.globalAlpha*=e.opts.opacity??(ts.length>1?.73:1);
   return api.draw(c,e.key,a,ts,t-e.start,{...e.opts,pass})
  }finally{c.globalAlpha=alpha}
 }
 // Call before() once per frame even if no behind-the-body FX are needed.
 function before(c,t){
  update(t);
  for(const e of rows)if(e.behind)paint(c,e,t,'fx')
 }
 function body(c,u,t){
  const e=rows.find(e=>e.actor===u&&e.body);
  return e?paint(c,e,t,'body'):false
 }
 function after(c,t){
  for(const e of rows)if(!e.behind)paint(c,e,t,'fx')
 }
 return {play,before,body,after,clear}
};
})(typeof globalThis==='object'?globalThis:window);

// v1.4.0 — the game owns all these callbacks. No access to saves or RNG.
PoIMotion.battle58=function({geo,spr,now,scene,skip}){
 const track=PoIMotion.track({
  scene,now,skip,
  box(u){
   const img=spr(u);
   if(!img?.naturalWidth)return null;
   const g=geo(u),flip=u.ghost==='cast';
   const rig=u.air?'mavu-air':u.stance?'huyetluyen_the':u.id;
   return {img,rig,ghost:u.ghost,flip,eye:PoIMotion.eyes[u.id],
    x:g.x+(.5-(u.ax||.5))*g.w*(flip?-1:1),y:g.y,w:g.w,h:g.h}
  }
 });
 track.hit=(src,tgt,move,aoe,o,moves,targets=[tgt])=>{
  const key=PoIMotion.hitKey(src,move,aoe,o,moves);
  if(!key)return null;
  const source=o?.from||src;
  return track.play(key,source,targets,{until:()=>!source.dead&&(!source.ghost||scene()?.phantom===source)})
 };
 return track
};

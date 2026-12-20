export const DURATION=26;
export const CENTER=490;
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
export function beltLength(r1,r2,d=CENTER){
 const diff=r1-r2;
 if(r1<=0||r2<=0||d<=Math.abs(diff))throw new RangeError('invalid belt geometry');
 return 2*Math.sqrt(d*d-diff*diff)+Math.PI*(r1+r2)+2*diff*Math.asin(diff/d);
}
export const referenceLength=beltLength(70,132);
export function drivenFor(driver){
 let lo=35,hi=180;
 for(let i=0;i<52;i++){const m=(lo+hi)/2;if(beltLength(driver,m)<referenceLength)lo=m;else hi=m;}
 return (lo+hi)/2;
}
export function stageAt(seconds){
 const t=clamp(Number.isFinite(seconds)?seconds:0,0,DURATION), u=clamp((t-6)/11,0,1), s=u*u*(3-2*u);
 const driver=70+61*s, driven=drivenFor(driver);
 return {t,driver,driven,ratio:driver/driven,chapter:t<6?0:t<17?1:2};
}
export function tangentPath(x1,y,x2,r1,r2){
 const n=(r1-r2)/(x2-x1), w=Math.sqrt(1-n*n);
 const p=(x,r,s)=>[x+n*r,y+w*r*s].map(v=>v.toFixed(3)).join(' ');
 return 'M '+p(x1,r1,-1)+' L '+p(x2,r2,-1)+' A '+r2+' '+r2+' 0 '+Number(r2>r1)+' 1 '+p(x2,r2,1)+' L '+p(x1,r1,1)+' A '+r1+' '+r1+' 0 '+Number(r1>r2)+' 1 '+p(x1,r1,-1)+' Z';
}

// Conditions that can be shown beating. Each one changes the circulation model (o) and the way the heart moves (m).
// Refs use the same page codes as the rest of the app.
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const V=(x,y,z,k)=>[x*k,y*k,z*k];
export const STATES={
 normal:{n:'Normal heart',o:{},d:'About 70 beats a minute. Pause, drag along the trace or choose ⅒× to read each phase.',x:'K62-64'},
 mr:{n:'Flail P2, mitral regurgitation',o:{Gmr:13,vol:1000,Bl:.0245,Er:.75,El:2.6},view:['toe',4],
  d:'The middle scallop of the posterior leaflet has lost its cords and flips into the left atrium in systole. The jet is thrown forwards, away from the faulty leaflet.',
  p:{Ejection:'Blood leaves two ways. The part that goes back into the atrium makes the forward stroke smaller than the ventricle’s own.','Isovolumic contraction':'Not truly isovolumic. The leak starts as soon as pressure rises, so the left edge of the loop leans over.'},x:'I483,494-495;H131'},
 hocm:{n:'Obstructive cardiomyopathy',o:{dyn:.17,El:4.2,Al:.62,Bl:.034,Gmr:1.8,vol:860},view:['toe',4],
  d:'A thick basal septum narrows the outflow. In mid systole the anterior mitral leaflet is drawn onto it. The leaflets no longer meet, so blood also leaks back.',
  p:{Ejection:'The gradient grows as the ventricle empties. That is why low filling and a harder squeeze make it worse.'},x:'I778-783;R708-712'},
 tamp:{n:"Tamponade",o:{eff:48,vol:1400,Rs:1.2,El:2.6,Cvs:50},view:['tte',4],
  d:'Fluid round the heart presses on every chamber. The right ventricle caves in at the start of diastole and the right atrium at its end. Filling pressures come together.',
  p:{'Rapid filling':'The free wall of the right ventricle folds inwards while the tricuspid valve is open.','Atrial contraction':'The right atrial wall folds inwards late in diastole and into the start of systole.'},x:'K164,444;B102'},
 mi:{n:'Anterior infarct',o:{El:1.05,Al:.42,Bl:.026,vol:980,Rs:1.1},view:['toe',4],
  d:'The pale wall has lost its supply from the anterior descending artery. It no longer thickens and bulges slightly outwards in systole. The base has to do the work.',
  p:{Ejection:'Compare the still apex with the base and the lateral wall. On echo, look for thickening, not just movement.'},x:'H286-287;I438-446'},
 as:{n:'Aortic stenosis',o:{Rav:.19,El:4.6,Al:.6,vol:880},view:['toe',5],
  d:'The cusps open only a little. The ventricle has to make far more pressure than the aorta receives, so its loop is tall. The wall thickens to match.',
  p:{Ejection:'The gap between the two pressure lines is the gradient across the valve.'},x:'K275-276;I560'},
 ar:{n:'Aortic regurgitation',o:{Gar:10,Bl:.019,Al:.32,vol:1120,Cas:1.25,El:2.5,Rs:.66},view:['toe',7],
  d:'The cusps do not seal, so blood runs back in diastole. The ventricle enlarges to push out both the leak and the forward stroke. Pulse pressure is wide.',
  p:{'Isovolumic relaxation':'Not isovolumic here. Volume rises as soon as the valve should be shut, so the loop has no straight left side.'},x:'K62-64,284;I559-561'},
 dcm:{n:'Dilated ventricle',o:{El:.75,Bl:.0165,Al:.5,vol:1150,Gmr:2.2,Rs:1.15,Er:.42,Vh:560},view:['toe',1],
  d:'A large ventricle with a weak squeeze. The loop sits far to the right and is narrow. The papillary muscles are pulled apart, so the mitral leaflets close too low and leak.',
  p:{Ejection:'A small change in a large volume. The ejection fraction is low although the stroke volume may be near normal at rest.'},x:'K404;I472-473'}};
// ---------- movement. Bumps are smooth pushes: [centre, radius, push in mm, kind]. kind 0 everything, 1 mitral leaflets and cords only, 3 left side of the septum only
export function bumps(id,t){
 const sys=ss(.02,.07,t)*(1-ss(.36,.42,t));
 if(id=='mr')return[[[26.5,1295.2,-6.2],8.5,V(-.433+.06,.447+.1,-.783,15*sys),1]];
 if(id=='hocm'){const s=ss(.07,.15,t)*(1-ss(.25,.34,t));return[[[21,1304.5,26],17,V(.68,-.41,-.61,11.5),3],[[20,1298,4.5],9.5,[1.5*s,3.5*s,9.5*s],1]]}
 if(id=='tamp'){const v=ss(.42,.49,t)*(1-ss(.58,.74,t)),a=ss(.72,.83,t)+(t<.3?1-ss(.10,.26,t):0);return[[[12,1302,73],25,[-.5*v,0,-12*v],0],[[-32,1312,32],21,[9.5*a,0,-5*a],0]]}
 if(id=='dcm')return[[[24,1297,0],13,V(.433,-.447,.783,3.5*sys),1]];
 return[]}
export const INFARCT={c:[50,1297,50],r:33,keep:.10,out:3.2};

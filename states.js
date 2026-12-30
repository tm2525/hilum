// Conditions that can be shown beating. Each one changes the circulation model (o) and the way the heart moves (m).
// Refs use the same page codes as the rest of the app.
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const V=(x,y,z,k)=>[x*k,y*k,z*k];
export const STATES={
 normal:{n:'Normal heart',o:{},d:'About 70 beats a minute. Pause, drag along the trace or choose ⅒× to read each phase.',x:'K62-64'},
 mr:{n:'Flail P2, mitral regurgitation',o:{Gmr:20,vol:1060,Bl:.0225,Er:.75,El:2.6,Vh:460},view:['toe',4],
  d:'The middle scallop of the posterior leaflet has lost its cords and flips into the left atrium in systole. The jet is thrown forwards, away from the faulty leaflet.',
  p:{Ejection:'Blood leaves two ways. The part that goes back into the atrium makes the forward stroke smaller than the ventricle’s own.','Isovolumic contraction':'Not truly isovolumic. The leak starts as soon as pressure rises, so the right edge of the loop leans over.'},x:'I483,494-495;H131'},
 hocm:{n:'Obstructive cardiomyopathy',o:{dyn:.17,El:4.2,Al:.62,Bl:.034,Gmr:1.8,vol:860},view:['toe',4],
  d:'A thick basal septum narrows the outflow. In mid systole the anterior mitral leaflet is drawn onto it. The leaflets no longer meet, so blood also leaks back.',
  p:{Ejection:'The gradient grows as the ventricle empties. That is why low filling and a harder squeeze make it worse.'},x:'I778-783;R708-712'},
 tamp:{n:"Tamponade",o:{eff:48,vol:1400,Rs:1.2,El:2.6,Cvs:50},view:['tte',4],
  d:'Fluid round the heart presses on every chamber. The right ventricle caves in at the start of diastole and the right atrium at its end. Filling pressures come together.',
  p:{'Rapid filling':'The free wall of the right ventricle folds inwards while the tricuspid valve is open.','Atrial contraction':'The right atrial wall folds inwards late in diastole and into the start of systole.'},x:'K164,444;B102'},
 mi:{n:'Anterior infarct',o:{El:1.05,Al:.42,Bl:.026,vol:980,Rs:1.1},view:['toe',4],
  d:'The pale wall has lost its supply from the anterior descending artery. It no longer thickens and bulges slightly outwards in systole. The base has to do the work.',
  p:{Ejection:'Compare the still apex with the base and the inferolateral wall. On echo, look for thickening, not just movement.'},x:'H286-287;I438-446'},
 as:{n:'Aortic stenosis',o:{Rav:.19,El:4.6,Al:.6,vol:880},view:['toe',5],
  d:'The cusps open only a little. The ventricle has to make far more pressure than the aorta receives, so its loop is tall. The wall thickens to match.',
  p:{Ejection:'The gap between the two pressure lines is the gradient across the valve.'},x:'K275-276;I560'},
 ar:{n:'Aortic regurgitation',o:{Gar:18,Bl:.0175,Al:.32,vol:1000,Cas:1.25,El:2.2,Rs:.85,Vh:560},view:['toe',7],
  d:'The cusps do not seal, so blood runs back in diastole. The ventricle enlarges to push out both the leak and the forward stroke. Pulse pressure is wide.',
  p:{'Isovolumic relaxation':'Not isovolumic here. Volume rises as soon as the valve should be shut, so the loop has no straight left side.'},x:'K62-64,284;I559-561'},
 dcm:{n:'Dilated ventricle',o:{El:.75,Bl:.0165,Al:.5,vol:1150,Gmr:2.2,Rs:1.15,Er:.42,Vh:560},view:['toe',1],
  d:'A large ventricle with a weak squeeze. The loop sits far to the right and is narrow. The papillary muscles are pulled apart, so the mitral leaflets close too low and leak.',
  p:{Ejection:'A small change in a large volume. The ejection fraction is low although the stroke volume may be near normal at rest.'},x:'K404;I472-473'}};
// ---------- stages of the valve lesions. w = septum and back wall in mm, lz = how far the aortic leaflets open or stay open, fix = valve replaced or repaired
STATES.ms={n:'Mitral stenosis',o:{Rmv:.085,vol:960,Er:.72,Rp:.09,Vh:430},w:[9,9],view:['toe',4],
 d:'The mitral valve opens only a little. The left atrium needs a high pressure to fill the ventricle, and the lungs and the right heart carry it.',
 p:{'Rapid filling':'The gap between atrial and ventricular pressure never closes. The next beat starts before filling is done, which is why a fast rate is badly tolerated.','Diastasis':'Flow goes on. In a normal heart it has almost stopped by now.'},x:'K306-309;I485-486'};
STATES.hocm.w=[20,12];STATES.dcm.w=[8,8];STATES.mi.w=[8,9];
STATES.ar.sub=[
 {n:'Mild',o:{Gar:4.5,vol:880,Bl:.0275,Vh:420,Cas:1.4},w:[9,9],lz:.07,d:'A small leak. The ventricle keeps its size, or nearly so, and the pulse pressure is close to normal.'},
 {n:'Severe, coping',o:{Gar:23,Bl:.0152,Al:.32,vol:1075,Cas:1.35,El:2.25,Rs:.88,Vh:640},w:[11,11],lz:.17,d:'Half of each beat runs back. The ventricle has grown and pushes out both the leak and the forward stroke. It still empties well, so LVIDs is held.'},
 {n:'Severe, early change',o:{Gar:24,Bl:.0139,Al:.33,vol:1085,Cas:1.35,El:1.72,Rs:.9,Vh:690},w:[11,11],lz:.17,d:'The squeeze is starting to fade. The ejection fraction still looks normal, but the ventricle empties less and LVESV climbs.'},
 {n:'Severe, failing',o:{Gar:24,Bl:.0125,Al:.42,vol:1130,Cas:1.35,El:.92,Rs:1,Vh:740},w:[10,10],lz:.17,d:'The ventricle can no longer empty against the load. Diameters and volumes rise in systole as well as diastole, and filling pressure goes up.'},
 {n:'After replacement',o:{Rav:.03,Bl:.0205,Al:.32,vol:900,El:1.75,Vh:480},w:[10,10],fix:1,d:'Months after a new valve. The leak has gone, the ventricle is smaller in both phases and the pulse pressure is normal. It may not return all the way.'}];STATES.ar.k0=1;
STATES.as.sub=[
 {n:'Moderate',o:{Rav:.095,El:3.4,Al:.4,vol:860},w:[12,12],lz:.55,d:'The valve is narrow enough to raise the pressure in the ventricle, and the wall has begun to thicken.'},
 {n:'Severe, high gradient',o:{Rav:.19,El:4.6,Al:.6,vol:880},w:[14,14],lz:.30},
 {n:'Severe, low flow',o:{Rav:.2,El:1.35,Al:.6,Bl:.024,vol:980,Rs:1.1,Vh:480,Er:.5},w:[13,13],lz:.25,d:'The muscle is weak, so little blood crosses the valve and the gradient falls below 40 although the area is under 1 cm². A dobutamine study or CT calcium score helps to tell a tight valve from a weak heart.'},
 {n:'After replacement',o:{Rav:.035,El:3.2,Al:.5,vol:865},w:[11,11],fix:1,d:'A small gradient stays, because every prosthesis is narrower than a normal valve. The wall thins over months to years, but not always to normal.'}];STATES.as.k0=1;
STATES.mr.sub=[
 {n:'Severe, coping',o:{Gmr:24,vol:1070,Bl:.0205,Er:.75,El:2.1,Vh:500},w:[9,9]},
 {n:'Severe, early change',o:{Gmr:24,vol:1090,Bl:.0183,Er:.7,El:1.1,Vh:560},w:[9,9],d:'LVIDs has passed 40 mm. The ejection fraction still looks normal because half of the stroke goes back into the atrium against little resistance.'},
 {n:'Severe, failing',o:{Gmr:24,vol:1130,Bl:.0165,Al:.42,Er:.55,El:.74,Vh:600,Rs:1.1},w:[9,9],d:'The ventricle is large in both phases and the forward stroke has dropped. Pressure backs up into the atrium and the lungs.'},
 {n:'After repair',o:{Rmv:.018,vol:890,Bl:.0245,El:1.55,Vh:450},w:[9,9],fix:1,d:'The leak has gone and the ventricle is smaller. The ejection fraction has dropped, because all of the stroke now has to leave through the aorta.'}];STATES.mr.k0=0;
// ---------- movement. Bumps are smooth pushes: [centre, radius, push in mm, kind]. kind 0 everything, 1 mitral leaflets and cords only, 3 left side of the septum only
export function bumps(id,t){
 const sys=ss(.02,.07,t)*(1-ss(.36,.42,t));
 if(id=='mr')return[[[26.5,1295.2,-6.2],8.5,V(-.433+.06,.447+.1,-.783,15*sys),1]];
 if(id=='hocm'){const s=ss(.07,.15,t)*(1-ss(.25,.34,t));return[[[21,1304.5,26],17,V(.68,-.41,-.61,11.5),3],[[20,1298,4.5],9.5,[1.5*s,3.5*s,9.5*s],1]]}
 if(id=='tamp'){const v=ss(.42,.49,t)*(1-ss(.58,.74,t)),a=ss(.72,.83,t)+(t<.3?1-ss(.10,.26,t):0);return[[[12,1302,73],25,[-.5*v,0,-12*v],0],[[-32,1312,32],21,[9.5*a,0,-5*a],0]]}
 if(id=='dcm')return[[[24,1297,0],13,V(.433,-.447,.783,3.5*sys),1]];
 return[]}
export const INFARCT={c:[50,1297,50],r:33,keep:.10,out:3.2};

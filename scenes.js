// Scenes: named arrangements of the model. show / ghost / hide take node ids (children included).
// dir = where the viewer stands: x patient's left, y up, z front.
const rad=Math.PI/180;
// Detector angles as used in the cath lab: +lao = left anterior oblique, +cran = cranial
export const angio=(lao,cran)=>[Math.sin(lao*rad)*Math.cos(cran*rad),Math.sin(cran*rad),Math.cos(lao*rad)*Math.cos(cran*rad)];
const INNER=['pect','eust','theb','smt','svcr','crista','fossa','limbus','koch','todaro','modb','apmr','ppmr','spmr','alpm','pmpm','chm','cht'];
const WALLS=['rab','raa','svcj','ivcj','ias','lab','laa','rvin','rvap','rvout','lv1','lv2','lv3','lv4','lv5','lv6','lv7','lv8','lv9','lv10','lv11','lv12','lv13','lv14','lv15','lv16','lv17'];
const VAL=['valves','modb','apmr','ppmr','spmr','alpm','pmpm'];
const GV=['aao','arch','dta','bca','lcca','rcca','lsa','rsa','la_','pt','rpa','rpai','ta','lpa','lpai','svc','lbcv','rbcv','ivc','lspv','lipv','rspv','ripv'];
const BR=['@branches'];
const CWV=['ima','ica','hazy','itv','sicv','icv','sea','mphr','tct','vert','axa','axv','scv2','ijv','taa','lta','tda'];
const HEART=['heart'],NOCOND=['cond'];
export const sets={INNER,WALLS,VAL,GV,CWV};
export const depth=[
 {n:'Chest wall',d:'Pectorals, latissimus, serratus and the scapula over the cage.',show:['wall',...CWV],hide:['pleu','hazy','ica'],dir:[.25,.12,1],focus:['ribs']},
 {n:'Rib cage',d:'Intercostal layers and neurovascular bundles. Internal thoracic arteries behind the cartilages.',show:['ribs','ccar','ster','clav','spine','intc','tth','dia','azy','icn','sca','subc','lvc',...CWV],hide:['taa','lta','tda','axa','axv'],dir:[.3,.1,1],focus:['ribs']},
 {n:'Pleura',d:'Parietal pleura as two closed sacs, with the mediastinum between them.',show:['pleu','peri',...WALLS,'pt','aao','svc','ivc','dia','spine','thy','tr','lbcv','rbcv','bca','lcca','lsa'],dir:[.15,.08,1],focus:['pleu']},
 {n:'Lungs',d:'Five lobes divided into bronchopulmonary segments. Choose Study colours in Views to tell the segments apart.',show:['lung','med',...GV,'tr'],hide:[...BR,'ln','sym','iplg'],dir:[.2,.1,1],focus:['lung']},
 {n:'Hilum',d:'Lungs removed: bronchi, segmental arteries and veins to subsegmental level.',show:[...BR,'air','gv','heart','eso'],hide:[...INNER,'cond','valves',...CWV],dir:[.3,.1,1],focus:['@branches']},
 {n:'Pericardium',d:'The sac with phrenic nerves on either side, thymus and nodal stations.',show:['med','gv','air','heart'],hide:[...CWV,'sym','iplg','ba','oea','cond','valves',...INNER],dir:[.2,.15,1],focus:['peri','arch','lbcv']},
 {n:'Heart',d:'Epicardial surface with coronary arteries and cardiac veins.',show:['heart',...GV],hide:[...INNER,'cond','valves'],dir:[.28,.12,1],focus:['heart','aao']},
 {n:'Chambers',d:'Four-chamber cut through both atrioventricular valves.',show:['heart','aao','pt','lspv','lipv','rspv','ripv','svc','ivc'],hide:['cond','eust','crista','fossa','limbus','koch','todaro'],cut:'a4c',focus:['heart']},
 {n:'Valves',d:'Leaflets, chordae, papillary muscles and annuli inside a ghosted heart.',show:[...VAL,...WALLS],ghost:WALLS,dir:[.5,.55,.8],focus:['heart']},
 {n:'Conduction',d:'Nodes, bundle, fascicles and Purkinje arborisation. Modelled to landmarks.',show:['cond',...WALLS,'koch','modb','memb'],ghost:WALLS,dir:[.25,.15,1],focus:['heart']}
];
export const views=[
 ['Standard',[
  {n:'Anterior',dir:[0,.05,1]},{n:'Posterior',dir:[0,.05,-1]},{n:'Left',dir:[1,.05,.02]},{n:'Right',dir:[-1,.05,.02]},{n:'Superior',dir:[0,1,.12]},{n:'Inferior',dir:[0,-1,.12]}]],
 ['Surgical',[
  {tags:1,n:'Median sternotomy',show:['heart',...GV,'thy','phr'],hide:[...INNER,'cond','valves'],dir:[0,.35,1],focus:['heart','arch']},
  {tags:1,n:'Mitral, from left atrium',show:['mv','av','memb','trigr','trigl','cx','om','lm','cs','gcv','his','avn','koch','lv1','lv4','lv5','lv6','lv2','lv3'],ghost:['lv1','lv4','lv5','lv6','lv2','lv3'],dir:'mitral',focus:['mv']},
  {tags:1,n:'Aortic root, from above',show:['av','mv','pv','tv','lm','rca','lad','cx','his','memb','trigr','trigl'],dir:'aortic',focus:['av']},
  {tags:1,n:'Tricuspid, from right atrium',show:['tv','koch','cs','avn','his','fossa','limbus','todaro','rab','ias','rvin','lv3','rca'],ghost:['rab','ias','rvin','lv3'],dir:'tricuspid',focus:['tv','fossa']},
  {tags:1,n:'Right hilum, VATS anterior',show:['@R','rspv','ripv','ta','rpa','rpai','svc','azy','rmb','rulb','bi','rllb','tr','phr','n10','n11','n4','n7','rab','raa','svcj','ivcj','rbcv'],dir:[-1,.05,.75],focus:['rspv','rulb','rpai']},
  {tags:1,n:'Right hilum, posterior',show:['@R','ripv','rspv','rpa','rpai','ta','azy','rmb','rulb','bi','rllb','tr','eso','vag','n7','n11','n8','spine','tdu'],dir:[-.8,.05,-1],focus:['rulb','bi','ripv']},
  {tags:1,n:'Left hilum, VATS anterior',show:['@L','lspv','lipv','lpa','lpai','pt','arch','dta','aao','lmb','lulb','lllb','phr','vag','rln','la_','n5','n6','n10','n11','lab','laa'],dir:[1,.05,.7],focus:['lspv','lpa','lulb']},
  {tags:1,n:'Left hilum, posterior',show:['@L','lipv','lspv','lpa','lpai','dta','arch','lmb','lulb','lllb','vag','rln','n7','n10','n11','lab'],dir:[.95,.05,-.9],focus:['lpai','lllb','lipv']},
  {tags:1,n:'Aortopulmonary window',show:['aao','arch','dta','lsa','lcca','pt','lpa','la_','rln','vag','phr','n5','n6','n4','lmb','tr'],dir:[1,.25,.55],focus:['la_','n5']}]],
 ['Angiographic',[
  {n:'RAO 20 caudal 20',...an('L',-20,-20)},{n:'RAO 10 cranial 40',...an('L',-10,40)},{n:'LAO 45 cranial 25',...an('L',45,25)},{n:'LAO 45 caudal 30 (spider)',...an('L',45,-30)},{n:'LAO 30 RCA',...an('R',30,0)},{n:'LAO 20 cranial 25 RCA',...an('R',20,25)},{n:'RAO 30 RCA',...an('R',-30,0)}]],
 ['Echo and section',[
  {n:'Four-chamber',cut:'a4c',...sec()},{n:'Two-chamber',cut:'a2c',...sec()},{n:'Long axis (LVOT)',cut:'lax',...sec()},{n:'Short axis, papillary',cut:'sax',at:.55,...sec()},{n:'Short axis, mitral',cut:'sax',at:.2,...sec()},{n:'Bicaval',cut:'bic',...sec()}]],
 ['TOE angles',[
  {n:'0–10° four-chamber',cut:'a4c',...sec()},{n:'25–45° aortic short axis',cut:'avs',...sec()},{n:'50–70° commissural',cut:'com',...sec()},{n:'80–100° two-chamber',cut:'a2c',...sec()},{n:'90–110° bicaval',cut:'bic',...sec()},{n:'120–140° long axis',cut:'lax',...sec()},{n:'0° transgastric short axis',cut:'sax',at:.55,...sec()}]]
];
function an(s,l,c){const L=['lm','lad','d1','d2','sep','ladrv','ladco','cx','om'],R=['rca','conus','rvb','am','pda','pds','plv'];return{show:[...(s=='L'?L:R),...WALLS],ghost:WALLS,dir:angio(l,c),focus:s=='L'?L:R}}
function sec(){return{show:['heart','aao','pt','lspv','lipv','rspv','ripv','svc','ivc'],hide:['cond','crista','limbus','fossa','koch','todaro'],focus:['heart']}}
export const tours=[
 {n:'Coronary circulation',d:'Right-dominant tree, by territory and projection',s:[
  {n:'Left main stem',t:'Leaves the left sinus and runs between pulmonary trunk and left appendage. Seen here in the spider view, LAO caudal, which opens its bifurcation.',sel:'lm',...an('L',45,-30)},
  {n:'LAD and diagonals',t:'Cranial angulation lays out the mid LAD and separates the diagonals from the septals.',sel:'lad',...an('L',-10,40)},
  {n:'Septal perforators',t:'They leave the LAD at right angles and dive into the septum. The first sits under the RV outflow, at risk in a Ross harvest.',sel:'sep',...an('L',-30,20)},
  {n:'Circumflex and marginals',t:'Hugs the mitral annulus in the left AV groove. RAO caudal shows the marginals well.',sel:'cx',...an('L',-20,-20)},
  {n:'Right coronary artery',t:'The C-shaped course around the tricuspid annulus in LAO.',sel:'rca',...an('R',30,0)},
  {n:'The crux',t:'The RCA gives the posterior descending and posterolateral branches, so this heart is right-dominant.',sel:'pda',...an('R',20,25)}]},
 {n:'Aortic root and fibrous skeleton',d:'What each cusp and commissure touches',s:[
  {n:'Three sinuses',t:'Right faces the RV outflow, left faces the pulmonary trunk and left atrium, non-coronary faces both atria.',sel:'av',v:'Aortic root, from above'},
  {n:'Aortomitral curtain',t:'The left and non-coronary cusps are continuous with the anterior mitral leaflet between the two trigones.',sel:'aml',v:'Aortic root, from above'},
  {n:'Membranous septum',t:'Below the right to non-coronary commissure. The danger area for heart block.',sel:'memb',v:'Aortic root, from above'},
  {n:'Bundle of His',t:'Runs along the lower edge of the membranous septum, then divides on the septal crest.',sel:'his',v:'Aortic root, from above'},
  {n:'Coronary ostia',t:'The left main leaves high in the left sinus, the right coronary high in the right sinus.',sel:'lm',v:'Aortic root, from above'},
  {n:'Pulmonary valve',t:'Stands off on its own infundibular sleeve, which is why it can be harvested.',sel:'pv',v:'Aortic root, from above'}]},
 {n:'Around the mitral annulus',d:'Four structures a deep stitch can reach',s:[
  {n:'Circumflex artery',t:'Closest near the lateral commissure and P1.',sel:'cx',v:'Mitral, from left atrium'},
  {n:'Coronary sinus',t:'Follows P2 and P3, usually on the atrial side of the annulus.',sel:'cs',v:'Mitral, from left atrium'},
  {n:'AV node',t:'Near the medial commissure and right trigone.',sel:'avn',v:'Mitral, from left atrium'},
  {n:'Aortic cusps',t:'The non-coronary and left cusps lie within millimetres of the anterior annulus.',sel:'av',v:'Mitral, from left atrium'}]},
 {n:'Conduction system',d:'From sinus node to Purkinje network',s:[
  {n:'Sinus node',t:'Lateral in the sulcus terminalis at the SVC junction, just under the epicardium.',sel:'san',i:9},
  {n:'Triangle of Koch',t:'Tendon of Todaro, septal tricuspid hinge and coronary sinus orifice. The node is at the apex.',sel:'koch',v:'Tricuspid, from right atrium'},
  {n:'AV node and His',t:'The bundle penetrates the central fibrous body and passes below the membranous septum.',sel:'his',i:9},
  {n:'Left bundle',t:'A broad sheet over the left septal surface, dividing toward the two papillary muscles.',sel:'lbb',i:9},
  {n:'Right bundle',t:'A thin cord that crosses the moderator band to the anterior papillary muscle.',sel:'rbb',i:9},
  {n:'Purkinje network',t:'Subendocardial arborisation reaching the apex first, so contraction runs from apex to base.',sel:'purl',i:9}]},
 {n:'Mediastinal nodal stations',d:'IASLC map with its boundaries',s:[
  {n:'Paratracheal, 2 and 4',t:'2R and 4R are divided where the left brachiocephalic vein crosses the trachea. The azygos arch closes 4R below.',sel:'n4',show:['n2','n4','tr','rmb','lmb','svc','lbcv','rbcv','azy','aao','arch','bca'],hide:[],ghost:['svc','aao','arch'],dir:[-.35,.15,1],focus:['n4','n2']},
  {n:'Aortopulmonary, 5 and 6',t:'Station 5 is lateral to the ligamentum arteriosum, 6 in front of the arch.',sel:'n5',v:'Aortopulmonary window'},
  {n:'Subcarinal, 7',t:'Taken in every systematic dissection.',sel:'n7',show:['n7','n10','n11','tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','eso','lab'],ghost:['lab','eso'],dir:[-.2,.05,-1],focus:['n7','bi']},
  {n:'Lower zone, 8 and 9',t:'Beside the oesophagus and within the pulmonary ligament.',sel:'n8',show:['n8','n9','eso','iplg','ripv','lipv','dta','vag','lab','tr'],ghost:['lab'],dir:[-.6,.05,-1],focus:['n8','n9']},
  {n:'Hilar and interlobar, 10 to 12',t:'N1 nodes. 11 is the key to opening the fissure.',sel:'n11',v:'Right hilum, posterior'}]},
 {n:'Nerves at risk',d:'Phrenic, vagus, recurrent, sympathetic',s:[
  {n:'Phrenic nerves',t:'In front of both lung roots, on the pericardium.',sel:'phr',show:['phr','vag','rln','peri','gv','tr','lmb','rmb','dia','eso'],hide:[...CWV,'ba','oea'],ghost:['dia'],dir:[.3,.1,1],focus:['peri','arch']},
  {n:'Vagus nerves',t:'Behind both lung roots, forming the oesophageal plexus.',sel:'vag',show:['vag','rln','eso','tr','lmb','rmb','dta','arch','aao','lsa','lcca','bca','rsa','rcca','azy'],dir:[.4,.1,-1],focus:['eso']},
  {n:'Left recurrent nerve',t:'Hooks under the arch beside the ligamentum.',sel:'rln',v:'Aortopulmonary window'},
  {n:'Sympathetic chains',t:'Over the rib heads. Keep below R2 to avoid Horner\u2019s syndrome.',sel:'sym',show:['sym','ribs','spine','azy','hazy','dta','ica'],dir:[-.25,.1,1],focus:['spine']}]}
];

tours.forEach(t=>t.g='tour');
export const MM={56:'Ross procedure, total root (El-Hamamsy)',61:'Exercises in anatomy, the normal heart (Anderson)',617:'Robotic thymectomy (Rea)',973:'Anomalous aortic origin of a coronary artery (Vouhé)',1291:'Konno–Rastan procedure (Zimpfer)',1824:'Left upper division resection, posterior approach (Rakovich)',1960:'S10 segmentectomy, posterior approach (Yutaka, Date)',1996:'Aorto-left ventricular tunnel, type IV (Kari)',2233:'Y-incision with the arc patch (Rzhanyi)',2258:'Edge-to-edge mitral repair (Azzola Guicciardi, De Bonis)',2276:'Supracarinal node dissection (Kumar)'};
// ---------- operations. Each step can hide what was divided earlier (gone) and light up several structures (hot).
const RA_=[-1,.05,.75],RP_=[-.8,.05,-1],LA_=[1,.05,.7],LP_=[.95,.05,-.9];
function lob(n,d,side,lobe,segs,steps,last){const R=side=='R',base=R?['@R','rspv','ripv','ta','rpa','rpai','svc','azy','rmb','rulb','bi','rllb','tr','phr','n11','n7','rab','raa','svcj','ivcj','rbcv','aao','bca']:['@L','lspv','lipv','lpa','lpai','pt','arch','dta','aao','la_','lmb','lulb','lllb','tr','phr','vag','rln','lab','laa','n11','n7'];
 const gone=[],own=segs.flatMap(k=>[k+'a',k+'b',k+'v']),out=steps.map(([name,t,sel,cut,dir,extra])=>{const h=[...gone];gone.push(...cut);return{n:name,t,sel,hot:cut,show:[...base,lobe,...(extra||[])],hide:h,ghost:[lobe],dir:dir||(R?RA_:LA_),focus:[...own,...base.filter(k=>/pv$|pai?$|ta$|ulb|llb|bi$/.test(k))]}});
 const keep=(R?['rul','rml','rll']:['lul','lll']).filter(k=>k!=lobe);
 out.push({n:'After removal',t:last,sel:keep[keep.length-1],show:[...base,...keep],hide:[...gone,...own],ghost:[],plain:1,dir:R?RA_:LA_,focus:keep});return{n,d,g:'op',s:out}}
const RT=['aao','av','mv','lm','rca','lad','cx','memb','trigr','trigl'],SIN=['aot','aotr','aotl','aotn'],PB=[.15,.45,-1];
const rootS=(n,t,sel,o={})=>({n,t,sel,show:[...RT,sel,...(o.add||[])],hide:o.hide||['chm','rcc','lcc','ncc'],ghost:o.ghost||[],dir:o.dir||PB,focus:o.focus||['av','aotr','aotl','aotn','oaot']});
const ALLH=['heart',...GV],HH=[...INNER,'cond','valves'];
export const ops=[
 {n:'Root enlargement compared',d:'Nicks, Nuñez, Manouguian, Y-incision, Konno',g:'op',s:[
  rootS('The safe arc','Between the nadirs of the left and non-coronary leaflets the hinge is fibrous, with no coronary artery and no ventricular muscle. Every posterior technique uses it.','triln'),
  rootS('Aortotomy','Transverse, about 2 cm above the junction in front and lower behind, so the cut can be carried down either way.','oaot'),
  rootS('Nicks','Down through the middle of the non-coronary sinus and across the basal ring. 2–5 mm. Most stop short of the mitral leaflet; Raja carries it on.','onic',{add:['oaot']}),
  rootS('Nuñez','Through the left–non commissure into the triangle below it, and no further. 2–3 mm, with mitral leaflet and atrium untouched.','onun',{add:['oaot']}),
  rootS('Manouguian','The same cut taken on to the middle of the anterior mitral leaflet, where there are no chordae. The left atrial roof opens. 4–5 mm.','oman',{add:['oaot']}),
  rootS('Y-incision','Same start, but it stops in the curtain and undermines sideways to both nadirs. Leaflet and atrium stay intact. Three to four sizes.','oyan',{add:['oaot']}),
  rootS('Konno','Forward, to the left of the right coronary orifice, into the RV outflow and septum. Open the ventricle first so the pulmonary valve is spared. The only one that widens the subaortic outflow.','okon',{add:['oaot','rvout','lv2','lv8','pv','sep'],ghost:['rvout','lv2','lv8','pv'],dir:[-.15,.55,1]}),
  rootS('What it buys','The native-size valve. Switch to the next step to see one about three sizes larger.','ov21',{add:SIN,ghost:SIN,dir:'aortic',hide:['rcc','lcc','ncc','aot','anna','stj','chm']}),
  rootS('Three sizes up','Seated on the patch behind. One strut faces the right–left commissure, clear of both ostia.','ov27',{add:['opat',...SIN],ghost:SIN,dir:'aortic',hide:['rcc','lcc','ncc','aot','anna','stj','chm']})]},
 {mm:[2233],n:'Y-incision, step by step',d:'Yang technique',g:'op',s:[
  rootS('Transverse aortotomy','Higher in front, about 1 cm above the junction behind. Excise the leaflets and debride.','oaot'),
  rootS('Cut the left–non commissure','Straight down through the interleaflet triangle into the aortic–mitral curtain, without entering the mitral leaflet.','oyan',{add:['oaot','triln']}),
  rootS('Undermine to both nadirs','Left as far as the muscle, right as far as the membranous septum. Stop 2–3 mm short of each.','memb',{add:['oyan','oaot','his']}),
  rootS('Sew the patch','Rectangular, about 1 cm wider than the gap. Trigone to trigone along the mitral hinge, then up both sides. An arc cut from its base lets the curtain keep moving.','opat',{hide:['chm','aotn','triln','rcc','lcc','ncc']}),
  rootS('Size and seat','The sizer should touch all three nadirs. Seat the valve on native annulus in front and patch behind.','ov27',{add:['opat','aotr','aotl','aotn'],ghost:SIN,hide:['rcc','lcc','ncc','anna','stj','aot','chm'],dir:'aortic'}),
  rootS('Close the roof','The patch is brought forward over the aortotomy so the root stays wide up to the ascending aorta.','opat',{add:['ov27'],hide:['rcc','lcc','ncc','anna','chm'],dir:[.3,.7,-1]})]},
 {mm:[56],n:'Ross procedure',d:'Autograft harvest and transfer',g:'op',s:[
  {n:'Inspect both valves',t:'Three thin pulmonary cusps of similar size, and no coronary crossing the infundibulum. A left coronary from the right sinus is a contraindication for most.',sel:'pv',show:['pv','av',...SIN,'pt','lm','lad','rca','sep','rvout','conus'],ghost:['rvout','pt','aot'],dir:[.1,.75,1],focus:['pv','av']},
  {n:'Harvest',t:'Divide the trunk 1–2 mm below the right branch and lift it forward off the left main. Open the infundibulum about 5 mm below the cusps, then keep 2–3 mm from the hinge. The first septal branch enters more than 5 mm below the left-facing cusp.',sel:'ohar',show:['ohar','pv','pt','rvout','lm','lad','sep','aao','rca','lv2','lv1'],hot:['sep'],ghost:['rvout','lv2','lv1','pt'],dir:[.5,.5,1],focus:['pv','ohar','sep']},
  {n:'Bed of the autograft',t:'With the trunk lifted away, the left main, LAD and first septal are exposed. Look for bleeding here before the homograft covers it.',sel:'lm',hot:['sep'],show:['aao','lm','lad','cx','sep','ohar','rvap','rvin','lv1','lv7','laa','lv2'],ghost:['lv2'],dir:[.35,.55,1],focus:['lm','ohar','sep']},
  {n:'Coronary buttons',t:'Free each artery by staying on the aortic wall, not on the artery. Keep a large conal branch with the right button. Rims differ: 5–10 mm in the textbooks, about 2 mm in the MMCTS film.',sel:'obut',show:['obut','lm','rca','lad','cx','mv','anna','trigr','trigl','aot'],hide:['chm'],dir:[-.1,.6,1],focus:['obut','anna']},
  {n:'Autograft into the annulus',t:'Set below the annulus, in the outflow, so native tissue supports it. The thin left-facing sinus goes to the back. Add an external ring if the annulus is 27 mm or more. Shallow stitches under the right–non commissure, over the bundle.',sel:'oaut',show:['oaut','obut','lm','rca','lad','cx','mv','memb','his','rvap','rvin','lv1','lv7'],hide:['chm'],dir:[-.1,.55,1],focus:['oaut','obut']},
  {n:'Homograft to the outflow',t:'Infundibular cuff to pulmonary bifurcation, with superficial stitches along the back.',sel:'ohom',show:['ohom','oaut','aot','obut','lm','lad','rca','rvap','rvin','rvout','lv1','lv7','laa','raa','rpa','lpa'],ghost:['rvout'],dir:[.25,.35,1],focus:['ohom','oaut','aot']}]},
 {n:'Root replacement',d:'Bentall, David and Yacoub',g:'op',s:[
  {n:'The root to be replaced',t:'Annulus, sinuses and junction, with both coronary ostia.',sel:'aotr',hot:['aotl','aotn'],show:['aao','av','lm','rca','lad','cx','mv'],hide:['chm'],dir:[-.2,.4,1],focus:['aao']},
  {n:'Buttons',t:'Cut out both ostia with a cuff. Free the right further than feels necessary, since it rides up when the heart fills.',sel:'obut',show:['obut','lm','rca','lad','cx','av','mv'],hide:['chm'],dir:[-.2,.4,1],focus:['obut','av']},
  {n:'Graft to the annulus',t:'With a valve inside, a modified Bentall. With the native leaflets resuspended inside, a David. A scalloped graft sewn to the sinus edges is a Yacoub.',sel:'odac',show:['odac','lm','rca','lad','cx','mv','av'],hide:['chm'],dir:[-.2,.4,1],focus:['odac','obut']},
  {n:'Reimplant the buttons',t:'Left first, then the right with the heart partly filled to judge its height.',sel:'obut',show:['odac','obut','lm','rca','lad','cx','mv','rvin','rvap','lv1','lv7','arch'],hide:['chm'],dir:[-.1,.35,1],focus:['odac','obut']}]},
 {n:'Coronary bypass',d:'LIMA to LAD, veins to OM and PDA',g:'op',s:[
  {n:'Targets',t:'Mid LAD, first good obtuse marginal, posterior descending.',sel:'ladm',hot:['om','pda'],show:ALLH,hide:HH,dir:[.45,.1,1],focus:['heart','aao']},
  {n:'LIMA bed',t:'About 1–2 cm from the sternal edge, on the front of transversus thoracis. The phrenic nerve is close at the top.',sel:'ima',show:['ima','itv','tth','ribs','ccar','ster','phr','clav','lsa'],ghost:['ribs','ccar','ster'],dir:[.25,.05,-1],focus:['ima','ster']},
  {n:'Cannulate and clamp',t:'Aortic cannula high on the ascending aorta, clamp below it, cardioplegia into the root.',sel:'baor',hot:['bcla','bcar'],show:[...ALLH,'baor','bcla','bcar','bivc'],hide:HH,dir:[-.1,.35,1],focus:['heart','arch']},
  {n:'Vein to PDA',t:'Lift the apex. The posterior descending lies beside the middle cardiac vein.',sel:'gsvr',show:[...ALLH,'gsvr','gana'],hide:HH,dir:[-.35,-.75,.6],focus:['heart']},
  {n:'Vein to obtuse marginal',t:'Lies over the pulmonary trunk, away from the appendage.',sel:'gsvo',show:[...ALLH,'gsvo','gsvr','gana'],hide:HH,dir:[1,.25,.5],focus:['heart','aao']},
  {n:'LIMA to LAD',t:'Last distal. No tension with the lung inflated, and no twist.',sel:'glim',show:[...ALLH,'glim','gsvo','gsvr','gana'],hide:HH,dir:[.5,.15,1],focus:['heart','arch']},
  {n:'Proximal ends',t:'On the ascending aorta, measured with the heart full.',sel:'gana',show:[...ALLH,'glim','gsvo','gsvr','gana'],hide:HH,dir:[0,.6,1],focus:['aao','heart']}]},
 {mm:[2258],n:'Mitral repair',d:'Atriotomy, neochordae, ring',g:'op',s:[
  {n:'Left atriotomy',t:'Develop the interatrial groove, then open in front of the right pulmonary veins.',sel:'oatr',show:[...ALLH,'oatr'],hide:HH,dir:[-1,.1,.1],focus:['ias','lab','rab']},
  {n:'Name the scallops',t:'From the atrium, P1 is on your left beside the lateral commissure and P3 on your right, by the AV node.',sel:'p2',v:'Mitral, from left atrium'},
  {n:'Neochordae',t:'From each papillary muscle to its own half of the free edge.',sel:'onec',show:['mv','onec','alpm','pmpm','lv4','lv5','lv6','lv10','lv11','lv12','lv1','lv7'],hide:['chm'],ghost:['lv4','lv5','lv6','lv10','lv11','lv12','lv1','lv7'],dir:[-.55,.5,-.65],focus:['mv','alpm','pmpm']},
  {n:'Ring',t:'Stitches follow the hinge. Test with saline, then check for SAM on TOE.',sel:'obnd',show:['mv','obnd','onec','av','cx','cs','gcv','his','avn','trigr','trigl','lm'],hide:['chm'],dir:'mitral',focus:['mv','obnd']},
  {n:'What the ring can catch',t:'Circumflex laterally, coronary sinus behind, AV node medially, aortic leaflets in front.',sel:'cx',hot:['cs','avn','his','lcc','ncc'],show:['mv','obnd','av','cx','cs','gcv','his','avn','trigr','trigl','lm'],hide:['chm'],dir:'mitral',focus:['mv','obnd']}]},
 {n:'Atrial fibrillation surgery',d:'Box, isthmus lines, appendage',g:'op',s:[
  {n:'Triggers',t:'Muscle sleeves in the pulmonary veins. The posterior wall lies between them, on the oesophagus.',sel:'lab',plain:1,show:['lab','laa','lspv','lipv','rspv','ripv','eso','cs','gcv','marsh'],ghost:['eso'],dir:[0,.1,-1],focus:['lab','laa']},
  {n:'Box and mitral line',t:'Around all four veins, then down to the mitral annulus. The circumflex and coronary sinus lie beneath the last part, so cryotherapy is often used there.',sel:'obox',show:['lab','laa','lspv','lipv','rspv','ripv','obox','cs','cx','annm'],ghost:['lab'],dir:[0,.1,-1],focus:['lab','laa']},
  {n:'Ligament of Marshall',t:'Between the appendage and the left veins. Divided to complete isolation.',sel:'marsh',show:['heart','lspv','lipv','rspv','ripv','pt','aao'],hide:HH,dir:[1,.2,-.6],focus:['lab','laa']},
  {n:'Cavotricuspid line',t:'Tricuspid hinge to IVC, through the thin floor of the right atrium.',sel:'octi',show:['octi','rab','svcj','ivcj','ias','tv','koch','cs','eust','theb'],ghost:['rab'],dir:'tricuspid',focus:['tv','ivcj']},
  {n:'Appendage clip',t:'Flush with the base, clear of the circumflex.',sel:'ocli',show:[...ALLH,'ocli'],hide:HH,dir:[1,.45,.45],focus:['laa','lab']}]},
 {n:'Bypass set-up',d:'Cannulae, cardioplegia, vent and clamp',g:'op',s:[['Aortic cannula','Distal ascending aorta, after epiaortic scanning if the wall is suspect.','baor'],['SVC cannula','Above the junction, clear of the sinus node.','bsvc'],['IVC cannula','Low on the lateral right atrium.','bivc'],['Retrograde','Into the coronary sinus. Hold sinus pressure at 30–50 mmHg.','bret'],['LV vent','Right superior pulmonary vein, across the mitral valve.','bven'],['Clamp','Between the cardioplegia needle and the arterial cannula.','bcla'],['Antegrade','Root pressure 60–100 mmHg. Not if the aortic valve leaks badly.','bcar']].map(([n,t,sel],i,a)=>({n,t,sel,show:[...ALLH,...a.slice(0,i+1).map(x=>x[2])],hide:HH,ghost:i==3||i==4?WALLS:[],dir:[-.25,.3,1],focus:['heart','arch']}))},
 lob('Right upper lobectomy','Anterior VATS order','R','rul',['rs1','rs2','rs3'],[
  ['Superior vein','Open the pleura behind the phrenic nerve. Take the upper tributaries and leave the middle lobe vein.','rspv',['rs1v','rs2v','rs3v']],
  ['Truncus anterior','Directly behind the vein. It leaves the main artery behind the SVC, more central than expected.','ta',['ta','rs1a','rs3a']],
  ['Posterior ascending artery','One in over three quarters of people, none in 9%, sometimes shared with the superior segment. Find it before stapling the fissure.','rs2a',['rs2a']],
  ['Upper lobe bronchus','Clear the 11R sump node from the crotch, then staple with the lung inflated once to prove the middle and lower lobes.','rulb',['rulb','rs1b','rs2b','rs3b'],RP_]],
  'Check middle lobe rotation and fix it to the lower lobe if it is mobile. Complete stations 4R, 7 and 10.'),
 lob('Right middle lobectomy','Vein, bronchus, artery','R','rml',['rs4','rs5'],[
  ['Middle lobe vein','Lowest tributary of the superior vein.','rspv',['rs4v','rs5v']],
  ['Middle lobe bronchus','Behind the vein, leaving the front of the bronchus intermedius.','bi',['rs4b','rs5b']],
  ['Middle lobe arteries','One in about 45% and two in almost half. They leave the interlobar artery opposite the superior segment branch.','rpai',['rs4a','rs5a']]],
  'Upper and lower lobes expand to fill the space. A space problem is unusual.'),
 lob('Right lower lobectomy','Ligament, vein, artery, bronchus','R','rll',['rs6','rs7','rs8','rs9','rs10'],[
  ['Inferior ligament','Divide up to the inferior vein, sampling station 9.','iplg',[],RP_,['iplg','n9']],
  ['Inferior vein','Well separated from its neighbours. Check the superior vein is separate.','ripv',['ripv','rs6v','rs7v','rs8v','rs9v','rs10v'],RP_],
  ['Superior segment artery','Single in almost 70%, double in 11%, and shared with an upper lobe branch in 9%.','rs6a',['rs6a']],
  ['Basal arteries','Divide below the middle lobe branch.','rs8a',['rs7a','rs8a','rs9a','rs10a']],
  ['Lower lobe bronchus','Oblique, or superior segment and basal trunk separately, so the middle lobe orifice stays open. Chest Surgery takes it before the artery.','rllb',['rllb','rs6b','rs7b','rs8b','rs9b','rs10b'],RP_]],
  'Inflate to confirm the middle lobe bronchus is not narrowed.'),
 lob('Left upper lobectomy','The variable arteries','L','lul',['ls1','ls2','ls3','ls4','ls5'],[
  ['Superior vein','First structure from the front. Prove there is a separate inferior vein: up to a quarter join inside the pericardium.','lspv',['ls1v','ls2v','ls3v','ls4v','ls5v']],
  ['Anterior and apical arteries','Short and broad, hidden by the vein. The commonest place to bleed.','ls3a',['ls1a','ls3a']],
  ['Posterior arteries','Around the curve of the artery into the fissure. One to several.','lpai',['ls2a'],LP_],
  ['Lingular arteries','Usually beyond the superior segment branch. From the basal trunk in 10–13%, so look before dividing below.','ls4a',['ls4a','ls5a'],LP_],
  ['Upper lobe bronchus','Lifted off the artery, which curves over and behind it. Key Questions Thoracic divides it straight after the vein, before the arteries.','lulb',['lulb','ls1b','ls2b','ls3b','ls4b','ls5b']]],
  'Nodes at 5, 6 and 7. The recurrent nerve is under the arch beside the ligamentum.'),
 lob('Left lower lobectomy','Two arteries, one vein','L','lll',['ls6','ls78','ls9','ls10'],[
  ['Inferior ligament','Divide to the inferior vein. Feel for an aberrant systemic artery.','iplg',[],LP_,['iplg','n9']],
  ['Inferior vein','Confirm the superior vein first.','lipv',['lipv','ls6v','ls78v','ls9v','ls10v'],LP_],
  ['Superior segment artery','Often above the lingular branch.','ls6a',['ls6a']],
  ['Basal trunk','Below the lingular arteries.','ls9a',['ls78a','ls9a','ls10a']],
  ['Lower lobe bronchus','Flush with the carina between upper and lower lobes.','lllb',['lllb','ls6b','ls78b','ls9b','ls10b'],LP_]],
  'The lingula and upper division expand into the space.'),
 (()=>{const L=lob('Right S6 segmentectomy','Superior segment of the lower lobe','R','rs6',['rs6'],[
  ['Superior segment artery','In the fissure, at the back of the interlobar artery. Usually single.','rs6a',['rs6a'],[-1,.1,-.3]],
  ['Superior segment bronchus','Directly behind the artery, opposite the middle lobe orifice. Clamp and inflate to confirm before dividing.','rs6b',['rs6b'],RP_],
  ['Superior segment vein','Highest tributary of the inferior vein, with three branches. The classic operation keeps the lowest, on the plane.','rs6v',['rs6v'],RP_]],'');
  const e=L.s[L.s.length-1];Object.assign(e,{n:'Intersegmental plane',t:'Found by inflation or intravenous indocyanine green. Basal segments stay.',sel:'rs10',show:[...e.show.filter(k=>!['rul','rml','rll'].includes(k)),'rs7','rs8','rs9','rs10','rml'],ghost:['rml'],plain:1,focus:['rll'],dir:RP_});return L})()
];
// ---------- steps written from the MMCTS films' text (own words, own models)
{const TH=['thy','thyv','lbcv','rbcv','svc','arch','bca','lcca','aao','pt','phr','ima','itv','peri','n5','n6','vag','lpa'],UP=['tr','eso','azy','arch','dta','lsa','bca','rsa','lcca','rcca','svc','rln','vag','tdu','rmb','lmb'],
 MR=['rab','lab','oatr'],LV_=['alpm','pmpm','oe2l','oe2e','obnd','av'],AN=['aao','pt','aotr','aotl','aotn','av','lm','lad','cx','rca'];
ops.push(
 {n:'Edge-to-edge mitral repair',d:'Two orifices, and where the stitch belongs',g:'op',mm:[2258],s:[
  {n:'Two sets of chordae',t:'Both papillary muscles send chordae to A2 and P2. The posteromedial muscle spreads its chordae wider.',sel:'chm',hot:['alpm','pmpm'],show:['mv','alpm','pmpm','av','obnd'],hide:['obnd'],dir:[.9,.3,.8],focus:['mv','alpm','pmpm']},
  {n:'The anatomical middle',t:'Where the two sets of chordae meet. It lies nearer the anterolateral commissure than the geometric centre. Test there first with a stay stitch.',sel:'p2',hot:['a2'],show:['mv','av','cs','cx'],hide:['chm'],dir:'mitral',focus:['mv']},
  {n:'The stitch',t:'Through A2 and P2, about 0.5–1 cm from the free edge. Deeper on the posterior side carries the closure line back, away from the outflow.',sel:'oe2e',show:['oe2l','oe2e','annm','av','cs','cx'],dir:'mitral',focus:['oe2l']},
  {n:'Two equal orifices',t:'Measure each and add them. Together they should exceed 2.5 cm². A small valve to begin with is the main reason not to do this.',sel:'oe2l',plain:1,show:['oe2l','oe2e','annm','alpm','pmpm'],dir:'mitral',focus:['oe2l']},
  {n:'Ring',t:'Sized by the distance between the trigones and the area of the anterior leaflet.',sel:'obnd',show:['oe2l','oe2e','obnd','av','trigl','trigr','cx','cs'],dir:'mitral',focus:['obnd']}]},
 {n:'Konno, step by step',d:'Anterior enlargement and its conduction risk',g:'op',mm:[1291],s:[
  rootS('Aim the aortotomy','Slanting toward the right–left commissure. Pass a probe into the right coronary ostium so its position is known.','oaot',{add:['rca','pv','rvout'],ghost:['rvout'],dir:[-.1,.6,1]}),
  rootS('Open the right ventricle','A slanting cut just below the pulmonary valve, under vision, so the cusps are spared.','pv',{add:['rvout','rca','lad','conus'],ghost:[],dir:[.1,.4,1],focus:['rvout','pv','aotr']}),
  rootS('Cut the septum','Close to the commissure, then leftward. The bundle is on the other side, under the right–non commissure.','okon',{add:['his','lbb','rbb','lv2','lv8','sep'],ghost:['lv2','lv8'],dir:[-.15,.55,1]}),
  rootS('Stop at the septal branch','When a septal artery shows, mark it. The patch stitches pass here.','sep',{add:['okon','lv2','lv8','lad','rvout'],ghost:['lv2','lv8','rvout'],dir:[.1,.5,1]}),
  rootS('One patch, two jobs','The upper part widens the root, the lower part closes the septum. The valve sits where they meet. A second patch closes the right ventricle.','okon',{add:['ov27','rvout'],ghost:['rvout',...SIN],dir:[-.15,.6,1]})]},
 {n:'Left main from the right sinus: repair',d:'Slit, intramural course and the new ostium',g:'op',mm:[973],s:[
  {n:'Looks normal outside',t:'The artery leaves the aortic wall opposite the left sinus, so the outside gives no clue.',sel:'vlmi',show:['vlmi',...AN],hide:['lm','pt'],dir:[1,.3,.45],focus:['vlmi','aotr','aotl']},
  {n:'Slit in the right sinus',t:'The opening is in the right sinus near the right–left commissure. The first part runs inside the aortic wall.',sel:'vlmi',hot:[],show:['vlmi',...AN],hide:['lm','pt','aao','ncc','rcc','lcc'],ghost:SIN,dir:[.1,.75,1],focus:['vlmi','aotr','aotl']},
  {n:'Separate the roots',t:'Free the pulmonary root from the aorta down to the annulus. For a left main this usually means dividing the pulmonary trunk. For a right coronary it does not.',sel:'pt',show:['vlmi',...AN,'rvout'],hide:['lm'],dir:[.4,.45,1],focus:['pt','aotr','aotl']},
  {n:'New ostium',t:'Cut down the left sinus and along the left main until the two cuts meet, then widen with a patch. The intramural part is left in place and bypassed.',sel:'aotl',show:['vlmi',...AN],hide:['lm','pt','lcc','rcc','ncc'],dir:[.8,.4,.5],focus:['aotl','vlmi']},
  {n:'Or unroof',t:'Remove the wall shared with the aorta. When it lies below the junction the commissure hangs on it and must be kept.',sel:'vlmi',show:['vlmi',...AN],hide:['lm','pt'],ghost:SIN,dir:'aortic',focus:['aotr','aotl','aotn']}]},
 {n:'Thymectomy from the left',d:'Order of dissection, seen from the front and left',g:'op',mm:[617],s:[
  {n:'Pericardiophrenic fat',t:'Start low, at the angle between pericardium and diaphragm, and work up in front of the phrenic nerve.',sel:'phr',show:[...TH,'dia'],hide:['n5','n6'],dir:[1,.05,.7],focus:['peri','thy']},
  {n:'Window at the top',t:'Between the internal thoracic vessels in front and the phrenic nerve behind.',sel:'ima',hot:['phr'],show:TH,hide:['n5','n6'],dir:[1,.15,.6],focus:['thy','arch']},
  {n:'Off the pericardium',t:'Lift both lower horns from below upward. Then clear the fat in front of the aortopulmonary window.',sel:'thy',hot:['n5'],show:TH,dir:[.6,.1,1],focus:['thy','n5']},
  {n:'Upper horns',t:'Draw them down out of the neck. The left brachiocephalic vein crosses behind and is easy to tear.',sel:'lbcv',show:TH,ghost:['thy'],hide:['n5','n6'],dir:[.15,.35,1],focus:['thy','lbcv']},
  {n:'Thymic veins',t:'Last. They run from the back of the gland to the front of the brachiocephalic vein. Clip before cutting.',sel:'thyv',show:TH,ghost:['thy'],hide:['n5','n6','ima','itv'],dir:[.3,.1,1],focus:['lbcv','thyv']}]},
 {n:'Nodes along the recurrent nerves',d:'Upper mediastinum, seen from the right',g:'op',mm:[2276],s:[
  {n:'Arch of the azygos',t:'Divide it to open the upper compartment. The right bronchial artery is close, and the thoracic duct crosses to the left behind.',sel:'azy',hot:['tdu'],show:UP,dir:[-1,.1,-.45],focus:['arch','rmb','lsa']},
  {n:'Right recurrent nerve',t:'Follow the right vagus up to the subclavian artery, where the nerve turns back round it. Stay on the vessel and pull tissue away from the nerve.',sel:'rln',hot:['rsa'],show:[...UP,'n2'],hide:['azy','svc','n2'],dir:[-1,.25,.2],focus:['rsa','tr']},
  {n:'Left recurrent nerve',t:'Behind and to the left of the trachea, inside a double layer between the oesophagus, arch and left subclavian artery. Roll the trachea forward to see it.',sel:'rln',hot:['arch','lsa'],show:UP,hide:['azy','svc'],ghost:['tr','eso'],dir:[-.9,.15,-.5],focus:['arch','tr','lsa']},
  {n:'What comes out',t:'Nodes from the arch up to the inferior thyroid vein on both sides, and those in the angle of the left main bronchus.',sel:'n4',hot:['n2'],show:[...UP,'n2','n4','n7'],hide:['svc'],dir:[-.6,.15,-1],focus:['n2','n4','tr']}]});
const S10=lob('Right S10 segmentectomy, from behind','For a segment that never faces the fissure','R','rs10',['rs10'],[
  ['Basal vein','Divide the ligament and follow the inferior vein outward. The branch for S10, often shared with V7b, is the first thing met.','rs10v',['rs10v'],RP_,['iplg','rs9v','rs6v']],
  ['Bronchus','Behind the superior basal vein. Find where B9 and B10 part before stapling.','rs10b',['rs10b'],RP_,['rs9b','rs9v']],
  ['Artery','On the far side of the bronchus. Open the plane between S6 and S10 from the back until it can be encircled.','rs10a',['rs10a'],RP_,['rs9a','rs6a','rs9v']]],'');
Object.assign(S10.s[3],{n:'Intersegmental planes',t:'S9 first, then S6. The superior basal vein runs on the plane and stays.',sel:'rs9v',plain:0,show:[...S10.s[3].show.filter(k=>!['rul','rml','rll'].includes(k)),'rs6','rs7','rs8','rs9','rs9v'],hide:S10.s[3].hide.filter(k=>k!='rs9v'),ghost:['rs9'],focus:['rll'],dir:RP_});S10.mm=[1960];
const UD=lob('Left upper division, from behind','S1–3 with the lingula kept','L','lul',['ls1','ls2','ls3'],[
  ['Posterior artery','Open the pleura behind the hilum straight on to the artery. The posterior branch proves the plane. Open the fissure on top of it.','ls2a',['ls2a'],LP_,['ls4a']],
  ['Stop at the lingula','Follow the artery forward until the lingular branch. Tell it from the basal branches before anything is divided.','ls4a',[],LP_,['ls4a','ls5a']],
  ['Apical and anterior arteries','Over the top of the hilum. The anterior branch is deep, partly hidden by the main artery.','ls3a',['ls1a','ls3a'],[.6,.7,-.5]],
  ['Vein','Free its upper border from above, with the phrenic nerve in view. From below the lingular vein comes first and is kept.','ls3v',['ls1v','ls2v','ls3v'],[1,.35,.5],['ls4v']],
  ['Upper division bronchus','From back to front, away from an artery that is already free.','ls3b',['ls1b','ls2b','ls3b'],LP_,['ls4b','ls5b']]],'');
Object.assign(UD.s[5],{n:'Lingula stays',t:'With its own vein, artery and bronchus. The plane is divided last, from back to front.',sel:'ls4',show:[...UD.s[5].show.filter(k=>k!='lul'),'ls4','ls5','ls4v','ls4a','ls4b'],plain:1,focus:['lll','ls4','ls5']});UD.mm=[1824];
ops.push(S10,UD);}
// ---------- variants
const HH_=[...INNER,'cond','valves'];
const SEP=['ias','lab','svcj','ivcj','rab','raa','koch','cs','fossa','limbus','annt','stl','eust','svc','ivc','avn','his'],SG=['rab','raa','svcj','ivcj','svc','ivc'];
const a_=(n,t,sel,add=[])=>({n,t,sel,show:[...SEP,sel,...add],ghost:SG,dir:'tricuspid',focus:['ias','koch',sel,'svcj','ivcj']});
const VS=['lv2','lv3','lv8','lv9','lv14','lv17','memb','av','pv','stl','atl','ptl','annt','smt','svcr','modb','his','rbb','avn','rvin','rvap','rvout','rab'],v_=(n,t,sel)=>({n,t,sel,show:[...VS,sel],ghost:['rvin','rvap','rvout','atl','ptl','stl','rab','pv','svcr'],dir:[-.7,.12,1],focus:['lv2','lv3','lv8','lv9','pv','av']});
export const variants=[
 {n:'Atrial septal defects',d:'Five types, only one in the true septum',g:'var',s:[
  a_('Secundum','A hole in the floor of the oval fossa, the only common defect of the true septum.','asds'),
  a_('Ostium primum','At the atrioventricular junction, with a common junction and an abnormal left valve. Conduction runs along its lower rim.','asdp',['mv']),
  a_('Superior sinus venosus','Above the fossa, with the SVC overriding. Look for right upper veins entering the SVC.','asdv',['vpap','rspv']),
  a_('Inferior sinus venosus','At the mouth of the IVC, below the fossa.','asdi'),
  a_('Coronary sinus','The wall between coronary sinus and left atrium is missing, usually with a left SVC.','asdc',['vlsv'])].map((q,i)=>i==4?{...q,ghost:[...SG,'lab','ias'],dir:[-.25,-.35,-1],focus:['lab','cs']}:q)},
 {n:'Ventricular septal defects',d:'Seen from the right ventricle, with conduction',g:'var',s:[
  v_('Perimembranous','Bordered by continuity between aortic and tricuspid valves. The bundle runs on the lower back rim.','vsdp'),
  v_('Inlet muscular','A bar of muscle separates it from the tricuspid hinge. The bundle passes in front, the reverse of the last one.','vsdi'),
  v_('Trabecular muscular','Muscle all round, sometimes several openings.','vsdm'),
  v_('Outlet, as in tetralogy','Between the limbs of the septomarginal trabeculation, beneath an overriding aorta.','vsdo'),
  v_('Doubly committed','Both arterial valves form its roof. Closed through the pulmonary trunk.','vsdd')]},
 {n:'Coronary anomalies',d:'Which course is dangerous',g:'var',s:[
  {n:'Retroaortic circumflex',t:'The commonest anomaly. Benign, but directly beneath annular stitches and root enlargement.',sel:'vcx',show:['vcx','aao','av','mv','lm','lad','rca','om','lab'],hide:['chm'],ghost:['lab','aot'],dir:[-.1,.55,-1],focus:['av','vcx','mv']},
  {n:'Interarterial right coronary',t:'From the left sinus, between the great arteries. Linked to exertional sudden death.',sel:'vrca',show:['vrca','aao','av','pt','pv','lm','lad','rcam','rcad','rvout'],ghost:['pt','rvout','aot','pv'],dir:[.1,1,.6],focus:['av','pv','vrca']},
  {n:'Left coronary from the pulmonary trunk',t:'Flow reverses as pulmonary pressure falls. The infant ventricle becomes ischaemic.',sel:'valc',show:['valc','aao','av','pt','pv','lm','lad','cx','rca','lv1','lv7','laa'],ghost:['laa','pt','pv'],dir:[.8,.6,.6],focus:['lm','pt','av']},
  {n:'Coronary fistula',t:'A wide, winding right coronary that opens into the right ventricle.',sel:'vfis',show:['vfis','aao','av','pt','lm','lad','cx',...WALLS],ghost:['rvin','rvap','rvout','raa'],dir:[-.45,.05,1],focus:['vfis','av','rvap']},
  {n:'Myocardial bridge',t:'Muscle over the mid LAD. The artery narrows in systole and disappears from the surface at operation.',sel:'vbrg',show:['vbrg',...HEART,...GV],hide:HH_,dir:[.75,.15,1],focus:['ladp','ladm','ladd']},
  {n:'Sinus node artery from the circumflex',t:'Crosses the roof of the left atrium, where a box lesion or an extended septal incision will cut it.',sel:'vsnc',show:['vsnc','lm','cx','ladp','san','bach','lab','laa','rab','raa','svcj','av','aao'],ghost:['aao','bach'],dir:[.05,1,-.25],focus:['lab','san','vsnc']},
  {n:'Lateral sinus node artery',t:'Leaves the right coronary late and climbs over the appendage, in the line of a standard atriotomy.',sel:'vsnr',show:['vsnr','rca','san','rab','raa','svcj','ivcj','svc','ivc','aao','rvout','rvin','rvap'],dir:[-1,.2,.45],focus:['raa','svcj','rcap']}]},
 {n:'Left main from the right sinus',d:'Four courses, one dangerous',g:'var',s:[
  ['Interarterial','Between aorta and pulmonary trunk. The malignant course, linked to sudden death on exertion.','vlmi',[.25,.8,.75],['pt','rvout','aot','pv']],
  ['Septal','Through the muscle under the RV outflow. Benign, but in the way of a Ross harvest or Konno incision.','vlms',[.2,.35,1],['pt','rvout','aot','pv','lv1','lv7','lv2','lv8']],
  ['Anterior','Across the front of the RV outflow. Benign until someone opens the infundibulum.','vlmp',[.1,.12,1],['aot','pt','pv']],
  ['Retroaortic','Behind the root, in the transverse sinus. Benign, but beneath posterior annular stitches.','vlmr',[-.1,.6,-1],['aot','lab']]].map(([n,t,sel,dir,ghost])=>({n,t,sel,show:[sel,'aao','av','pt','pv','rca','ladm','ladd','cx','rvout','lv1','lv7',...(sel=='vlmr'?['lab','mv','ladp']:sel=='vlmi'?['ladp']:['lv2','lv8'])],hide:sel=='vlmr'?['pt','pv','rvout','lv1','lv7','chm']:[],ghost,dir,focus:['av','pv',sel]}))},
 {n:'Arch and aorta',d:'Bovine trunk, aberrant subclavian, coarctation, duct',g:'var',s:[
  {n:'Common trunk',t:'Brachiocephalic and left carotid together. One clamp stops both carotids.',sel:'vbov',show:['vbov','aao','arch','dta','bca','rcca','rsa','lsa','tr','pt'],dir:[.1,.25,1],focus:['arch','bca','vbov']},
  {n:'Aberrant right subclavian',t:'Last branch, behind the oesophagus. The right recurrent nerve no longer has an artery to hook round.',sel:'vars',show:['vars','aao','arch','dta','rcca','lcca','lsa','tr','eso'],ghost:['eso'],dir:[-.25,.25,-1],focus:['arch','vars']},
  {n:'Left vertebral from the arch',t:'Between left carotid and subclavian. Easy to cover or divide without noticing.',sel:'vlva',show:['vlva','aao','arch','dta','bca','rcca','rsa','lcca','lsa','tr'],dir:[.8,.25,.7],focus:['arch','vlva']},
  {n:'Coarctation',t:'Shelf opposite the ligament, with dilatation beyond.',sel:'vcoa',show:['vcoa','aao','bca','lcca','lsa','la_','pt','lpa','rln','vag'],dir:[1,.2,.35],focus:['vcoa']},
  {n:'Patent duct',t:'The recurrent nerve curves round it. See the arch, duct and pulmonary artery separately before clipping.',sel:'vpda',show:['vpda','aao','arch','dta','lsa','lcca','pt','lpa','rln','vag','phr'],dir:[1,.25,.5],focus:['vpda','arch']}]},
 {n:'Venous variants',d:'Left SVC, anomalous vein, common trunk',g:'var',s:[
  {n:'Persistent left SVC',t:'Runs in front of the hilum to the coronary sinus. Suspect it when the sinus is large on TOE.',sel:'vlsv',show:[...ALLH,'vlsv','lbcv','phr'],hide:HH,dir:[1,.15,.5],focus:['heart','arch']},
  {n:'Right upper vein to SVC',t:'Usually with a superior sinus venosus defect. Check it before right lung resection.',sel:'vpap',show:['vpap','svc','azy','rpa','ta','rspv','ripv','rab','raa','svcj','ivcj','lab','rs1v','rs2v','rs3v','aao'],dir:[-1,.2,.3],focus:['svc','rspv']},
  {n:'Common left trunk',t:'One vessel at the pericardium. Firing across it takes out the whole lung.',sel:'vlct',show:['vlct','lspv','lipv','lab','laa','lmb','lulb','lllb','lpa','lpai','ls4v','ls6v'],hide:[],dir:[.7,.1,-1],focus:['vlct','lspv','lipv']}]},
 {n:'Airway, lung and outflow',d:'Tracheal bronchus, bicuspid valve, shelf, sequestration',g:'var',s:[
  {n:'Tracheal bronchus',t:'Above the carina on the right. Easily blocked by a tube.',sel:'vtbr',show:['vtbr','air','azy','svc','@R'],hide:['lar'],ghost:['svc'],dir:[-.3,.1,1],focus:['tr','rulb']},
  {n:'Bicuspid valve',t:'The raphe marks the missing right–left commissure. Measure the ascending aorta as well as the valve.',sel:'vrap',show:['vrap','av','aotr','aotl','aotn','lm','rca'],hide:['anna','stj','trirl','triln','trirn'],ghost:['aotr','aotl','aotn'],dir:'aortic',focus:['av']},
  {n:'Subaortic shelf',t:'A fibrous ridge just below the valve. It starts over the penetrating bundle and the left bundle runs beneath it.',sel:'vshf',show:['vshf','heart','aao','his','lbb'],hide:['cond','crista','limbus','fossa','koch','todaro'],cut:'lax',focus:['vshf','av','aml','lv2']},
  {n:'Ectopic thymus',t:'Islands of thymus from the thyroid to the diaphragm. Radical thymectomy takes the fat that holds them.',sel:'vthx',show:['vthx','thy','peri','aao','arch','bca','lcca','lsa','rcca','rsa','lbcv','rbcv','svc','phr','rln','vag','tr','lar'],ghost:['peri','thy'],dir:[.15,.1,1],focus:['vthx']},
  {n:'Sequestration',t:'Lung fed by its own artery from the aorta. Find that artery before anything else.',sel:'vseq',show:['vseq','dta','lll','lul','iplg','dia','spine','eso'],ghost:['lll','lul','dia'],dir:[.6,.1,-1],focus:['vseq','dta']}]},
 {n:'Vascular rings and slings',d:'What wraps trachea and oesophagus',g:'var',s:[
  {n:'Double arch, from the front',t:'The ascending aorta splits. One arch passes each side of the trachea.',sel:'vdba',show:['vdba','aao','arch','dta','lcca','lsa','pt','lpa','rpa','tr','rmb','lmb','voes'],ghost:['pt','rpa','lpa'],dir:[-.2,.25,1],focus:['arch','vdba']},
  {n:'Double arch, from behind',t:'The right arch passes behind the oesophagus and joins the left. The ring is complete.',sel:'vdba',show:['vdba','arch','dta','lcca','lsa','la_','tr','rmb','lmb','voes','rln'],dir:[-.35,.35,-1],focus:['arch','vdba']},
  {n:'Right arch, aberrant left subclavian',t:'The arch crosses the right main bronchus. The left subclavian leaves last and runs behind the oesophagus.',sel:'vkom',show:['vrta','tr','rmb','lmb','voes','pt','lpa','rpa'],ghost:['pt','rpa'],dir:[.25,.3,-1],focus:['vkom','vkli']},
  {n:'The left ligament',t:'From Kommerell’s diverticulum to the left pulmonary artery. This closes the ring and is what the surgeon divides.',sel:'vkli',show:['vrta','tr','rmb','lmb','voes','pt','lpa','rpa'],ghost:['pt'],dir:[1,.2,-.1],focus:['vkli','vkom','lmb']},
  {n:'Left pulmonary artery sling',t:'The only one that runs between the trachea and oesophagus. Look for complete tracheal rings.',sel:'vslg',show:['vslg','rpa','pt','tr','rmb','lmb','bi','rulb','voes'],hide:[],ghost:['voes','pt'],dir:[-.25,.3,-1],focus:['vslg','rmb']},
  {n:'Aberrant right subclavian',t:'Last branch of a normal left arch. It dents the oesophagus from behind but does not close a ring.',sel:'vars',show:['vars','aao','arch','dta','rcca','lcca','lsa','tr','voes'],dir:[-.25,.25,-1],focus:['arch','vars']}]},
 {n:'More aortic anomalies',d:'Interruption, window, Abbott’s artery, sinus rupture',g:'var',s:[
  {n:'Interrupted arch, type B',t:'Nothing joins left carotid to left subclavian. The duct feeds the lower body.',sel:'vind',show:['vint','bca','rcca','rsa','pt','rpa','dta','tr'],ghost:['tr'],dir:[.85,.2,.7],focus:['vint','pt']},
  {n:'Aortopulmonary window',t:'A hole between the two great arteries, above two separate valves.',sel:'vapw',show:['vapw','aao','arch','pt','rpa','lpa','av','pv','lm','rca','lad'],ghost:['aao','pt'],dir:[.2,.35,1],focus:['aao','pt']},
  {n:'Abbott’s artery',t:'Leaves the back of the aorta just above a coarctation. Look before passing a clamp behind.',sel:'vabb',show:['vabb','vcoa','aao','lcca','lsa','ica','spine','eso'],ghost:['spine'],dir:[-.3,.3,-1],focus:['vcoa','vabb']},
  {n:'Right pulmonary artery from the aorta',t:'The right lung is fed at aortic pressure. The left artery comes from the pulmonary trunk as usual.',sel:'vrpx',show:['vrpx','aao','arch','pt','lpa','ta','rpai','av','pv','svc'],ghost:['svc'],dir:[-.35,.35,-1],focus:['vrpx','aao']},
  {n:'Aorta to left ventricle tunnel',t:'Runs outside the leaflet hinge. The valve itself is close to normal.',sel:'vtun',show:['vtun','av','aot','lm','rca','lad','aml','lv2','lv3','memb'],ghost:['aotr','aotl','aotn','aot','lv2'],dir:[.35,.35,1],focus:['av','vtun']},
  {n:'Aortopulmonary collaterals',t:'Winding arteries from the descending aorta to the lungs. Seen from behind.',sel:'vmap',show:['vmap','dta','arch','aao','tr','rmb','lmb','bi','lllb','lulb','eso','rul','rll','lul','lll'],ghost:['rul','rll','lul','lll','eso'],dir:[-.05,.15,-1],focus:['vmap']},
  {n:'Ruptured sinus of Valsalva',t:'A windsock from the right sinus into the right ventricular outflow.',sel:'vwnd',show:['vwnd','av','aot','lm','rca','rvout','svcr','pv','memb'],ghost:['rvout','pv'],dir:[-.45,.45,1],focus:['vwnd','av']}]},
 {n:'Transposition and common trunk',d:'Great arteries from the wrong ventricle, or as one',g:'var',s:[
  {n:'Transposition, from the front',t:'The aorta is in front, from the right ventricle. The pulmonary trunk is behind, from the left.',sel:'vtgx',show:['vtga','arch','bca','lcca','lsa','rpa','lpa','rvin','rvap','rvout','lv1','lv7','lv13','lv6','lv12','ladm','ladd','rcam','rcad','raa','rab','laa'],dir:[.25,.25,1],focus:['vtga','rvout']},
  {n:'Coronaries in transposition',t:'They leave the two sinuses that face the pulmonary trunk. Seen from above and to the left.',sel:'vtgc',show:['vtga','rpa','lpa','lad','cx','rca','rvout','lv1','laa'],ghost:['vtgx','laa','rpa','lpa'],dir:[.5,.9,.45],focus:['vtgc','av']},
  {n:'Common arterial trunk',t:'One vessel and one valve over a septal defect. In type I a short pulmonary trunk leaves its left back wall.',sel:'vtrx',show:['vtru','arch','bca','lcca','lsa','rpa','lpa','lm','rcap','rvin','rvap','lv1','lv2','lv7','lv8','raa','laa','vsdo'],ghost:['raa'],dir:[.55,.3,1],focus:['vtru','lm']},
  {n:'Trunk, from behind',t:'The left coronary opening is near the pulmonary segment and easily hurt when that is cut away.',sel:'vtrp',show:['vtru','arch','rpa','lpa','lm','cx','lad','rcap'],dir:[.7,.35,-.8],focus:['vtru','lm']}]},
 {n:'Pulmonary venous anomalies',d:'TAPVC, scimitar vein, cor triatriatum',g:'var',s:[
  {n:'Supracardiac TAPVC, from behind',t:'All four veins meet behind the left atrium without entering it.',sel:'vtpv',show:['vtpv','lab','laa','rab','svcj','ivcj','svc','ivc','lv1','lv4','lv5','lv6','aao','arch','dta','lbcv','rbcv'],ghost:['dta','arch'],dir:[.15,.15,-1],focus:['vtpv','lab']},
  {n:'The vertical vein',t:'Climbs in front of the left hilum to the left brachiocephalic vein, then the blood returns by the SVC.',sel:'vtpv',show:['vtpv',...HEART,'svc','lbcv','rbcv','aao','arch','pt','lpa','ivc'],hide:HH_,dir:[.7,.15,1],focus:['heart','lbcv']},
  {n:'Scimitar vein',t:'Curves down beside the right atrium to the IVC. Look for arteries from the aorta to the same lung.',sel:'vsci',show:['vsci','rab','raa','svcj','ivcj','svc','ivc','lab','rvin','rvap','rvout','rul','rml','rll','dia','aao'],ghost:['rul','rml','rll','dia'],dir:[-.55,.1,1],focus:['vsci','rab']},
  {n:'Cor triatriatum',t:'A perforated sheet between the veins and the mitral valve. The appendage is on the valve side.',sel:'vtri',show:['vtri','mv','lab','laa','lspv','lipv','rspv','ripv','ias','lv1','lv4','lv5','lv6'],hide:['chm'],cut:'a4c',focus:['lab']},
  {n:'Supramitral ring',t:'A shelf just above the hinge of the mitral valve, below the mouth of the appendage.',sel:'vsmr',show:['vsmr','mv','lab','laa','lspv','lipv','rspv','ripv','ias','lv1','lv4','lv5','lv6'],hide:['chm'],cut:'a4c',focus:['lab']}]}
];
ops.push({n:'Single-ventricle palliation',d:'Shunt, Glenn and Fontan connections',g:'op',s:[
  {n:'Modified Blalock–Taussig shunt',t:'From the innominate artery to the right pulmonary artery, medial to the SVC. Nerves lie beside the upper end.',sel:'obts',show:['obts','aao','arch','bca','rcca','rsa','lcca','lsa','pt','rpa','lpa','ta','svc','rbcv','lbcv','tr','rmb','rln','phr'],ghost:['svc','rbcv','lbcv'],dir:[-1,.25,.5],focus:['obts']},
  {n:'Bidirectional Glenn',t:'SVC joined to the right pulmonary artery, the atrial end closed below it.',sel:'ogln',show:['ogln','aao','arch','pt','rpa','lpa','ta','rbcv','lbcv','rab','raa','svcj','ivcj','ivc','rspv','ripv','rvout','rvin','san'],ghost:['aao','arch'],dir:[-.55,.2,1],focus:['ogln','rpa','raa']},
  {n:'Extracardiac Fontan',t:'The IVC now runs outside the atrium to the same artery. No systemic venous blood passes through the heart except from the coronary sinus.',sel:'ofon',show:['ofon','ogln','aao','arch','pt','rpa','lpa','ta','rbcv','lbcv','rab','raa','svcj','ivcj','ivc','rspv','ripv','rvout','rvin','rvap','phr'],ghost:['aao','arch'],dir:[-1,.15,.75],focus:['ofon','ogln']}]},
 {n:'Needle routes',d:'Transseptal puncture and pericardiocentesis',g:'op',s:[
  {n:'Transseptal puncture',t:'Up the IVC and through the floor of the oval fossa. In front is the aorta, above and behind is folded wall that leads outside the heart.',sel:'onts',show:['onts',...SEP,'av','aot','crista'],hide:['avn','his','stl'],ghost:[...SG,'lab'],dir:'tricuspid',focus:['ias','onts','ivcj']},
  {n:'Pericardiocentesis',t:'From beside the xiphoid toward the left shoulder, or in from the apex. The liver lies under the first route and the lung edge near the second.',sel:'onpc',show:['onpc','peri','ribs','ccar','ster','dia',...WALLS],ghost:['ribs','ccar','ster','dia','peri'],dir:[.35,.0,1],focus:['peri','ster']}]});
const CX=['ra','la','rv','lv',...GV,'air','azy','dia'],cxr=(n,t,sel,o={})=>({n,t,sel,show:[...WALLS,...GV,'tr','rmb','lmb','azy','dia','ribs','clav'],ghost:['ribs','clav','dia'],dir:[0,0,1],focus:['heart','lsa','svc'],...o});
const ctS=['ribs','ccar','ster','spine','clav','scap','heart',...GV,'air','azy','hazy','eso','ima','itv','dia','tdu'],ct=(y,n,t,sel)=>({n,t,sel,cut:'ax',y,show:ctS,hide:['cond','lar','koch','todaro'],focus:['heart','arch','spine']});
const NK=['ribs','clav','ster','spine','sca','subc','lsa','rsa','lcca','rcca','bca','tct','vert','axa','bplx','phr','vag','sym','stel','ansa','scv2','ijv','axv','rbcv','lbcv','tr','eso','ltn'],nk=(n,t,sel,hide,dir,ghost=[],focus=['bplx','sca'])=>({n,t,sel,show:NK,hide:['bpuX',...hide],ghost:['clav','subc',...ghost],dir,focus});
const DP=['dia','dhia','ivc','eso','dta','vag','phr','spine','oepx'],dp=(n,t,sel,dir,o={})=>({n,t,sel,show:DP,hide:['iphr'],dir,focus:['dia'],...o});
tours.push(
 {n:'Heart borders on a chest film',d:'What makes each edge of the shadow',s:[
  cxr('Right: SVC','The upper right edge is the SVC, with the right brachiocephalic vein above it. The small knob in the angle beside the trachea is the azygos arch joining it.','svc'),
  cxr('Right: atrium','The lower right curve is the right atrium. The right ventricle makes no edge on a frontal film.','ra'),
  cxr('Left: aortic knob','The arch as it turns back, below the left subclavian artery.','arch'),
  cxr('Left: aortopulmonary window','A hollow between arch and pulmonary trunk. Nodes, a mass or a wide pulmonary artery fill it.','la_',{ghost:['ribs','clav','dia','pt']}),
  cxr('Left: pulmonary trunk','The first bulge below the hollow.','pt'),
  cxr('Left: atrial appendage','A short, flat stretch. It bulges when the left atrium enlarges.','laa'),
  cxr('Left: ventricle','The long lower curve down to the apex.','lv12',{sel:'lv'}),
  cxr('Lateral film','Right ventricle in front against the sternum. Left atrium behind, against the oesophagus. IVC at the lower back edge.','rv',{dir:[1,0,0],show:[...WALLS,...GV,'tr','lmb','eso','dia','ster','spine'],ghost:['dia','ster','spine']})]},
 {n:'CT levels',d:'Seven axial cuts, seen from the feet',s:[
  ct(1406,'Branches of the arch','Brachiocephalic, left carotid and left subclavian arteries around the trachea, with the brachiocephalic veins in front.','tr'),
  ct(1385,'Aortic arch','The arch runs back and to the left beside the trachea. SVC on the right.','arch'),
  ct(1370,'Aortopulmonary window','Ascending and descending aorta with fat between. The azygos arch joins the SVC near this level.','azy'),
  ct(1351,'Pulmonary bifurcation','The right pulmonary artery passes behind the ascending aorta and SVC.','rpa'),
  ct(1324,'Aortic root and left atrium','The root sits in the centre. Left atrium behind it, right appendage and outflow tract in front.','av'),
  ct(1298,'Four chambers','Right ventricle in front, left atrium just before the oesophagus and descending aorta.','mv'),
  ct(1262,'Caval opening','IVC in the diaphragm, oesophagus moving forward and left, aorta beside the spine.','ivc')]},
 {n:'Thoracic inlet',d:'Scalenes, plexus and stellate ganglion',s:[
  nk('Two gaps','The vein passes in front of the anterior scalene. The artery and plexus pass behind it.','sca',['eso','vag','sym','stel','ansa'],[.45,.3,1]),
  nk('Phrenic nerve','Runs down the front of the anterior scalene. Find it before cutting the muscle.','phr',['eso','vag','sym','stel','ansa','scv2','ijv','axv','rbcv','lbcv','bpu','clav','subc'],[.3,.2,1]),
  nk('Upper and middle trunks','C5, C6 and C7. High and lateral, above most apical tumours.','bpu',['scv2','ijv','axv','rbcv','lbcv','eso','vag','clav','subc'],[.55,.3,.9]),
  nk('Lower trunk','C8 above and T1 below the neck of the first rib. An apical tumour reaches these first.','bplw',['scv2','ijv','axv','rbcv','lbcv','eso','vag','clav','subc','sca'],[.6,.35,.9]),
  nk('Stellate ganglion','On the neck of the first rib, behind the subclavian and vertebral arteries. Injury gives Horner’s syndrome.','stel',['scv2','ijv','axv','rbcv','lbcv','clav','subc','sca','bpu','ster'],[.35,.3,1],['tr','eso','lcca','rcca','ribs'],['stel','ansa']),
  nk('Ansa subclavia','A sympathetic loop in front of the subclavian artery.','ansa',['scv2','ijv','axv','rbcv','lbcv','clav','subc','sca','bpu','ster','bplw'],[.35,.35,1],['tr','eso','ribs'],['stel','ansa'])]},
 {n:'Diaphragm and lower oesophagus',d:'Openings, nerve branches and safe cuts',s:[
  dp('Openings from above','IVC in the central tendon in front and right. Oesophagus behind it in muscle. Aorta last, against the spine.','hooe',[-.02,1,.12],{hide:['iphr','phbr','diac','phr','vag','oepx','spine'],focus:['dia']}),
  dp('Phrenic branches','Each nerve divides near its entry and spreads outward.','phbr',[.02,1,.3],{hide:['iphr','diac','spine']}),
  dp('Safe incision','Cut round the edge and the main branches are spared. A cut out from the centre paralyses what lies beyond.','diac',[.02,1,.3],{hide:['iphr','spine'],plain:1}),
  dp('Arteries beneath','The inferior phrenic arteries spread on the underside.','iphr',[.05,-1,.35],{hide:['phbr','diac','spine','phr']}),
  dp('Oesophageal plexus','Both vagus nerves break up on the oesophagus below the lung roots.','oepx',[-.55,.1,-1],{show:['eso','vag','oepx','dta','azy','lab','lmb','rmb','tr','dia','hooe'],hide:[],ghost:['lab','dia','dta'],focus:['oepx']}),
  dp('Vagal trunks at the hiatus','Anterior trunk mainly from the left nerve, posterior mainly from the right.','vag',[.6,.15,1],{show:['eso','vag','oepx','dta','dia','hooe'],hide:[],ghost:['dia'],focus:['hooe','oepx']})]},
 {n:'Arrhythmia circuits',d:'Where the wave runs and where it is cut',s:[
  {n:'Typical flutter',t:'LAO view. Down the terminal crest, across the isthmus, up the septum: counter-clockwise from here.',sel:'flut',show:['flut','crista','rab','raa','svcj','ivcj','ias','cs','annt','stl','fossa','eust'],ghost:['rab','raa','svcj','ivcj','ias'],dir:[.72,.12,.68],focus:['flut','ivcj']},
  {n:'The isthmus line',t:'One line from the tricuspid hinge to the IVC stops it. The right coronary lies just outside.',sel:'octi',show:['octi','flut','rab','raa','svcj','ivcj','ias','cs','annt','stl','rca','eust'],ghost:['rab','raa','svcj','ivcj','ias'],dir:[.72,.12,.68],focus:['flut','ivcj']},
  {n:'Left-sided pathways',t:'Anywhere along the mural hinge, reached from the coronary sinus side or across the septum.',sel:'apwl',show:['apwl','mv','cs','gcv','cx','lab','lv4','lv5','lv6','lv1','trigr','trigl','av'],hide:['chm'],ghost:['lab','lv4','lv5','lv6','lv1'],dir:[.6,.35,-1],focus:['mv','apwl']},
  {n:'Right-sided pathways',t:'Along the free-wall tricuspid hinge, next to the right coronary artery.',sel:'apwr',show:['apwr','tv','rca','rab','raa','rvin','cs'],hide:['cht'],ghost:['rab','raa','rvin'],dir:[-1,.05,.55],focus:['tv','apwr']},
  {n:'Paraseptal pathways',t:'In the fat between the coronary sinus and central fibrous body, closest to the node.',sel:'apws',show:['apws','avn','his','avna','cs','koch','annt','stl','ias','rab'],ghost:['rab','ias'],dir:'tricuspid',focus:['apws','avn','cs']},
  {n:'Line of the axis',t:'Join the apex of Koch’s triangle to the medial papillary muscle. The bundle passes close to this line.',sel:'axln',show:['axln','koch','avn','his','rbb','spmr','smt','modb','memb','annt','stl','lv2','lv3','lv8','lv9','cs'],ghost:['stl','lv2','lv3','lv8','lv9','memb','smt'],dir:[-.8,.3,.6],focus:['axln','koch']}]},
 {n:'Aortic root in layers',d:'Three rings, one crown and the curtain',s:[
  {n:'The crown',t:'The leaflets hang from a crown-shaped line, not a ring.',sel:'crown',show:['crown','av','lm','rca','memb'],hide:['anna','stj','vaj','curt'],ghost:['aotr','aotl','aotn','rcc','lcc','ncc'],dir:[.25,.4,1],focus:['crown']},
  {n:'Basal ring',t:'The plane through the three lowest points. The size on a report is this one.',sel:'anna',show:['crown','anna','av'],hide:['stj','vaj','curt'],ghost:['aotr','aotl','aotn','rcc','lcc','ncc'],dir:[.25,.25,1],focus:['crown']},
  {n:'Where muscle meets aorta',t:'Higher than the basal ring, most of all at the right–left commissure. It stops the outer dissection for a reimplantation.',sel:'vaj',show:['crown','anna','vaj','av'],hide:['stj','curt'],ghost:['aotr','aotl','aotn','rcc','lcc','ncc'],dir:[.35,.2,1],focus:['crown']},
  {n:'Aortic–mitral curtain',t:'Where no muscle exists, fibrous tissue runs on into the anterior mitral leaflet.',sel:'curt',show:['curt','crown','anna','vaj','av','aml','trigr','trigl'],hide:['stj'],ghost:['aotr','aotl','aotn','rcc','lcc','ncc'],dir:[.35,.35,-1],focus:['av','curt']}]},
 {n:'Pericardial reflections',d:'The two sleeves and the sinuses between',s:[
  {n:'Arterial sleeve',t:'One sleeve round aorta and pulmonary trunk together.',sel:'pref',show:['pref',...WALLS,'aao','arch','pt','svc','ivc','lspv','lipv','rspv','ripv'],ghost:['arch'],dir:[.2,.45,1],focus:['heart','aao']},
  {n:'Venous sleeve',t:'A folded line round the caval and pulmonary veins. The pocket inside the fold is the oblique sinus.',sel:'pref',show:['pref',...WALLS,'aao','pt','svc','ivc','lspv','lipv','rspv','ripv','osin'],ghost:['osin'],dir:[.1,.1,-1],focus:['heart','aao']}]}
);
for(const t of tours)for(const q of t.s)if(q.hide)q.hide=q.hide.filter(k=>k!='bpuX');
tours.unshift(...ops,...variants);
// ---------- where the text was checked
export const REF={
 W:['Wilcox',"Wilcox\u2019s Surgical Anatomy of the Heart, 4th ed. Anderson, Spicer, Hlavacek, Cook, Backer. Cambridge, 2013"],
 K:['Key Questions','Key Questions in Cardiac Surgery. Moorjani, Viola, Ohri. tfm Publishing'],
 N:['Nesbitt','Thoracic Surgical Oncology: Exposures and Techniques. Nesbitt, Wind. Lippincott Williams & Wilkins, 2003'],
 T:['Key Questions, Thoracic','Key Questions in Thoracic Surgery. Moorjani, Viola, Walker. tfm Publishing, 2016'],
 H:['Khonsari','Khonsari\u2019s Cardiac Surgery: Safeguards and Pitfalls in Operative Technique. Ardehali, Chen'],
 R:['Raja','Cardiac Surgery: A Complete Guide. Raja (ed). Springer, 2020'],
 G:['Cath Handbook','The Cardiac Catheterization Handbook, 5th ed, 2011'],
 C:['Chest Surgery','Chest Surgery, Springer Surgery Atlas Series. Dienemann, Hoffmann, Detterbeck, 2015'],
 B:['Bojar','Manual of Perioperative Care in Adult Cardiac Surgery, 6th ed. Bojar'],
 A:['Color Atlas','Color Atlas of Congenital Heart Surgery, 2nd ed'],
 M:['Recent Advances','Cardiac Surgery: Recent Advances and Techniques. Moorjani, Ohri, Wechsler'],
 I:['Kirklin/Barratt-Boyes','Kirklin/Barratt-Boyes Cardiac Surgery, 4th ed. Kouchoukos, Blackstone, Hanley, Kirklin. Elsevier, 2013'],
 Z:['Key Questions, Congenital','Key Questions in Congenital Cardiac Surgery. Moorjani, Viola, Caldarone. tfm Publishing, 2022'],
 L:['Shields','General Thoracic Surgery, 7th ed. Shields, LoCicero, Reed, Feins. Lippincott Williams & Wilkins, 2009'],
 O:['Operative Thoracic Surgery','Operative Thoracic Surgery, 5th ed. Kaiser, Jamieson'],
 V:['VATS atlas','Atlas of Minimally Invasive Thoracic Surgery (VATS). McKenna, Mahtabifard, Swanson. Elsevier, 2011'],
 J:['Master Techniques','Master Techniques in Surgery: Thoracic Surgery. Mathisen, Morse'],
 P:['Complications','Complications in Cardiothoracic Surgery, 2nd ed. Little, Merrill. Wiley'],
 U:['Trauma Surgery','Trauma Surgery, Volume 2: Thoracic and Abdominal Trauma. Di Saverio et al. Springer'],
 E:['Netter','Atlas of Human Anatomy, 7th ed. Netter. Elsevier']};
const pmc=n=>`https://pmc.ncbi.nlm.nih.gov/articles/${n}/`;
export const WEB={
 axis:['Conduction axis dimensions, histological series',pmc('PMC8576516')],sanode:['StatPearls, sinus node artery (NBK541008)','https://www.ncbi.nlm.nih.gov/books/NBK541008/'],domct:['Coronary dominance and variants on CT, 543 patients','https://doi.org/10.1007/s00330-007-0821-9'],
 archm:['Aortic arch branching, meta-analysis','https://pubmed.ncbi.nlm.nih.gov/28865978/'],adam:['Artery of Adamkiewicz, meta-analysis',pmc('PMC6620248')],pvv:['Pulmonary vein variants on CT',pmc('PMC4715466')],ling:['Mediastinal lingular artery on CT',pmc('PMC8522199')],lula:['Left upper lobe arteries on CT, J Clin Med 15(5):1724','https://www.mdpi.com/2077-0383/15/5/1724'],
 cxa:['Circumflex to mitral annulus distance, Frontiers 2023;10:1183182',''],rcaann:['Right coronary to tricuspid annulus distance','https://doi.org/10.1007/s11748-021-01680-8'],trach:['Tracheal anatomy review',pmc('PMC5900092')],duct:['StatPearls, thoracic duct',''],nodal:['IASLC node map, RadioGraphics 34(6)',pmc('PMC4367620')],
 coran:['Coronary anomalies review, Diagnostics 14(13):1458','https://www.mdpi.com/2075-4418/14/13/1458'],cxan:['Anomalous circumflex at angiography',pmc('PMC3718591')],interart:['Anomalous coronary course, CT series',pmc('PMC11524620')],esc24:['ESC 2024 and EACTS/STS 2024 aortic guidelines',''],
 are:['Aortic root enlargement techniques, review',pmc('PMC11148763')],yang:['Y-incision technique and results',pmc('PMC11148751')],ross:['Ross procedure technique',pmc('PMC8691921')]};
for(const k in MM)WEB['mm'+k]=['MMCTS: '+MM[k],'https://mmcts.org/tutorial/'+k];
// ---- module ad
{const doi=x=>'https://doi.org/'+x,pm=x=>'https://pmc.ncbi.nlm.nih.gov/articles/'+x+'/';
WEB.adkaw=['His bundle and membranous septum, 105 hearts (Kawashima, via JACC 2018)',doi('10.1016/j.jacc.2018.06.017')];
WEB.adms=['Membranous septum depth on CT before TAVI, 272 patients, 2022',pm('PMC9725046')];
WEB.adcoh=['Coronary height and obstruction in TAVI, CT, 2023',pm('PMC9991077')];
WEB.adann=['Aortic annulus through the cycle, CT, 507 patients, 2016','https://pubmed.ncbi.nlm.nih.gov/26239964/'];
WEB.adpsa=['Pseudoaneurysm of the aortic–mitral curtain, review, 2017',pm('PMC6058760')];
WEB.adsan=['Sinus node artery meta-analysis, 21,455 hearts (Vikse 2016)',pm('PMC4743947')];
const CU=['rcc','lcc','ncc'],SK=['memb','his','lbb'],RN=['lm','rca','lad','cx',...SK],SI=['aotr','aotl','aotn'],SW=['lv2','lv3','lv8','lv9'],HB=['heart','aao'],PVn=['lspv','lipv','rspv','ripv'],AR=[-.25,.5,1];
const s_=(n,t,sel,show,dir,o={})=>({n,t,sel,show,dir,plain:1,...o}),T=(n,d,s,g='op')=>tours.push({n,d,g,s});
// ---------- root
const vs=(n,t,sel,add,dir,o={})=>s_(n,t,sel,[...RN,'mv',sel,...add],dir,{hide:['chm'],focus:['adrim'],...o});
T('Valve-sparing root: David','Reimplantation, row by row',[
 vs('Cut the root back','Sinuses gone, both ostia on buttons. What stays is a rim along the hinges and three posts.','adrim',CU,[.1,.6,1]),
 vs('How deep to go','Down to the line where muscle meets aorta. Muscle stops you earliest at the right–left commissure. Free the outflow of the right ventricle and the band to the pulmonary trunk.','vaj',['crown','trigl','trigr',...CU],[.75,.35,.8],{hot:['vaj'],focus:['crown']}),
 vs('First row','Under the nadirs in one plane, inside to outside. It climbs at two commissures: right–non for the bundle, right–left for muscle.','adro1',['adrim',...CU],[-.75,.1,.65],{hot:['his','memb']}),
 vs('Seat the graft','The collar goes below every hinge. The posts are pulled up inside.','addav',['adrim','adro1'],[-.2,.4,1],{focus:['addav']}),
 vs('Set the posts high','Just under the sinotubular junction of the graft. A post fixed low lets the leaflets sag.','adrim',['addav','adro2',...CU],[-.1,1,.35],{ghost:['addav'],hot:['adro2']}),
 vs('Second row','Along the hinges, up and down each post. This one has to be watertight.','adro2',['adrim',...CU],[-.4,.45,.9]),
 vs('Measure','Effective height above 8 mm, all three leaflets level, then a water test before the coronaries go on.','adhts',['adrim','rcc','lcc'],[-.3,.3,1],{hide:['chm','rca','lm','lad','cx'],ghost:['rcc','lcc','adrim'],hot:['adhts']}),
 vs('Buttons','Left in the middle of its sinus. Right as far forward as the commissure allows and just under the junction, best judged after the distal join.','obut',['addav'],[-.1,.4,1],{focus:['addav']})]);
T('Valve-sparing root: Yacoub, and Cabrol','Remodelling, an outside ring, and ostia that will not reach',[
 vs('Three tongues','The tube is cut into three flaps. Each fits one sinus, down to the rim.','adyac',['adrim','obut'],[-.1,.45,1],{focus:['adyac']}),
 vs('Annulus left free','No fabric below the hinges. The annulus moves naturally, and can stretch.','adyac',['adrim',...CU],[.15,-.45,.9],{focus:['adrim']}),
 vs('Add an outside ring','A strip below the hinges, five sixths of the way round. The gap spares the septum with the bundle.','adstr',['adrim',...CU],[-1,-.1,.35],{hot:['his','memb']}),
 vs('Cabrol tube','For ostia held out to the side. One tube feeds both and draws from the front of the graft.','adcab',['odac'],[-.05,.45,1],{focus:['odac','adcab']})]);
// ---------- aortic valve
const aw=(n,t,sel,add,dir,o={})=>s_(n,t,sel,[...RN,'mv',sel,...add],dir,{hide:['chm'],focus:[...SI,...CU,'adstl'],...o});
T('Aortic valve replacement','Excision, calcium and the clock of hazards',[
 aw('The valve','Stiff leaflets with open commissures: degenerative, not rheumatic.','adstl',['adcal',...SI],'aortic',{hot:['adcal']}),
 aw('Calcium','Thickest at the right–non commissure. From there it can reach the membranous septum.','adcal',['adstl'],[-.7,.35,.7],{hot:['memb']}),
 aw('Cut in this order','Start in the middle of the right leaflet, go left, then back round the non-coronary. Leave the left–non commissure to last and take it from both sides, because the wall is easiest to pierce there.','triln',[...SI,'adstl'],'aortic',{hot:['triln'],plain:0}),
 aw('3 to 5 o’clock: the bundle','Read the clock with the right–left commissure as 12, which is on the right of this picture. Shallow bites on either side of the right–non commissure.','adhz1',['adhz2','adhz3','crown'],'aortic',{hot:['his'],focus:['crown']}),
 aw('6 to 9 o’clock: the mitral leaflet','Fibrous curtain, no muscle and no coronary. This is the part opened for a larger valve, and a deep stitch can catch the leaflet.','adhz2',['adhz1','adhz3','curt','crown'],[-.55,1,-.35],{hot:['curt'],focus:['crown','curt']}),
 aw('The coronary openings','Left above 9 to 10 o’clock, right above 2 to 3.','adhz3',['adhz1','adhz2','crown'],[.1,.6,1],{focus:['crown']}),
 aw('Stitches','On the hinge line, shallow at the right–non commissure.','adans',SI,'aortic',{focus:[...SI,'adans']}),
 aw('Seat the valve','Struts at the commissures. If a proper size will not go in, see the root enlargement tours.','ov21',['adans',...SI],'aortic',{ghost:SI})]);
T('Transcatheter aortic valve: what CT measures','Plane, membranous septum, coronaries, route',[
 aw('Basal plane','Joins the three lowest hinge points. Its area sizes the valve and is about 8% larger in systole.','anna',[...CU,'adhts'],[-.35,-.55,.8],{hot:['anna'],plain:0,show:['lm','lad','cx',...SK,'mv','anna',...CU],focus:['rcc','ncc','lcc','anna']}),
 aw('Membranous septum','From the plane to its lower edge. The bundle surfaces there. Shallowest toward the right coronary side.','admsl',[...CU],[-.95,.2,.6],{hot:['memb','his'],focus:['admsl','anna','rcc','ncc'],show:[...RN,'admsl','anna','rcc','ncc']}),
 aw('Coronary height','From the plane to the lower lip of each opening. The old leaflet will be folded up against it.','adcoh',[...SI],[-.2,.35,1],{ghost:SI,hot:['anna'],focus:SI}),
 aw('The valve in place','Frame across the plane. Pressure below falls on the septum.','adtvf',['adtvl','admsl'],[-.7,.25,.8],{focus:['adtvf'],hot:['his','lbb']}),
 aw('Skirt and leaflets','Tissue leaflets inside the frame.','adtvl',['adtvf'],[-.2,1,.4],{focus:['adtvf']}),
 s_('Transfemoral route','Femoral, iliac, aorta, arch, valve.','adtfp',['adtfp','adilf','aao','arch','dta','bca','lcca','lsa'],[-.2,.1,1],{ghost:['aao','arch','dta','adilf'],focus:['aao','arch','dta']}),
 s_('Iliac arteries','The narrowest and most bent part of the route.','adilf',['adilf','adtfp'],[-.15,.1,1],{focus:['adilf']})]);
// ---------- cardiomyopathy
T('Obstructive cardiomyopathy and septal myectomy','Bulge, leaflet, cuts and trough',[
 s_('The bulge','Thick muscle just below the right coronary leaflet. Long-axis cut.','adsep',[...HB,'adsep'],0,{hide:['cond'],cut:'lax',focus:['lv2','lv3','aotr','aml','adsep']}),
 s_('The leaflet moves in','The spare length of the anterior leaflet bends into the stream and touches the septum. The gap behind leaks.','adsam',['adsep','adsam','pml','annm',...SW,...CU,'aotr','aotl','aotn','curt'],[.95,.2,-.5],{ghost:['aotr','aotl','aotn'],focus:['adsep','adsam','rcc']}),
 s_('Seen from the ventricle','Slack chordae come forward with it.','adsac',['adsep','adsam','adsac','alpm','pmpm','pml','annm',...CU],[.9,.15,.1],{focus:['adsep','adsam']}),
 s_('First cuts','Through the aortic valve. One cut under the right nadir, one as far left as the mitral valve allows, joined across the top.','admy1',['adsep','admy1',...SW,...CU,...SK,'aotn','trigl','trigr'],[.6,.75,-.75],{hide:['ncc'],hot:['his','lbb'],focus:['adsep']}),
 s_('Stay left of the bundle','The bundle is under the right–non commissure, to the right of the first cut.','his',['adsep','admy1',...SW,...SK,'aotr','anna'],[.55,.5,-1],{hot:['lbb','memb'],plain:0,focus:['adsep','memb']}),
 s_('Third cut','Toward the anterolateral papillary muscle when the bulge runs on to the free wall.','admy4',['adsep','admy1','admy4',...SW,'alpm','rcc','lcc'],[.45,.6,-1],{focus:['adsep']}),
 s_('Take the block','Down to the base of the papillary muscles, past the point of contact.','adblk',['adse2','adblk',...SW,'rcc','lcc',...SK],[.6,.75,-.75],{focus:['adse2','adblk']}),
 s_('The trough','The outflow is wide and the leaflet falls back. Look for a septal defect and a slack right leaflet.','adse2',['adse2',...SW,'rcc','lcc','aml',...SK],[.6,.75,-.75],{focus:['adse2']})]);
T('Cardiomyopathy: other causes of obstruction','Septal artery, papillary muscles, cords and the apex',[
 s_('First septal artery','Enters the bulge from the front. The target of alcohol ablation.','sep',['adsep','sep','lad','lm','lv2','lv8',...CU],[.55,.35,1],{ghost:['lv2','lv8'],plain:0,focus:['adsep','sep']}),
 s_('Muscle into the leaflet','An extra head runs straight into the anterior leaflet and holds it in the outflow.','adapm',['adsep','adsam','adapm','alpm','pmpm','pml',...CU],[.8,.2,-.7],{focus:['adsep','adsam','adapm']}),
 s_('Cords to the septum','They pull the valve forward. Cut at the same operation.','adaco',['adsep','adsam','adapm','adaco','alpm','pmpm',...CU],[.75,.35,-.75],{focus:['adsep','adsam','adapm']}),
 s_('Midventricular form','Septum against papillary muscles. The mitral leaflets are not involved.','admiv',[...HB,'admiv'],0,{hide:['cond'],cut:'a4c',focus:['heart']}),
 s_('Through the apex','To the left of the anterior descending and parallel to it.','adapi',[...HB,'pt','adapi'],[.75,-.05,1],{hide:[...INNER,'cond','valves'],focus:['lv17','lv14','lv13']})],'var');
// ---------- endocarditis
const ie=(n,t,sel,add,dir,o={})=>s_(n,t,sel,['av','mv',...RN,sel,...add],dir,{hide:['chm'],focus:['av',sel],...o});
T('Root abscess: where it goes','Four sites, and what each one opens',[
 ie('Vegetations','Under the aortic leaflets, with a drop lesion on the mitral leaflet below.','adveg',[],[.35,-.75,-.55],{focus:['rcc','ncc','lcc','adveg']}),
 ie('Membranous septum','Into the right atrium above the tricuspid hinge, or the right ventricle below it. The bundle lies in the floor.','adab1',['tv','koch','cs'],[-1,.35,.45],{hide:['chm','cht'],hot:['his']}),
 ie('Aortic–mitral curtain','Into the left atrium or up into the transverse sinus. The two valves come apart.','adab2',['curt','trigl','trigr'],[-.1,.55,-1]),
 ie('Below the left coronary','Outward between the root and the pulmonary infundibulum. The left main is just above.','adab3',['pt'],[.75,.55,.75],{ghost:['pt'],hot:['lm']}),
 ie('Below the right sinus','Through the septal crest into the right ventricular outflow.','adab4',['rvout','lv2'],[-.35,.45,1],{hide:['chm','rca'],ghost:['rvout','lv2']}),
 ie('Pseudoaneurysm of the curtain','A sac behind the root, over the roof of the left atrium. It swells in systole.','adpsa',['lab','aotl','aotn'],[.05,.75,-1],{ghost:['lab'],focus:['av','adpsa']}),
 ie('Mitral ring abscess','Under the posterior hinge, in the groove with the circumflex and coronary sinus.','admab',['cs','gcv'],'mitral',{focus:['annm','admab']})],'var');
T('Rebuilding the root and curtain','Homograft and the Commando operation',[
 s_('What has gone','Aortic valve, curtain and anterior mitral leaflet have been cut out. The trigones mark the ends of the gap.','trigl',['trigl','trigr','pml','annm','lm','rca','lad','cx','his','memb','obut'],[-.1,.6,-1],{hot:['trigr'],plain:0,focus:['annm','obut','trigl']}),
 s_('Homograft','The donor leaflet fills the mitral side. The root is sewn inside the outflow.','adhom',['adhom','pml','annm','lm','rca','lad','cx','his'],[-.55,.25,-1],{focus:['adhom','annm']}),
 s_('Commando: mitral prosthesis','Fixed to the posterior annulus first. In front it has nothing to hold it yet.','admpr',['admpr','admpl','annm','lm','rca','cx','lad','trigl','trigr'],[-.1,.6,-1],{focus:['admpr','lm']}),
 s_('New curtain','Joined to the front of the mitral ring and to both trigones, then up into the aortotomy.','adcup',['admpr','admpl','adcup','annm','lm','rca','cx','lad'],[-.1,.6,-1],{focus:['admpr','adcup']}),
 s_('Aortic prosthesis','Held by the native annulus in front and the patch behind.','ov21',['admpr','admpl','adcup','ov21','lm','rca','cx','lad','his'],[-.55,.55,-.9],{focus:['admpr','adcup','ov21']}),
 s_('Close the dome','A second patch covers the hole in the roof of the left atrium.','adrfp',['admpr','adcup','adrfp','ov21','lab','laa','rspv','lspv','svc','lm'],[-.15,1,-.6],{ghost:['lab'],focus:['adrfp','adcup','ov21']}),
 s_('Posterior annulus','For a ring abscess: a strip from ventricle to atrium across the empty bed.','admpt',['admpt','admab','aml','annm','cx','cs','gcv'],'mitral',{focus:['annm','admpt']}),
 s_('Mitral leaflets','A tissue valve seen from the atrium.','admpl',['admpr','admpl','cx','cs','av'],'mitral',{focus:['admpr']})]);
// ---------- mitral
const mv=(n,t,sel,add,o={})=>s_(n,t,sel,[sel,'annm',...add],'mitral',{focus:['annm'],...o});
T('Mitral prolapse: triangular resection','Flail scallop, wedge and commissural stitch',[
 mv('Flail P2','Seen from the atrium, with the lateral commissure on the left. The middle scallop turns up in systole.','adp2f',['adp2c','aml','alpm','pmpm']),
 s_('Broken chordae','The scallop above the plane of the annulus, with torn ends. Its neighbours still hold.','adp2c',['adp2f','adp2c','aml','annm','alpm','pmpm'],[-.35,.15,-1],{focus:['adp2f','annm']}),
 mv('Triangular cut','Base on the edge, point short of the annulus.','adtrl',['adp2f','aml']),
 mv('Closed','The scallop is narrower and flat. No annular stitches.','adtrs',['aml','pml','cx','cs']),
 mv('Commissural closure','One or two stitches beside the posteromedial commissure.','adcms',['aml','pml','avn','his','cs'])]);
T('Mitral prolapse: sliding repair','Quadrangular resection for a tall leaflet',[
 mv('Quadrangular cut','For a tall, wide scallop. Down to the annulus, then along the base on both sides.','adqul',['adp2f','aml']),
 mv('Slide and close','P1 and P3 meet in the middle and are sewn back to the annulus.','adsls',['adslr','adslc','aml','cx','cs']),
 mv('Shorter leaflet','Less height from hinge to edge, so the closure line stays back from the outflow.','adslr',['aml','adslc','adsls','av'],{hot:['adsls']}),
 s_('Chordae kept','P1 and P3 bring their own chordae to the middle.','adslc',['adslr','adslc','adsls','aml','annm'],[.75,-.45,.35],{hot:['adslc'],focus:['adslr','adslc']})]);
T('Calcified annulus and replacement','What the calcium holds together',[
 mv('The bar','In the posterior annulus, between leaflet and groove.','admac',['aml','pml','cx','cs','gcv'],{focus:['admac','annm']}),
 mv('Its neighbours','Circumflex on the lateral side, coronary sinus medially and behind.','cx',['admac','aml','pml','cs','gcv','om','rca'],{plain:0,hot:['cs'],focus:['admac','cx']}),
 mv('Tear of the groove','After too much debridement or too large a valve. The split opens outside the heart, with the circumflex in its edge.','adavt',['aml','cx','cs','gcv'],{focus:['annm','adavt']}),
 s_('Keep the chordae','Anterior leaflet divided into buttons, each moved to its own side. Posterior leaflet left alone.','adbta',['adbta','adbtc','admpr','admpl','pml','alpm','pmpm'],[-.8,.25,-.6],{focus:['admpr','pml']}),
 s_('Annulus tied to papillary muscles','This is what preserves the ventricle.','adbtc',['adbta','adbtc','pml','alpm','pmpm','annm'],[-.9,.15,-.45],{focus:['adbta','pml']})]);
T('Rheumatic mitral valve','Fusion above and below',[
 mv('The funnel','Both commissures fused. A slit is all that opens.','adrhe',['adrhc'],{focus:['adrhe']}),
 s_('Below the leaflets','Thick, short chordae. The papillary heads almost touch the leaflets.','adrhc',['adrhe','adrhc','alpm','pmpm','annm'],[-.8,.05,-.7],{focus:['adrhe']}),
 mv('Commissurotomy','Outward along each fused commissure, stopping 2 mm from the annulus.','adcml',['adrhe'],{focus:['adrhe']})],'var');
const RAv=['rab','raa','svcj','ivcj'],apx=(n,t,sel,show,dir,o)=>s_(n,t,sel,[sel,...show],dir,o);
T('Ways into the left atrium','Groove, septum, superior septum, dome',[
 apx('Interatrial groove','Behind the groove, in front of the right veins. Stop short of the back of the superior vena cava.','oatr',['heart',...GV],[-1,.15,-.05],{hide:HH,focus:['ias','lab','rab']}),
 apx('Transseptal','Right atrium opened, then the back edge of the oval fossa.','adtsa',['ra','ias','svc','ivc','cs','avn','his','stl','annt'],[-1,.15,.55],{ghost:RAv,focus:['ias','rab']}),
 apx('What lies in front','Aortic root above, mitral annulus and node below. Extend downward, not forward.','fossa',['ias','adtsa','koch','avn','his','cs','av','annm','annt'],'tricuspid',{ghost:['ias'],plain:0,hot:['avn','annm'],focus:['ias','av']}),
 apx('Superior septal','From the atriotomy, up beside the appendage and across the dome.','adssa',['heart','svc','ivc','aao','pt','sana'],[-.7,.85,.45],{hide:[...INNER,'cond','valves'],hot:['sana'],focus:['raa','svcj','lab']}),
 apx('The artery it cuts','The sinus node artery climbs between aorta and superior vena cava, across the line.','sana',['adssa','san','rcap','aao','raa','rab','svcj','ivcj','lab','svc'],[-.3,1,.25],{ghost:['aao','svc'],plain:0,hot:['san'],focus:['raa','svcj','sana']}),
 apx('Dome','Across the roof between superior vena cava and aorta.','addom',['heart','svc','aao','rspv','lspv','lm'],[-.15,1,-.35],{hide:[...INNER,'cond','valves'],ghost:['aao','svc'],focus:['lab','svcj']})]);
// ---------- tricuspid
const tv=(n,t,sel,add,o={})=>s_(n,t,sel,[sel,'annt','rca','koch','cs','avn','his',...add],'tricuspid',{hide:['cht'],focus:['annt'],...o});
T('Tricuspid annuloplasty','Ring, De Vega and Kay, with their neighbours',[
 tv('A stretched annulus','The front and back give way. The septal hinge holds.','adtdl',['tv'],{focus:['adtdl']}),
 tv('Ring with a gap','Open over the septal hinge from the anteroseptal commissure to the middle of the hinge.','adtrg',['tv'],{hot:['avn','his']}),
 tv('De Vega','Two rows, one suture, pledget at each end.','addvg',['tv']),
 tv('Kay','The posterior leaflet is folded out. Two leaflets are left.','adkay',['tv']),
 tv('Right coronary','A few millimetres outside the anterior and posterior annulus all the way to the crux.','rcad',['tv','adtrg','rab'],{ghost:['rab'],plain:0,hot:['rcam','rcap'],focus:['annt','rcad']}),
 tv('Aortic leaflet','The non-coronary leaflet is behind the anteroseptal commissure.','ncc',['tv','adtrg','av'],{plain:0,focus:['annt','ncc']})]);
T('Tricuspid leaflet patch','For leaflets held down by a dilated ventricle',[
 s_('Leaflet patch','Pericardium between annulus and leaflet lowers the closure line toward tethered neighbours.','adtpa',['adtpa','adatl','adatc','ptl','stl','annt','apmr'],[-.75,.65,.6],{focus:['annt','adtpa','adatl']}),
 s_('The leaflet below the patch','Its own edge and chordae do the closing.','adatl',['adtpa','adatl','adatc','ptl','stl','annt','apmr'],[.2,-.1,1],{focus:['annt','adatl','apmr']}),
 s_('Chordae','Left alone. They still set where the edge can go.','adatc',['adtpa','adatl','adatc','ptl','stl','annt','apmr'],[-.35,-.25,1],{hot:['adatc'],focus:['annt','adtpa','adatl']})]);
// ---------- maze
const LAp=['lab','laa',...PVn],mz=(n,t,sel,add,dir,o={})=>s_(n,t,sel,[...LAp,'cs','cx',sel,...add],dir,{focus:['lab'],...o});
T('Cox-Maze IV, line by line','Left atrium, then right',[
 mz('Vein pairs','One clamp line round each pair.','admz1',[],[-.05,.1,-1]),
 mz('Close the box','Roof and floor. The oesophagus lies on this wall.','admz3',['admz1','eso'],[.1,.15,-1],{ghost:['eso']}),
 mz('Mitral isthmus','From the floor line to the annulus. Circumflex and coronary sinus are just outside.','admz4',['admz1','admz3','annm','mv'],'mitral',{ghost:LAp,hide:['chm'],hot:['cx','cs'],focus:['annm','admz1']}),
 mz('Coronary sinus','Frozen from outside, in line with the last lesion.','admz5',['admz1','admz3','gcv'],[.35,-.35,-1]),
 mz('Appendage','A short line over the ridge, then closure.','admz6',['admz1','marsh','lpa'],[1,.45,-.5],{hot:['marsh'],focus:['laa','lab']}),
 s_('Between the venae cavae','Down the back of the free wall, behind the sinus node.','admr1',['ra','svc','ivc','san','admr1','rspv','ripv'],[-1,.15,.1],{hot:['san'],hide:['pect','crista'],focus:['rab','raa','svcj']}),
 s_('To the tricuspid valve, 2 o’clock','Across the free wall. The right coronary is at the far end.','admr2',['ra','svc','ivc','san','admr1','admr2','rca','rvin'],[-1,-.1,.7],{hot:['rcad'],hide:['pect','crista'],focus:['rab','raa']}),
 s_('From the appendage, 10 o’clock','To the anterior part of the hinge, with the aortic root behind.','admr3',['ra','svc','ivc','admr1','admr2','admr3','tv','rca','av'],[-.75,.35,1],{hide:['pect','crista','cht'],ghost:['rab','raa'],focus:['rab','raa']})]);
// ---------- coronary surgery
const CWr=['ribs','ccar','ster'],HC=['heart',...GV],CF=['aao','heart'];
T('Internal thoracic artery harvest','Bed, branches, veins and nerve',[
 s_('From inside the chest','Behind the cartilages, under fascia and, lower down, transversus thoracis.','ima',['ima','tth',...CWr],[.2,.05,-1],{plain:0,focus:['ster','ima']}),
 s_('Branches','Perforating, sternal and intercostal at each space. Clip close to the wall.','aditb',['ima','aditb',...CWr],[.45,.1,-1],{hot:['aditb'],focus:['ster']}),
 s_('Two veins','A pedicle takes them. Skeletonising leaves them behind and keeps more blood in the sternum.','aditv',['ima','aditb','aditv','lbcv',...CWr],[.45,.1,-1],{hot:['aditv'],focus:['ster']}),
 s_('Top end','The phrenic nerve passes just behind, with its own small artery. Work in front of it at the first rib.','phr',['ima','aditb','aditv','phr','pcph','lsa','lbcv','clav','ribs','peri'],[.9,.25,.6],{plain:0,hot:['pcph'],ghost:['ribs','clav','peri'],focus:['lsa','lbcv']}),
 s_('Cut the pericardium','Toward the nerve, stopping 1 cm short, so the graft can lie beside the lung.','adpci',['adpci','peri','phr','pcph','aao','arch','pt','glim'],[1,.3,.55],{hot:['phr'],focus:['peri']})]);
const cab=(n,t,sel,add,dir,o={})=>s_(n,t,sel,[...HC,sel,...add],dir,{hide:HH,focus:CF,...o});
T('Coronary grafts: configurations','Both mammaries, sequential and gastroepiploic',[
 s_('Right artery behind the aorta','Through the transverse sinus and out under the left appendage.','adrts',['aao','arch','pt','svc','lbcv','rbcv','bca','lab','laa','lv1','lv6','lv12','lv7','raa','rab','svcj','lm','lad','cx','om','lspv','lipv','adrts'],[.55,.9,.35],{hide:['arch','lbcv','rbcv','bca'],ghost:['aao','pt','svc','laa'],focus:['lab','laa','om']}),
 cab('Right artery in front','To the anterior descending. It lies in the path of a second sternotomy.','adrcr',['ster'],[.35,.25,1],{ghost:['ster'],focus:['aao','heart']}),
 cab('Y graft','Free right artery from the side of the left one. No join on the aorta.','adygr',['glim'],[.95,.25,.6],{hot:['glim']}),
 cab('Sequential vein','Side to side on the way, end to side at the finish. The best run-off goes last.','adsqv',[],[1,.05,-.15]),
 s_('Gastroepiploic artery','Up from the greater curve, through the diaphragm.','adgep',[...WALLS,'pda','rcad','ivc','adgep','adgeh','adsto','dia','glim'],[-.1,-.15,1],{ghost:['dia','adsto'],focus:['adgep']}),
 s_('Through the diaphragm','Beside the inferior vena cava, straight on to the posterior descending.','adgeh',['pda','rcad','ivc','ivcj','rab','rvin','rvap','lv4','lv10','lv15','lv9','adgep','adgeh','dia'],[-.5,-.6,.8],{ghost:['dia'],hot:['adgep'],focus:['adgeh','pda']}),
 s_('Where it comes from','Stomach and duodenum with the artery along the curve.','adsto',['adsto','adgep','dia'],[0,.05,1],{ghost:['dia'],hot:['adgep'],focus:['adsto']})]);
T('Off-pump exposure','Stitches, lift and stabiliser',[
 s_('Deep pericardial stitches','From the left lower vein to the inferior vena cava. Heart removed to show the sites.','addps',['addps','peri','lipv','lspv','ripv','ivc','svc','phr','eso','dta'],[.2,.1,1],{ghost:['peri'],hot:['phr'],focus:['peri']}),
 s_('Anterior wall','A pull on the lateral stitches rolls the left ventricle to the front.','ladm',HC,[.7,.15,1],{hide:HH,plain:0,focus:['heart']}),
 s_('Heart lifted','Apex up and out. The inferior wall faces you.','adlfh',['adlfh','adlfa','adlfv','adlfg','raa','rab','svcj','ivcj','svc','ivc','lab','arch','bca','lcca','lsa'],[-.15,-.3,1],{focus:['adlfh','adlfg']}),
 s_('Posterior descending, held still','The stabiliser straddles the artery.','adstb',['adlfh','adlfa','adlfv','adlfg','adstb','rab','raa','svcj','ivcj','ivc','svc'],[.05,-.5,1],{hot:['adlfa'],focus:['adlfh']}),
 s_('Arteries within reach','Posterior descending in front, marginals to the side.','adlfa',['adlfh','adlfa','adlfv','adlfg','rab','raa','svcj','ivcj','ivc','svc'],[.35,-.35,1],{hot:['adlfa'],focus:['adlfh']}),
 s_('The hinge','Coronary sinus and great cardiac vein mark the groove on which the ventricles turn.','adlfv',['adlfh','adlfa','adlfv','adlfg','lab','laa','ivc','svc'],[.25,-.8,-.6],{hot:['adlfv'],focus:['adlfh']}),
 s_('What stays put','Aorta and pulmonary trunk hold the base. The outflow tracts bend with the ventricles.','adlfg',['adlfh','adlfa','adlfv','adlfg','arch','raa','rab','svcj','svc'],[.5,.35,1],{focus:['adlfh','adlfg']})]);
T('Coronary targets and endarterectomy','Where to join, and how to clear the right coronary',[
 cab('Targets, front and side','Mid anterior descending, first diagonal, marginals.','adtgt',[],[.85,.2,.75]),
 cab('Targets below','Right coronary short of its division, and the posterior descending.','adtgt',[],[-.2,-1,.3]),
 s_('Open the right coronary','Just before the posterior descending. The plane is in the outer media.','adena',[...HC,'adena'],[-.35,-1,.25],{hide:[...HH,'efat','scv','mcv','ivc','dta','cs'],focus:['adena']}),
 s_('Draw out the core','Far branches first, then the proximal vessel.','adenc',[...HC,'adenc','adena'],[-.35,-1,.25],{hide:[...HH,'efat','scv','mcv','ivc','dta','cs'],ghost:['rcad','pda'],focus:['adenc']})]);
// ---------- limb conduits
const FA=['adbon','adrad','adrrc','aduln','adsrn','adlcn','adfar'],LG=['adbon','adgsv','adssv','adsan','adsun'];
T('Radial artery harvest','Left forearm, palm forward',[
 s_('Course','From the elbow to the wrist, between brachioradialis and flexor carpi radialis.','adrad',FA,[.1,.05,1],{focus:['adrad','adrrc']}),
 s_('Muscles','Draw brachioradialis gently to the side. The nerve is under it.','adfar',FA,[.35,.05,1],{focus:['adfar']}),
 s_('Superficial radial nerve','On the lateral side in the middle third, then away to the back of the thumb.','adsrn',FA,[.7,.05,.8],{ghost:['adfar'],hot:['adrad'],focus:['adsrn']}),
 s_('Lateral cutaneous nerve','In the fat, just lateral to the cut.','adlcn',FA,[.35,.1,1],{focus:['adlcn']}),
 s_('Upper limit','The recurrent branch turns back toward the elbow.','adrrc',FA,[.3,.05,1],{ghost:['adfar'],hot:['adrad'],focus:['adrrc']}),
 s_('What the hand has left','Ulnar artery and the palmar arches.','aduln',FA,[-.1,-.05,1],{ghost:['adfar'],hot:['adrad'],focus:['aduln']}),
 s_('Landmarks','Radius, ulna and thumb.','adbon',['adbon','adrad','aduln'],[.1,.05,1],{focus:['adrad']})]);
T('Saphenous vein harvest','Left leg, long and short veins',[
 s_('Long saphenous vein','Front of the medial malleolus, behind the knee cap, up to the groin.','adgsv',LG,[-1,.05,.6],{focus:['adgsv']}),
 s_('At the knee','Well behind the patella. The usual place for the first endoscopic cut.','adgsv',LG,[-1,.1,.35],{focus:['adsan'],hot:['adsan']}),
 s_('Saphenous nerve','Beside the vein from knee to ankle.','adsan',LG,[-1,0,.6],{hot:['adgsv'],focus:['adsan']}),
 s_('Short saphenous vein','Middle of the calf, from behind the lateral malleolus.','adssv',LG,[.25,.05,-1],{focus:['adssv']}),
 s_('Sural nerve','Lies along it.','adsun',LG,[.35,0,-1],{hot:['adssv'],focus:['adsun']})]);
// ---------- access
const AC=['ribs','ccar','ster','ima','aao','arch','pt','svc',...WALLS],GB=['ribs','ccar','ster'],ac=(n,t,sel,add,dir,o={})=>s_(n,t,sel,[...AC,sel,...add],dir,{focus:['ster','ccar'],...o});
T('Limited access: hemisternotomy','Upper and lower',[
 ac('J hemisternotomy','Midline from the notch, then right into the fourth space. The right internal thoracic artery is just beyond.','adjhs',[],[-.1,.1,1],{hot:['ima']}),
 ac('What it reaches','Ascending aorta, root and right appendage.','adwjh',['adjhs','anna','stj','raa'],[-.55,.35,1],{ghost:[...GB,'raa','rvout','pt','aao'],hot:['adjhs']}),
 ac('Lower hemisternotomy','From the xiphoid to the third space, then to one side.','adjlo',[],[-.1,.05,1],{hot:['ima']})]);
T('Limited access: between the ribs','Right anterior, right lateral and left anterior',[
 ac('Right anterior','Second space beside the sternum. It crosses the internal thoracic vessels.','adrat',[],[-.4,.15,1],{hot:['ima']}),
 ac('Line to the aortic valve','Straighter than from the sternum, and deeper. It needs an aorta that lies to the right.','adwra',['adrat','anna','stj'],[-.15,.75,1],{ghost:[...GB,'raa','rvout','pt','aao','svc'],hot:['adrat']}),
 ac('Right lateral','Fourth space under the breast. The phrenic nerve is on the pericardium inside.','adrlt',['phr'],[-1,.1,.75],{ghost:[],hot:['phr']}),
 ac('Line to the mitral valve','The deepest of the four by far, hence long instruments and a camera.','adwrl',['adrlt','mv','phr','lab','rspv','ripv'],[-.75,.75,.6],{ghost:[...GB,'rab','raa','svcj','ivcj','ias','lab'],hot:['adrlt']}),
 ac('Left anterior (MIDCAB)','Fourth or fifth space, outward from the midclavicular line. The apex should lie a space lower.','admid',['lad'],[.55,.05,1],{hot:['ima']}),
 ac('Line to the LAD','Short. The top of the internal thoracic artery is the hard part from here.','adwmi',['admid','lad','glim'],[.7,.35,1],{ghost:GB,hot:['admid','glim']})]);
}
// ---- module ao
{WEB.aoxsvs=['SVS/STS reporting standards for type B dissection, 2020','https://www.sts.org/sites/default/files/documents/STS-SVS-ReportingStandardsTypeBAorticDissections.pdf'];
WEB.aoxzo=['ACC/AHA aortic disease guideline 2022, figure 3: landing zones','https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/'];
WEB.aoxhel=['Helical shape of the true lumen in type B dissection, 2021','https://research.chalmers.se/publication/522927'];
WEB.aoxspi=['Course of the false lumen on CT, ECR 2020 teaching poster','https://epos.myesr.org/poster/esr/ecr2020/C-10549/findings%20and%20procedure%20details'];
WEB.aoxbrl=['Branch origins by lumen, 185 type B dissections on CT, 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6818674/'];
WEB.aoxsaf=['Thoracoabdominal extents I to V, Ann Cardiothorac Surg','https://www.annalscts.com/article/view/1070/html'];
WEB.aoxcow=['Incomplete circle of Willis, series and earlier counts, 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9948548/'];
WEB.aoxaco=['Anterior communicating artery, meta-analysis, 2024','https://link.springer.com/article/10.1007/s00276-024-03336-7'];
const AO=['aot','aotr','aotl','aotn','arch','dta','aoxab'],HD=['bca','rcca','lcca','lsa'],NK=[...HD,'rsa'],VB=['aoxct','aoxsm','aoxre','aoxim'],IL=['aoxci','aoxei'],NOV=['cond','valves',...INNER,'cx','om'],HRT=['heart','pt','svc','lpa','rpa','lspv','lipv','rspv','ripv'];
const zs=(n,t,sel,dir,focus,o={})=>({n,t,sel,plain:1,show:[...AO,...NK,'aoxzn',...VB,...IL,...(o.add||[])],hide:o.hide||['arch','dta','aoxab','aot',...(sel=='aoxz10'||sel=='aoxz11'?IL:[])],ghost:o.ghost||[],dir,focus});
const DB=['aoxct','aoxsm','aoxre','aoxim'];
tours.push(
{n:'Thoracoabdominal aorta',d:'From the isthmus to the groin, with crura and branches',g:'tour',s:[
 {n:'One vessel, two cavities',t:'It leaves the chest behind the diaphragm, not through it. In this scan it enters the abdomen at T12 and divides at L4.',sel:'aoxab',show:[...AO,...NK,...VB,...IL,'aoxlu','aoxls','spine','ica'],dir:[.35,.08,1],focus:['dta','aoxab','aoxci']},
 {n:'Crura',t:'One pillar on each side of the aorta. The right is longer and thicker. The left is divided to join chest and abdomen into one field.',sel:'aoxcr',show:['aoxcr','aoxma','aoxab','dta','aoxct','aoxsm','aoxre','aoxls','spine'],dir:[.45,.1,1],focus:['aoxcr']},
 {n:'Median arcuate ligament',t:'The arch between the crura, directly above the coeliac trunk. It hides the supracoeliac aorta.',sel:'aoxma',show:['aoxcr','aoxma','aoxab','dta','aoxct','aoxsm','aoxre','spine','aoxls'],dir:[.35,.2,1],focus:['aoxma','aoxct']},
 {n:'Coeliac and superior mesenteric',t:'Two branches off the front, about a vertebra apart here. The coeliac divides almost at once. The superior mesenteric runs down.',sel:'aoxsm',hot:['aoxct'],show:['aoxab','dta',...VB,'aoxcr','aoxkd'],ghost:['aoxkd'],dir:[.55,.15,1],focus:['aoxct','aoxma','aoxre','aoxcr']},
 {n:'Coeliac trunk',t:'The border between zones 5 and 6. Its splenic branch leads to the spleen, which moves with it when the viscera are turned.',sel:'aoxct',show:['aoxab','dta',...VB,'aoxkd'],dir:[.2,.35,1],focus:['aoxct']},
 {n:'Renal arteries',t:'From the sides, just below the superior mesenteric. Extents I and V stop above them.',sel:'aoxre',show:['aoxab',...VB,'aoxkd','aoxcr','aoxls'],dir:[0,.12,1],focus:['aoxkd']},
 {n:'Kidneys',t:'Seen from behind. The left kidney and its artery can be lifted forward off the aorta because the plane behind them has almost no vessels.',sel:'aoxkd',show:['aoxab','aoxre','aoxkd','aoxlu'],dir:[.35,.1,-1],focus:['aoxkd']},
 {n:'Inferior mesenteric artery',t:'Low on the left front of zone 9.',sel:'aoxim',show:['aoxab',...VB,'aoxci','aoxls'],dir:[.5,.1,1],focus:['aoxim','aoxci']}]},
{n:'Aorta to the groin',d:'Segmental arteries, iliacs and access vessels',g:'tour',s:[
 {n:'Lumbar arteries',t:'They carry on the intercostal series. Seen from behind with the spine removed.',sel:'aoxlu',show:['aoxab','dta','aoxlu','ica','aoxre','aoxkd','aoxci'],dir:[.25,.1,-1],focus:['aoxlu']},
 {n:'Lumbar levels',t:'In this scan: coeliac T12, superior mesenteric and renal L1, inferior mesenteric L3, bifurcation L4.',sel:'aoxls',show:['aoxls','spine','aoxab','dta',...VB,...IL],dir:[.8,.05,.75],focus:['aoxls']},
 {n:'Common iliac arteries',t:'Zone 10. A dissection is found in the left more often than in the right.',sel:'aoxci',show:['aoxab','aoxim',...IL,'aoxii','aoxls'],dir:[0,.1,1],focus:['aoxci','aoxei']},
 {n:'Internal iliac arteries',t:'The lower inflow to the spinal cord. Keep at least one open.',sel:'aoxii',show:['aoxab',...IL,'aoxii','aoxls'],ghost:['aoxls'],dir:[1,.1,.35],focus:['aoxii']},
 {n:'External iliac arteries',t:'Zone 11. The route for a stent graft, and the place where one gets stuck.',sel:'aoxei',show:['aoxab',...IL,'aoxii','aoxfm','aoxls'],dir:[.35,.1,1],focus:['aoxei']},
 {n:'Femoral arteries',t:'Access for bypass and stent grafts. The left is used in thoracoabdominal repair because that hip is rolled back.',sel:'aoxfm',show:[...IL,'aoxii','aoxfm','aoxab','aoxls'],dir:[.2,.1,1],focus:['aoxei','aoxci']}]},
{n:'Aortic zones 0 to 4',d:'Landing zones of the arch and isthmus',g:'tour',s:[
 zs('The borders','Each border in the arch is the far edge of a branch origin.','aoxzb',[.9,.25,.55],['arch','aot'],{hide:['aoxz0','aoxz1','aoxz2','aoxz3','aoxz4','aoxz5','aoxz6','aoxz7','aoxz8','aoxz9','aoxz10','aoxz11']}),
 zs('Zone 0','Valve to brachiocephalic. A tear here is type A.','aoxz0',[-.25,.1,1],['aoxz0']),
 zs('Zone 1','Brachiocephalic to left carotid. To land here, bypass the left carotid and subclavian.','aoxz1',[.75,.6,.6],['aoxz1','aoxz2']),
 zs('Zone 2','Left carotid to left subclavian. The graft covers the subclavian artery.','aoxz2',[.95,.5,.45],['aoxz1','aoxz2']),
 zs('Zone 3','The first 2 cm beyond the subclavian. Isthmus, ligament and recurrent nerve.','aoxz3',[1,.2,.15],['aoxz1','aoxz2','aoxz3'],{add:['la_','rln','vag','lpa'],ghost:['lpa']}),
 zs('Zone 4','On to T6. No branch of the arch is at risk from a graft landed here.','aoxz4',[1,.1,-.2],['aoxz4','aoxz3'],{add:['spine','ica'],ghost:['spine']})]},
{n:'Aortic zones 5 to 11',d:'Descending aorta to the external iliac arteries',g:'tour',s:[
 zs('Zone 5','T6 to coeliac. The long zone, with most of the arteries that feed the cord.','aoxz5',[.8,.05,-.7],['aoxz5'],{add:['ica']}),
 zs('Zone 6','Coeliac to superior mesenteric.','aoxz6',[.7,.1,1],['aoxz6','aoxz7','aoxz8']),
 zs('Zone 7','Superior mesenteric to renal. Only a few millimetres here.','aoxz7',[.8,.05,.9],['aoxz6','aoxz7','aoxz8']),
 zs('Zone 8','The renal segment.','aoxz8',[.2,.1,1],['aoxz6','aoxz7','aoxz8','aoxz9']),
 zs('Zone 9','Below the renal arteries.','aoxz9',[.5,.05,1],['aoxz9']),
 zs('Zone 10','Common iliac arteries.','aoxz10',[0,.1,1],['aoxz10','aoxz11']),
 zs('Zone 11','External iliac arteries, to the groin.','aoxz11',[.35,.1,1],['aoxz11'],{add:['aoxii','aoxfm']})]},
{n:'Aortic dissection, root to iliacs',d:'Flap, two lumens and the tears between them',g:'var',s:[
 {n:'What you see first',t:'A swollen, tense ascending aorta, bluish in life where blood shows through. The outer wall over the false lumen is very thin.',sel:'aoxdc',plain:1,show:['aoxdc',...NK,...HRT],hide:NOV,dir:[-.15,.15,1],focus:['heart','bca']},
 {n:'Entry tear',t:'The outer wall has been opened. A crosswise tear in the flap leads from the true lumen, behind, into the false lumen you are looking into.',sel:'aoxde',show:['aoxdw','aoxdf','aoxde','bca','lcca','lsa','aotr','aotn','aotl'],dir:[-.8,.25,.9],focus:['aotr','aotn','aotl','bca']},
 {n:'Flap in the descending aorta',t:'Seen from the left and behind, the side the false lumen usually takes in the chest.',sel:'aoxdf',plain:1,show:['aoxdw','aoxdf','aoxde','aoxdr','lsa','lcca','bca'],dir:[1,.1,-.75],focus:['aoxdw']},
 {n:'Re-entry tears',t:'Purple rims mark holes lower down. They keep the false lumen running after the entry tear has gone.',sel:'aoxdr',show:['aoxdw','aoxdf','aoxdr',...DB],dir:[1,.08,-.35],focus:['aoxdr']},
 {n:'False lumen as a cast',t:'Blue is false, red is true. Front right in the ascending aorta, over the top of the arch, back left in the chest.',sel:'aoxdl',plain:1,show:['aoxdl','aoxdt',...HD],dir:[-.5,.15,1],focus:['aoxdl']},
 {n:'True lumen',t:'The smaller channel, on the inner curve of the arch and the right front of the descending aorta. Coeliac, superior mesenteric and right renal leave it here.',sel:'aoxdt',plain:1,show:['aoxdl','aoxdt',...DB],dir:[-.8,.08,.75],focus:['aoxdt']},
 {n:'Into the left iliac',t:'The false lumen feeds the left renal artery here and runs on into the left iliac. The left leg loses its pulse more often than the right.',sel:'aoxdl',plain:1,show:['aoxdl','aoxdt',...DB],dir:[.9,.08,.8],focus:['aoxre','aoxim','aoxsm']}]},
{n:'Dissection in cross-section',d:'Axial cuts seen from below, as on CT',g:'var',s:[
 ['Pulmonary bifurcation','Two cuts of the same dissection. Ascending: false lumen in front and to the right. Descending: behind and to the left.','aoxdl',1346],
 ['Top of the arch','The cut runs along the arch. The false lumen follows the outer curve, on the side the three branches leave.','aoxdl',1380],
 ['Behind the left atrium','True lumen in front and to the right, squeezed into a crescent. The flap bows toward it.','aoxdt',1300],
 ['Coeliac level','The false lumen has moved round to the left. The front of the aorta, where the coeliac leaves, belongs to the true lumen.','aoxdt',1163],
 ['Renal level','The left renal artery faces the false lumen, the right the true.','aoxdl',1121],
 ['Above the bifurcation','Two channels of similar size. The false one leads to the left iliac artery.','aoxdl',1052]].map(([n,t,sel,y])=>({n,t,sel,cut:'ax',y,show:y>1200?['aoxdc','aoxdl','aoxdt','aoxdf',...HRT,'spine','ribs','ster','eso','tr','lmb','rmb','azy','lipv','ripv',...(y==1300?['osin']:[])]:['aoxdc','aoxdl','aoxdt','aoxdf','spine','aoxls','aoxkd','aoxcr','aoxma','aoxim'],ghost:y==1300?['osin']:[],hide:[...NOV,...(y==1163?['aoxim']:[])],focus:y>1370?['tr','azy'].slice(0,1).concat('rmb','lmb'):y>1320?['lmb','rmb','rpa','lpa']:y>1200?['osin']:y>1140?['aoxma','aoxcr']:['aoxma','aoxim']}))},
{n:'Naming a dissection',d:'DeBakey, Stanford and the SVS/STS code',g:'var',s:[
 {n:'DeBakey I, Stanford A',t:'Ascending aorta, arch and beyond. If the entry tear is in zone 0 and it ends in the external iliac, the SVS/STS code is A11.',sel:'aoxdl',plain:1,show:['aoxdc','aoxdl',...HD],ghost:['aoxdc'],dir:[.75,.1,.8],focus:['aoxdl']},
 {n:'DeBakey II, Stanford A',t:'Ascending aorta only. SVS/STS: A0. The letter comes from the entry tear, the number from the lowest zone reached.',sel:'aoxk2',plain:1,show:['aoxk2','aoxdc','aotr','aotn','aotl',...HD],ghost:['aoxdc'],dir:[.2,.1,1],focus:['aoxk2','bca','lsa']},
 {n:'DeBakey IIIa, Stanford B',t:'From beyond the left subclavian to above the diaphragm. SVS/STS gives type B two numbers, highest zone then lowest: B3,5.',sel:'aoxk3',plain:1,show:['aoxk3','aoxdc','aotr','aotn','aotl',...HD],ghost:['aoxdc'],dir:[1,.1,.2],focus:['aoxk3','aotr']},
 {n:'DeBakey IIIb, Stanford B',t:'On into the abdomen. To the end of the infrarenal aorta it is B3,9. Clotted false lumen and wall haematoma count as involved.',sel:'aoxk4',plain:1,show:['aoxk4','aoxdc','aotr','aotn','aotl',...HD,...DB],ghost:['aoxdc'],dir:[1,.1,.2],focus:['aoxk4','aotr']},
 {n:'Tear beyond, dissection back to the root',t:'Tear beyond the left subclavian, flap carried back over the arch to zone 0. Stanford calls it A. SVS/STS writes B0,9, because the tear is not in zone 0.',sel:'aoxdw',plain:1,show:['aoxdw','aoxdf','aoxdr','aotr','aotl','aotn',...HD],dir:[.75,1,-.25],focus:['aotr','lsa','bca','lcca']},
 {n:'No tear found',t:'If zone 0 is involved and the tear cannot be placed it is indeterminate, with the lowest zone: I9. Without zone 0 it is B. After a repair, write what remains, such as residual B1,11.',sel:'aoxzb',show:['aotr','aotl','aotn',...HD,...VB,'aoxzn'],hide:[],plain:1,dir:[.75,.1,.8],focus:['aoxz0','aoxz5','aoxz9']}]},
{n:'Dissected root and malperfusion',d:'Why the valve leaks and why organs lose flow',g:'var',s:[
 {n:'False lumen in the root',t:'From the front right. Blood has split the non-coronary and right sinuses down to near the hinges.',sel:'aoxrf',plain:1,show:['aoxrf','aoxrt','aotl','aotr','aotn','rca','lm','lcc','aot'],ghost:['aotr','aotn','aotl','aot'],dir:[-.75,.2,.9],focus:['aotr','aotn','aotl']},
 {n:'Commissure sheared off',t:'From above. The post between right and non-coronary leaflets has dropped inward with the inner layer, so both leaflets sag.',sel:'aoxrt',plain:1,show:['aoxrt','aoxrf','lcc','aotl','aotr','aotn','lm','rca','memb'],dir:'aortic',focus:['aotr','aotn','aotl']},
 {n:'Right coronary artery',t:'The split runs on into the wall of the artery. The right is affected more often than the left.',sel:'aoxrc',plain:1,show:['aoxrc','aoxrf','rca','aotr','aotn','aotl','aot','lm'],ghost:['aotr','aotn','aotl','aot','rcap'],dir:[-.25,.25,1],focus:['aoxrc','aotr']},
 {n:'Which lumen feeds what',t:'In 185 type B dissections on CT, each abdominal branch left the true lumen alone in 36–46%, the false alone in 24–34% and both in 25–37%. The left renal shared both most often.',sel:'aoxre',plain:1,show:['aoxdl','aoxdt',...DB,'aoxkd'],ghost:['aoxkd'],dir:[.45,.1,1],focus:['aoxre','aoxct','aoxsm']},
 {n:'Dynamic obstruction',t:'The false lumen has pushed the flap across. The true lumen is a slit, and the branch mouths are covered.',sel:'aoxmt',plain:1,show:['aoxmt','aoxmp','aoxdc',...DB],ghost:['aoxdc'],dir:[-.9,.12,.8],focus:['aoxmt']},
 {n:'The flap itself',t:'The same level from the false-lumen side. The flap bows away from you over the coeliac, superior mesenteric and renal openings.',sel:'aoxmp',plain:1,show:['aoxmp','aoxdc',...DB],ghost:['aoxdc'],dir:[1,.12,.7],focus:['aoxmp']},
 {n:'Static obstruction',t:'The false lumen runs into the wall of the superior mesenteric artery and ends blindly. Opening the aortic true lumen may not free it.',sel:'aoxms',plain:1,show:['aoxms','aoxdt','aoxdl',...DB],ghost:['aoxsm'],dir:[1,.1,.75],focus:['aoxms']}]},
{n:'Type A repair: hemiarch and root',d:'Open distal end first, then commissures and tube',g:'op',s:[
 {n:'Cut on the bevel',t:'Cold, flow stopped, clamp off. The ascending aorta and the underside of the arch have been taken away.',sel:'aoxho',plain:1,show:['aoxho','aoxhl','rcca','rsa',...HRT,'aotr','aotl','aotn','aoxdc'],hide:[...NOV,'aoxdc'],dir:[-.55,-.15,1],focus:['aoxho']},
 {n:'Look inside',t:'Two channels and the flap between them. Search the arch for a second tear before closing anything.',sel:'aoxhl',show:['aoxho','aoxhl'],dir:[-.35,-.8,.75],focus:['aoxhl']},
 {n:'Felt sandwich',t:'Strips inside and outside, stitched through. The false lumen is shut at the cut edge.',sel:'aoxhf',show:['aoxhf','aoxhn'],dir:[-.35,-.75,.8],focus:['aoxhf']},
 {n:'Roof that stays',t:'The outer curve keeps the three branches. The graft will be cut to match this slope.',sel:'aoxhn',show:['aoxhn','aoxhf','rcca','rsa','dta','la_','lpa','pt'],ghost:['lpa','pt'],dir:[1,.1,.8],focus:['aoxhn']},
 {n:'Hemiarch graft',t:'Bevelled tube on the underside of the arch. Then clamp the graft and run flow forward through it.',sel:'aoxhg',plain:1,show:['aoxhg','aoxhn','aoxhf','rcca','rsa','dta','aotr','aotl','aotn','av'],dir:[.75,.1,1],focus:['aoxhg','aoxhn']},
 {n:'Resuspend the commissures',t:'A pledgeted stitch at each post, through inner layer and outer wall. Shown on the reduced root.',sel:'aoxcm',show:['aoxcm','av','aotr','aotl','aotn','lm','rca'],hide:['chm','stj'],ghost:['aotr','aotl','aotn'],dir:[-.3,.8,1],focus:['aotr','aotl','aotn']},
 {n:'Close the root layers',t:'Cut 4–5 mm above the commissures, felt inside and out.',sel:'aoxcf',plain:1,show:['aoxcf','aoxcm','av','aotr','aotl','aotn','lm','rca'],hide:['chm','stj'],dir:[-.3,.5,1],focus:['aoxcf','aotr','aotl','aotn']},
 {n:'Tube to the root',t:'The tube sets the width of the junction. Its lower edge sits on the felt.',sel:'aoxcg',plain:1,show:['aoxcg','aoxcf','aotr','aotl','aotn','lm','rca','lad','cx','mv'],hide:['chm'],dir:[-.2,.3,1],focus:['aoxcg','aotr']}]},
{n:'Total arch and elephant trunk',d:'Nerves, distal end, branches, trunk',g:'op',s:[
 {n:'Nerves on the arch',t:'Left phrenic in front, left vagus behind it, recurrent under the arch by the ligament. All three cross the line of division.',sel:'rln',hot:['phr','vag'],show:['arch','dta','aot',...HD,'la_','rln','phr','vag','pt','lpa','lmb','tr'],ghost:['lpa'],dir:[1,.2,.45],focus:['arch']},
 {n:'Arch graft',t:'Aorta divided beyond the left subclavian. The distal end is sewn first, then flow resumes to the lower body through the side limb.',sel:'aoxtg',plain:1,show:['aoxtg','aoxtb','aoxts',...HD,'dta','aotr','aotl','aotn',...HRT],hide:[...NOV],dir:[.35,.25,1],focus:['aoxtg','bca','aoxtb']},
 {n:'Branches',t:'Separate limbs to each arch artery. The front limb takes the arterial line and is tied off at the end.',sel:'aoxtb',plain:1,show:['aoxtg','aoxtb','aoxts',...HD,'dta'],dir:[.6,.45,1],focus:['aoxtb']},
 {n:'Suture lines',t:'Four in all beyond the root. Left subclavian is the deepest, so it is often done first.',sel:'aoxts',show:['aoxtg','aoxtb','aoxts',...HD,'dta'],ghost:['aoxtb'],dir:[1,.45,.5],focus:['aoxts']},
 {n:'Classic elephant trunk',t:'A free sleeve in the descending aorta. The second operation starts by clamping it.',sel:'aoxet',plain:1,show:['aoxtg','aoxtb','aoxts','aoxet','aoxod',...HD],dir:[1,.1,.55],focus:['aoxet','arch','aoxts']},
 {n:'Aorta around the trunk',t:'Blood flows round the free sleeve on both sides until the second stage or a stent graft seals it.',sel:'aoxod',plain:1,show:['aoxet','aoxod','aoxtg','lsa','lcca','bca'],dir:[1,.05,.7],focus:['aoxod']},
 {n:'Frozen elephant trunk',t:'The lower part carries a stent and holds itself against the wall. One operation instead of two, or a firm landing zone for the next graft.',sel:'aoxfe',plain:1,show:['aoxtg','aoxtb','aoxts','aoxfe','aoxfs','aoxod',...HD],dir:[1,.1,.55],focus:['aoxfe','aoxts']},
 {n:'Stent rings',t:'They press the graft outward. In dissection the graft must lie in the true lumen. Each centimetre covers more intercostal arteries.',sel:'aoxfs',show:['aoxfe','aoxfs','dta','ica','spine','aoxtg'],ghost:['dta','spine'],dir:[1,.1,-.4],focus:['aoxfs']}]},
{n:'Arterial inflow and brain perfusion',d:'Axillary, brachiocephalic, femoral, and the circle of Willis',g:'op',s:[
 {n:'Right axillary artery',t:'Side graft on the artery below the clavicle. Vein in front and below, plexus above and behind.',sel:'aoxxg',plain:1,show:['aoxxg','axa','axv','bplx','clav','rsa','ribs','bca'],ghost:['clav','ribs','axv'],dir:[-.35,-.05,1],focus:['aoxxg']},
 {n:'Cannula in the side graft',t:'Forward flow to the arch. With the brachiocephalic clamped it goes up the right carotid and vertebral.',sel:'aoxxc',plain:1,show:['aoxxg','aoxxc','axa','rsa','bca','rcca','arch','aot','clav','ribs','ster','lcca','lsa','svc'],ghost:['ribs','ster'],dir:[-.35,.1,1],focus:['aoxxc','bca','aoxxg']},
 {n:'Brachiocephalic artery',t:'The same idea from inside the sternotomy, if the artery is not dissected.',sel:'aoxbg',plain:1,show:['aoxbg','aoxxc','bca','rcca','rsa','lcca','lsa','arch','aot',...HRT],hide:NOV,dir:[-.3,.3,1],focus:['aoxbg','bca','arch']},
 {n:'Femoral artery',t:'Fast, but flow is backward. In a dissection the pump may fill the false lumen.',sel:'aoxfc',plain:1,show:['aoxfc','aoxfm',...IL,'aoxab','aoxii'],dir:[-.3,.1,1],focus:['aoxfc','aoxii']},
 {n:'Clamp the brachiocephalic',t:'At its origin. Axillary flow now goes only to the head and arm.',sel:'aoxsk',plain:1,show:['aoxsk','aoxhn','rcca','rsa','dta'],dir:[-.2,.35,1],focus:['aoxsk','aoxhn']},
 {n:'Catheter in the left carotid',t:'Passed up from the open arch, with a balloon to hold it. Both hemispheres now have direct flow.',sel:'aoxsb',plain:1,show:['aoxsb','aoxsk','aoxhn','rcca','rsa'],ghost:['aoxhn'],dir:[.15,.15,1],focus:['aoxsb','aoxsk']},
 {n:'Carotids to the brain',t:'Axillary flow climbs the right carotid and right vertebral. The left side waits on the circle, or on a catheter.',sel:'aoxic',show:['aoxic','aoxcw','vert','rcca','lcca','bca','lsa','rsa','arch'],dir:[-.25,.05,1],focus:['aoxic','bca']},
 {n:'Circle of Willis',t:'From below. One-sided perfusion reaches the left brain through the anterior and posterior communicating arteries. Many circles are incomplete.',sel:'aoxcw',show:['aoxcw','aoxic','vert'],ghost:[],dir:[.05,-1,.35],focus:['aoxcw']}]},
{n:'Thoracoabdominal aneurysm, extents I to V',d:'What each extent takes with it',g:'var',s:[
 ['Extent I','Left subclavian to above the renal arteries.','aoxt1',['arch','aoxre']],['Extent II','The whole length. Every segmental artery and all four visceral arteries come off the sac.','aoxt2',['arch','aoxci']],['Extent III','Sixth space to below the renal arteries.','aoxt3',['arch','aoxci']],['Extent IV','Starts at the diaphragm. All four visceral arteries.','aoxt4',['dta','aoxci']],['Extent V','Sixth space to above the renal arteries. Coeliac and superior mesenteric only.','aoxt5',['arch','aoxre']]].map(([n,t,sel,f])=>({n,t,sel,plain:1,show:[sel,...AO,...HD,...DB,...IL,'aoxkd','aoxcr'],ghost:['aoxkd'],dir:[.75,.06,.85],focus:f}))},
{n:'Thoracoabdominal repair',d:'Incision, exposure, bypass, patches',g:'op',s:[
 {n:'Incision',t:'Along the sixth space, across the costal margin, then down. Shoulders side-on, hips rolled back.',sel:'aoxin',plain:1,show:['aoxin','aoxkn','ribs','ccar','ster','aoxt2'],ghost:['aoxkn'],dir:[1,.12,.75],focus:['aoxin']},
 {n:'On the skin',t:'From behind the scapula to the midline.',sel:'aoxkn',plain:1,show:['aoxin','aoxkn'],dir:[1,.12,.8],focus:['aoxin']},
 {n:'Divide the diaphragm',t:'Round the edge, leaving a rim to sew back, as far as the hiatus. The phrenic branches fan out inside the cut.',sel:'aoxdi',plain:1,show:['aoxdi','dia','phbr','hoao','dta','eso'],hide:[],dir:[.25,1,.25],focus:['aoxdi','hoao','hocv']},
 {n:'Turn the viscera',t:'Colon, spleen, stomach and pancreatic tail roll to the right in the plane behind them.',sel:'aoxvr',plain:1,show:['aoxvr','aoxkr','aoxt2','aoxls','spine','ribs','aoxci','aoxcr'],ghost:['ribs'],dir:[1,.1,.25],focus:['aoxkr','aoxvr']},
 {n:'Left kidney forward',t:'The kidney goes with them, which bares the back and left side of the aorta. Leave the ureter with the kidney.',sel:'aoxkr',plain:1,show:['aoxkr','aoxt2','aoxls','spine','aoxci','aoxcr'],dir:[1,.1,-.1],focus:['aoxkr','aoxcr']},
 {n:'Left heart bypass',t:'Out of the left inferior pulmonary vein, into the left femoral artery.',sel:'aoxlh',plain:1,show:['aoxlh','aoxpm',...HRT,'aoxt2',...HD,'arch','aot',...IL,'aoxfm','aoxkd'],hide:NOV,dir:[.8,.08,1],focus:['aoxlh','arch']},
 {n:'Pump',t:'Centrifugal, in a closed circuit. The heart supplies the head and the pump supplies everything below the clamp.',sel:'aoxpm',plain:1,show:['aoxlh','aoxpm','aoxt2','heart','lipv','aoxfm'],hide:NOV,dir:[.6,.15,1],focus:['aoxpm']},
 {n:'Main graft',t:'Upper end first, then the clamp moves down step by step.',sel:'aoxgg',plain:1,show:['aoxgg','aoxip','aoxvp','aoxlr','arch',...HD,...DB,'aoxci','aoxkd'],ghost:['aoxkd'],dir:[.9,.08,.6],focus:['aoxgg']}]},
{n:'Thoracoabdominal repair: sewing back the branches',d:'Intercostal patch, visceral island, left renal',g:'op',s:[
 {n:'Intercostal patch',t:'From behind. A strip of the old back wall with paired openings, let into the graft.',sel:'aoxip',plain:1,show:['aoxgg','aoxip','ica'],ghost:['ica'],dir:[.55,.1,-1],focus:['aoxip']},
 {n:'Visceral island',t:'Coeliac, superior mesenteric and right renal on one patch.',sel:'aoxvp',plain:1,show:['aoxgg','aoxvp','aoxlr',...DB],dir:[-.45,.12,1],focus:['aoxvp']},
 {n:'Left renal branch',t:'A short limb of its own.',sel:'aoxlr',plain:1,show:['aoxgg','aoxvp','aoxlr',...DB,'aoxkd'],dir:[.75,.15,1],focus:['aoxlr','aoxvp']}]},
{n:'Blood supply of the spinal cord',d:'Anterior spinal artery, Adamkiewicz and the network',g:'tour',s:[
 {n:'Cord in the canal',t:'The spine is made transparent. The cord ends at about L1–L2.',sel:'aoxsc',show:['aoxsc','spine','aoxls','dta','aoxab','arch'],ghost:['spine','aoxls'],dir:[.85,.05,.4],focus:['spine']},
 {n:'Anterior spinal artery',t:'From the two vertebral arteries down the front of the cord. Vertebral bodies removed.',sel:'aoxaa',show:['aoxsc','aoxaa','aoxrd','aoxak','vert','lsa','rsa','ica'],dir:[.2,.06,1],focus:['aoxaa']},
 {n:'Artery of Adamkiewicz',t:'It climbs, then turns down in a hairpin. Below the bend the anterior spinal artery is wider.',sel:'aoxak',show:['aoxsc','aoxaa','aoxak','ica','dta'],ghost:['dta'],dir:[.45,.05,1],focus:['aoxak']},
 {n:'Other feeders',t:'Five to eight in all, at irregular levels. The stretch from T4 to T9 is the poorest supplied.',sel:'aoxrd',show:['aoxsc','aoxaa','aoxrd','aoxak','ica','aoxlu','vert'],dir:[.3,.06,1],focus:['aoxrd']},
 {n:'Posterior spinal arteries',t:'A pair at the back, also topped up by segmental arteries.',sel:'aoxpa',show:['aoxsc','aoxpa','ica','aoxlu'],dir:[.3,.1,-1],focus:['spine','aoxak','aoxpa']},
 {n:'Collateral network',t:'Chains in the canal and the back muscles tie the segments together, so flow can come from above or below.',sel:'aoxcn',show:['aoxcn','aoxsc','aoxaa','aoxak','ica','aoxlu'],dir:[.4,.08,-1],focus:['aoxcn']},
 {n:'Inflow from above and below',t:'Left subclavian and vertebral at the top, hypogastric at the bottom. Risk to the cord rises when one end is closed and the segmental arteries between are covered too.',sel:'aoxii',hot:['lsa','vert'],show:['aoxcn','aoxsc','aoxaa','vert','lsa','rsa','bca','arch','dta','aoxab',...IL,'aoxii','ica','aoxlu'],ghost:['dta','aoxab'],dir:[.8,.05,.6],focus:['vert','aoxii']}]},
{n:'Isthmus rupture, haematoma and ulcer',d:'Lesions of the aortic wall',g:'var',s:[
 {n:'Torn inner layers',t:'Window in the front left wall. Intima and media are torn across just beyond the left subclavian artery.',sel:'aoxit',plain:1,show:['aoxit','aoxia','aoxih',...HD,'aot','la_'],dir:[1,.25,.5],focus:['aoxit']},
 {n:'Contained haematoma',t:'Blood has pushed out between the edges.',sel:'aoxih',plain:1,show:['aoxit','aoxih','aoxia',...HD,'aot'],ghost:['aoxia'],dir:[.9,.1,.8],focus:['aoxih']},
 {n:'Adventitia holds',t:'From behind. The false aneurysm bulges beside the spine, with the left vagus and recurrent nerves stretched over it in front.',sel:'aoxia',plain:1,show:['aoxia','aoxih','aoxit',...HD,'aot','rln','vag','la_','lpa','lmb','tr'],dir:[.7,.15,-1],focus:['aoxia']},
 {n:'Media',t:'Two blocks of descending aorta, opened at the front with the layers drawn thick. Haematoma above, ulcer below.',sel:'aoxwm',plain:1,show:['aoxwa','aoxwm','aoxwi','aoxwh','aoxwp'],dir:[.55,.35,1],focus:['aoxwm']},
 {n:'Intramural haematoma',t:'Cut across. A crescent of blood in the outer media. The lining over it bulges but has no hole.',sel:'aoxwh',plain:1,show:['aoxwa','aoxwm','aoxwi','aoxwh','aoxwp'],dir:[.35,1,.75],focus:['aoxwh']},
 {n:'Intima',t:'Smooth over the haematoma, broken at the ulcer.',sel:'aoxwi',plain:1,show:['aoxwa','aoxwm','aoxwi','aoxwh','aoxwp'],dir:[.55,.1,1],focus:['aoxwi']},
 {n:'Penetrating ulcer',t:'The block is cut across the crater. Intima and media are gone at its floor, and yellow plaque lies round the rim.',sel:'aoxwp',plain:1,show:['aoxwa','aoxwm','aoxwi','aoxwp'],dir:[.35,1,.75],focus:['aoxwp']},
 {n:'Adventitia',t:'All that is left at the floor of the crater. It bulges outward.',sel:'aoxwa',plain:1,show:['aoxwa','aoxwm','aoxwi','aoxwp','aoxwh'],dir:[-.7,.7,-1],focus:['aoxwa']}]});
}
// ---- module ca
{WEB.avsdej=['Surgical anatomy of atrioventricular septal defect, EJCTS review 2009','https://academic.oup.com/ejcts/article/35/5/891/465235'];
WEB.avsdsp=['StatPearls, atrioventricular septal defect (NBK557511)','https://www.ncbi.nlm.nih.gov/books/NBK557511/'];
WEB.dorvcor=['Coronary patterns in transposition and double outlet right ventricle, JAHA 2021','https://www.ahajournals.org/doi/10.1161/JAHA.120.020479'];
WEB.cctgaj=['Atrioventricular block in congenitally corrected transposition, JAHA 2017',pmc('PMC5779063')];
WEB.cctgac=['Conduction system in corrected transposition, Circ Arrhythm Electrophysiol','https://www.ahajournals.org/doi/10.1161/CIRCEP.121.010631'];
{
const EF=[-.63,.42,-.67],RT=[-1,.22,.12],RQ=[-.75,.2,.65],LT=[1,.15,.3],RP=[-.45,.2,1],A=[-.05,.12,1];
const S=(n,t,sel,show,dir,focus,o={})=>({n,t,sel,show,dir,focus,plain:1,...o});
const VENT=['cacs','cawl','caav2'],LEA=['casb','caib','calm','caan','carm'],JN='cajn';
const AT=['caas','caat'];
tours.push({n:'Atrioventricular septal defect: one valve',d:'Junction, five leaflets and the scooped septum',g:'var',s:[
 S('Normal, for comparison','Two rings with the septum between them, and the aortic root wedged into the notch above.','av',['lv1','lv2','lv3','lv4','lv5','lv6','lv7','lv8','lv9','lv10','lv11','lv12','lv13','lv14','lv15','lv16','lv17','rvin','rvap','rvout','mv','tv','av','pv'],EF,['mv','tv','av'],{hide:['chm','cht']}),
 S('One common ring','No septal junction is left. The two septa touch the ring only at its upper and lower ends.','cajn',[...VENT,JN],EF,[JN,'caav2']),
 S('Out of the wedge','With one oval ring there is no notch, so the aortic root is pushed up and forward.','caav2',[...VENT,JN,...LEA],EF,[JN,'caav2']),
 S('Superior bridging leaflet','Crosses the septum from above, just behind the aortic root.','casb',[...VENT,JN,...LEA],EF,[JN],{hot:['caib'],plain:0}),
 S('Inferior bridging leaflet','Crosses from below. It covers the node end of the crest.','caib',[...VENT,JN,...LEA],EF,[JN],{plain:0}),
 S('Left mural leaflet','Small, and set opposite the septum. The left valve has three leaflets and is no mitral valve.','calm',[...VENT,JN,...LEA],EF,[JN],{plain:0}),
 S('Anterosuperior leaflet','Belongs to the right ventricle alone, like the right mural leaflet below it.','caan',[...VENT,JN,...LEA],EF,[JN],{plain:0}),
 S('Right mural leaflet','The fifth leaflet, on the diaphragmatic wall.','carm',[...VENT,JN,...LEA],EF,[JN],{plain:0})]});
tours.push({n:'Atrioventricular septal defect: inside the ventricles',d:'Hole, crest, cords and the goose neck',g:'var',s:[
 S('Through the right atrium','The surgeon looks down on the valve. Coronary sinus and node are at the lower end.','caat',['caat','caas','cacs','cawl',...LEA,JN],RT,['caat']),
 S('One hole, two levels','Crescent of atrial septum above, scooped crest below. The leaflets are left out here.','caho',['caho','caas','cacs'],RT,['caho','caas']),
 S('Atrial septum','The edge bows away from the valve. The oval fossa behind it is usually normal.','caas',['caas','cacs','casb','caib','calm','caan','carm'],[-1,.3,.3],['caas','casb','caib']),
 S('Ventricles from the atria','Balanced here: half the valve over each. In about one in ten one side takes most of it.','cawl',['cawl','cacs',JN,...LEA],EF,['cawl']),
 S('The scoop','Seen from the right ventricle. The crest hangs well below the ring.','cacs',['cacs',JN,'cahb'],RQ,['cacs']),
 S('Papillary muscles','Left ventricle, free wall removed. The two muscles stand one above the other.','capm',['cacs','casb','caib','calm','capm','cacd'],LT,['calm','capm','casb'],{hot:[]}),
 S('Right ventricular muscles','Medial, anterior and posterior, seen with the front wall away.','capr',['cacs','casb','caan','caib','carm','capr','cacd','cahb'],RQ,['capr','casb']),
 S('Cords','Edges beside the zone of apposition are pulled to different muscles.','cacd',['cacs','casb','caib','calm','capm','cacd'],[1,.05,-.35],['capm','casb','caib','calm']),
 S('Short inlet, long outlet','The leaflets hinge nearer the apex and the aorta has moved away.','caio',['cacs','caio','casb','caib','calm','caao'],LT,['caio','cacs']),
 S('The goose neck','A long, narrow way out between superior leaflet and septum.','caao',['cacs','casb','caib','calm','caao','caav2'],[1,.05,.3],['cacs','caao'])]});
const RV5=['cacs','cawl','caib','carm','capm','cacd'];
tours.push({n:'Rastelli types',d:'How far the superior leaflet reaches to the right',g:'var',s:[
 S('Type A, from the atria','The leaflet stops at the crest. Its edge against the anterosuperior leaflet lies over the septum.','cara',[...VENT,JN,'casb','caan','cara','caib','calm','carm'],EF,[JN],{plain:0}),
 S('Type A, from the right ventricle','Cords tie it to the crest. The medial papillary muscle holds the meeting point.','cara',['cacs','casb','caan','cara','caib','carm','capr'],[-.65,-.4,.8],['cara','casb']),
 S('Type B, from the atria','The edge has moved over the right ventricle.','carb',[...VENT,JN,'carb','caib','calm','carm'],EF,[JN],{plain:0}),
 S('Type B, the extra muscle','An anomalous muscle from the septal side takes the cords.','carp',['cacs','carb','carp','caib','carm'],RQ,['carb','carp'],{plain:0}),
 S('Type C, from the atria','Almost to the free wall. The anterosuperior leaflet is a remnant.','carc',[...VENT,JN,'carc','caib','calm','carm'],EF,[JN],{plain:0}),
 S('Type C, floating free','No cord to the crest. The hole beneath runs up under the aorta.','carc',['cacs','carc','caib','carm','capr'],[-.85,.05,.7],['carc','capr'])]});
tours.push({n:'Partial and intermediate forms',d:'Same junction, different attachment',g:'var',s:[
 S('Partial form','A tongue joins the bridging leaflets and is fused to the crest. Two orifices, one common ring.','capl',['cavp','cawl','caav2',JN,'capl','calm','caan','carm'],EF,[JN]),
 S('No ventricular shunt','From the left ventricle there is no way under the leaflets.','cavp',['cavp','capl','calm'],LT,['capl','cavp']),
 S('Zone of apposition','The gap once called a cleft. It lies between two leaflets, not within one.','cazo',['cawl','cacs','caav2',JN,...LEA,'cazo'],EF,[JN]),
 S('Intermediate form','Still two orifices, but the joined leaflets hang from the crest on short cords.','cail',['cavp','cail','calm','caih'],[-.65,-.5,.8],['cail']),
 S('Holes between the cords','Small ventricular shunts in a row along the crest.','caih',['cavp','cail','caih'],[-.75,-.55,.55],['cail'])]});
tours.push({n:'Conduction in atrioventricular septal defect',d:'Node, bundle and where not to stitch',g:'var',s:[
 S('Empty Koch’s triangle','The node has moved down to where the ventricular septum meets the lower end of the ring.','cand',['caas','caat','cacs','cand','cahb','cs'],RT,['cand','caas'],{ghost:['caat'],hot:['cs']}),
 S('Along the crest','The bundle runs on the crest under the inferior bridging leaflet, then drops to the medial papillary muscle.','cahb',['cacs','cand','cahb','caib','capr'],RQ,['cahb','caib'],{ghost:['caib']}),
 S('Left branch','It fans out early over the left face of the septum.','cahb',['cacs','cand','cahb'],LT,['cahb'],{}),
 S('Three routes for the patch','Left of the node, through the mouth of the coronary sinus, or right of the sinus.','casl',['cacs','caas','casl','cand','cahb','caib','cs'],[-1,.3,-.1],['casl','cand'],{hot:['cs','cand']})]});
const ZL=['cazl','calm','cazs'];
tours.push({n:'Repair of complete AVSD: two patches',d:'Ventricular patch, valve, then atrial patch',g:'op',s:[
 S('Ventricular patch','On the right face of the septum. Set back from the edge below, close to it above.','cavs',['cacs','cavs','cahb','cand'],RQ,['cavs']),
 S('Leaflets on the patch','The straight edge holds the leaflets where they closed before the repair.','cazl',['cacs','cavs','cazl','calm','caan','carm','cahb'],[-.9,.4,.3],['cavs','cazl']),
 S('Zone of apposition closed','Interrupted stitches from the septal end to the first cords.','cazs',['cacs','cawl','caav2',JN,...ZL,'caan','carm','cavs'],EF,['cazl','calm']),
 S('Atrial patch, sinus to the left','The lower edge swings right of the coronary sinus and node.','capa',['cacs','caas','capa','cazl','calm','caan','carm','cand','cs'],[-1,.3,.15],['capa','cand'],{hot:['cand']}),
 S('Atrial patch, sinus to the right','The other choice: shallow stitches on the left of the node.','capb',['cacs','caas','capb','cazl','calm','caan','carm','cand','cs'],[-1,.3,.15],['capb','cand'],{hot:['cs','cand']}),
 S('Finished','Two sheets, one line of leaflet held between them.','cavs',['cacs','caas','capa','cavs','cazl','cand','cahb'],[-.9,.15,.55],['capa','cavs'])]});
tours.push({n:'Repair of complete AVSD: modified single patch',d:'Leaflets brought down to the crest',g:'op',s:[
 S('Stitches in the right face','Pledgets below the crest, further down toward the node end.','camq',['cacs','camq','cand','cahb'],RQ,['camq']),
 S('Leaflets down','Each stitch passes through a bridging leaflet, which closes the ventricular hole.','cams',['cacs','camq','cams','calm','caan','carm'],[-.8,.45,.45],['cams','camq']),
 S('One patch for the atria','The same stitches go on through the patch and a strip.','camp',['cacs','caas','camq','cams','camp','cand'],[-.95,.25,.4],['camp','camq']),
 S('Effect on the outlet','From the left ventricle: the superior leaflet now sits on the crest, beside the way out.','cams',['cacs','cams','calm','caav2','caao'],LT,['cams','cacs'])]});
const TVv=['atl','ptl','stl'],PVv=['pvla','pvra','pvp'];
const D0=['cadw','cadsm','cados','cadao','cadav',...TVv,...PVv,'pt'];
tours.push({n:'Double outlet right ventricle: inside',d:'Two outlets, two muscular sleeves, one hole',g:'var',s:[
 S('Front wall removed','Both arteries leave the right ventricle. Aorta on the patient’s right, pulmonary trunk on the left.','cadw',[...D0,'cadvi'],A,['cadw']),
 S('Subaortic hole','The only way out of the left ventricle, here beneath the aortic outlet.','cadra',[...D0,'cadra'],A,['cadra','cadav','cadsm']),
 S('Fork of the trabeculation','The hole sits between the two limbs.','cadsm',['cadw','cadsm','cadra',...TVv],RP,['cadsm','cadra']),
 S('Outlet septum','It stands between the outlets, inside the right ventricle. Here it leaves the hole to the aorta.','cados',[...D0,'cadra'],A,['cados','cadra','cadav']),
 S('Ventriculo-infundibular fold','The fold keeps the arterial valves off the tricuspid valve and makes the sleeves.','cadvi',['cadw','cadvi','cadav','cadra',...TVv],RP,['cadvi','cadav','cadra']),
 S('Aortic valve on its muscle','Raised to the level of the pulmonary valve.','cadav',[...D0],A,['cadav',...PVv]),
 S('Great arteries','Side by side is usual. The view from outside does not tell which artery the hole faces.','cadao',['cadw','cadao','cadav','pt',...PVv,'arch','rpa','lpa',...TVv],[0,.45,1],['cadao','pt']),
 S('Conduction','Node in its normal place, bundle along the lower back edge of the hole.','cadhb',['cadw','cadhb','cadra',...TVv],[-.75,.35,.8],['cadhb','cadra'],{ghost:['stl','atl']})]});
const DT=['cadwt','cadot','cadaq','cadpt','cadvt',...TVv];
tours.push({n:'Double outlet right ventricle: where the hole points',d:'Subpulmonary, doubly committed, non-committed',g:'var',s:[
 S('Taussig–Bing','The hole is high and forward, under the pulmonary valve.','cadrp',[...DT,'cadrp'],A,['cadrp','cadvt']),
 S('Opened heart','Parallel outlets. Only the pulmonary one opens over the hole.','cadwt',[...DT],A,['cadwt']),
 S('Outlet septum turned','Fixed at the back, it walls the aorta off from the hole.','cadot',[...DT,'cadrp'],A,['cadot','cadrp']),
 S('Aorta level with the trunk','Side by side or slightly in front.','cadaq',['cadwt','cadft','cadaq','cadpt'],[.05,.5,1],['cadaq','cadpt']),
 S('Two valves at one height','The pulmonary leaflets roof the hole.','cadvt',['cadwt','cadvt','cadrp','cadot',...TVv],[.1,.35,1],['cadvt','cadrp']),
 S('Pulmonary trunk astride','Seated partly over the left ventricle.','cadpt',[...DT],[.45,.3,1],['cadpt','cadvt']),
 S('Doubly committed','Wide, and right under both valves.','cadrd',['cadwd','cadrd','cadsm','cadao','cadav',...TVv,...PVv,'pt'],A,['cadrd','cadav','cadsm']),
 S('No outlet septum','The two arterial valves touch.','cadwd',['cadwd','cadav',...PVv,...TVv],A,['cadwd']),
 S('Non-committed','Low, behind the tricuspid valve and far from both arteries.','cadrn',['cadwn','cadrn','cadsm','cados','cadao','cadav',...TVv,...PVv,'pt'],A,['cadrn','cadsm',...TVv],{ghost:['stl']}),
 S('The long way round','Everything between hole and aorta has to be crossed or removed.','cadwn',['cadwn','cadrn','cadsm','cados','cadao','cadav',...TVv,...PVv,'pt'],RP,['cadwn'])]});
tours.push({n:'Repair of double outlet right ventricle',d:'Tunnel to the aorta, or switch for Taussig–Bing',g:'op',s:[
 S('Plan the tunnel','Subaortic hole. Measure from tricuspid to pulmonary valve: that is the room for a tunnel.','cadra',[...D0,'cadra','cadhb'],A,['cadra','cadav',...PVv]),
 S('Tunnel to the aorta','The patch is the front half. Lower stitches keep back from the edge, over the bundle.','cadtu',['cadw','cadtu','cadao','cadav','cadhb','cados',...TVv,...PVv,'pt'],A,['cadtu','cadav']),
 S('Taussig–Bing: join to the pulmonary valve','Left ventricular blood is led to the pulmonary root.','cadtp',['cadwt','cadtp','cadaq','cadpt','cadvt','cadot',...TVv],A,['cadtp','cadvt']),
 S('Heart before the switch','Two trunks side by side, seen from the front.','cadft',['cadwt','cadft','cadaq','cadpt','arch','rpa','lpa'],[.05,.2,1],['cadft','cadaq']),
 S('New aorta','The pulmonary root now carries the ascending aorta.','cadna',['cadwt','cadft','cadna','cadnp','arch'],[.35,.6,1],['cadna','cadnp']),
 S('New pulmonary artery','From the old aortic root. The bifurcation is shown in front of the aorta.','cadnp',['cadwt','cadft','cadna','cadnp','arch'],[0,.45,1],['cadna','cadnp'])]});
const KV=['cagl','cagr','cags'],KA=['rab','raa','svcj','ivcj','lab','laa','svc','ivc','rpa','lpa','lspv','lipv','rspv','ripv'];
tours.push({n:'Corrected transposition: the chambers',d:'Normal atria on mirror-image ventricles',g:'var',s:[
 S('From the front','Aorta in front and to the left. The left ventricle is on the patient’s right.','cagao',[...KV,...KA,'cagao','cagpt','caglc','cagrc','dta'],[.05,.15,1],['cagl','cagr','cagao']),
 S('Right-sided left ventricle','Right atrium to mitral valve to left ventricle to lungs.','cagl',[...KV,...KA,'cagao','cagpt'],[-.55,.15,1],['cagl','rab'],{plain:0}),
 S('Left-sided right ventricle','Left atrium to tricuspid valve to right ventricle to aorta.','cagr',[...KV,...KA,'cagao','cagpt'],[.85,.15,.75],['cagr','lab'],{plain:0}),
 S('Pulmonary trunk behind','To the right of the aorta and behind it. The trunks do not cross.','cagpt',['cagl','cagr','cags','cagao','cagpt','rpa','lpa'],[-.7,.45,.8],['cagpt','cagav','cagpv']),
 S('Valves from above','Mitral on the right, tricuspid on the left, pulmonary valve wedged between them.','cagpv',[...KV,'cagmv','cagtv','cagpv','cagav'],EF,['cagmv','cagtv','cagpv'],{plain:0}),
 S('Aortic valve','Raised on muscle in front, away from the inlet valves.','cagav',[...KV,'cagpv','cagav'],[-.1,1,.35],['cagav','cagpv'],{plain:0}),
 S('Right-sided coronary artery','The left coronary, crossing in front of the pulmonary outlet.','caglc',[...KV,'cagpt','cagao','caglc','cagrc','raa','rab','svcj'],[-.35,.4,1],['caglc'],{plain:0}),
 S('Left-sided coronary artery','The right coronary, in the left groove.','cagrc',[...KV,'cagpt','cagao','caglc','cagrc','lab','laa'],[1,.15,.25],['cagrc'],{plain:0})]});
tours.push({n:'Corrected transposition: septum, node and bundle',d:'Why the bundle runs in front',g:'var',s:[
 S('Two septa part company','Atrial and ventricular septa agree at the crux and diverge in front. The pulmonary valve fills the gap.','cagma',['cags','cagr','cagl','ias','cagpv','cagmv','cagtv','cagma'],[-.5,.65,-.6],['cagma','cagpv','cagmv'],{ghost:['ias']}),
 S('Node at the front','Under the mouth of the right appendage, at the front of the mitral ring.','cagnd',['cags','cagr','cagl','cagmv','cagpv','cagnd','caghb','ias','avn'],[-.6,.75,-.1],['cagnd','cagmv','cagpv'],{ghost:['cagl'],hide:[]}),
 S('Round the pulmonary outlet','Just under the valve, across the front, then down the septum.','caghb',['cags','cagpv','cagnd','caghb','cagmv'],[-.6,.3,.9],['caghb','cagpv']),
 S('Septal defect','Right side of the septum. The bundle follows the upper and front edge.','caghd',['cags','cagpv','cagnd','caghb','caghd'],[-.95,.1,.45],['caghd','cagpv','cagnd']),
 S('Septum from the right','Left bundle branch spreads here, on the side of the left ventricle.','cags',['cags','cagnd','caghb','cagpv'],[-.95,.1,.45],['cags']),
 S('Right-sided mitral valve','Opened left ventricle. The front end of the valve hides the hole from the atrium.','cagmv',['cags','cagmv','cagmp','cagpv','caghb','cagnd','cagr'],[-.75,.15,.75],['cagmv','cagmp'],{hot:[]}),
 S('Its papillary muscles','Both on the free wall, none on the septum.','cagmp',['cags','cagmv','cagmp','cagr'],[-.45,.1,1],['cagmp','cagmv'])]});
tours.push({n:'Corrected transposition: the systemic valve',d:'Left-sided tricuspid valve and Ebstein-like form',g:'var',s:[
 S('Left-sided tricuspid valve','Three leaflets with cords to the septum, facing systemic pressure.','cagtv',['cags','cagtv','cagtp','cagav'],[1,.2,.25],['cagtv','cagtp']),
 S('Septal muscles and moderator band','They prove this is a right ventricle.','cagtp',['cags','cagtv','cagtp','cagav'],[.8,.1,.75],['cagtp','cags']),
 S('Ebstein-like valve','Septal and inferior leaflets hinge inside the ventricle, on short cords.','cageb',['cags','cageb','cagan','cagav'],[1,.2,.1],['cageb','cagan']),
 S('Ring and leaflets','The gap between the ring and the leaflet hinge is the atrialised part.','cagan',['cags','cageb','cagan'],[.55,.25,-.9],['cageb','cagan'])]});
tours.push({n:'Corrected transposition: closing the hole',d:'Stitches on the side away from the bundle',g:'op',s:[
 S('Through the mitral valve','Right atrium open. The hole lies behind the front end of the valve.','caghd',['cags','cagr','cagl','cagmv','caghd','caghb','cagnd','cagpv'],[-.85,.45,.1],['cagmv','caghd','cagpv'],{ghost:['cagl']}),
 S('What must be missed','The bundle is on the near side, above and in front of the hole.','caghb',['cags','caghd','caghb','cagnd','cagpv'],[-.95,.15,.45],['caghd','cagnd']),
 S('Patch from the near side','Above and in front the stitches disappear through the hole. Behind and below they show.','cagvp',['cags','cagvp','caghb','cagnd','cagpv'],[-1,-.15,.3],['cagvp']),
 S('Patch from the far side','From the right ventricle the front and upper stitches lie on this face.','cagvp',['cags','cagvp','cagav','caghb'],[1,.2,.35],['cagvp','cagav'])]});
tours.push({n:'Double switch',d:'Venous switch with an arterial switch or a Rastelli tunnel',g:'op',s:[
 S('Venous half','Inside the atria: caval blood to the tricuspid valve on the left, pulmonary venous blood to the mitral valve on the right.','cabmu',['cabmu','cabfv','cabfp','cagmv','cagtv','cabse'],[-1,.25,.3],['cabmu','cagmv'],{hide:[]}),
 S('Arterial switch: new aorta','The pulmonary root carries the aorta. The left ventricle now feeds the body.','cagna',[...KV,'rab','raa','svcj','ivcj','lab','laa','svc','cagna','cagnp','cagbt','caglc','cagrc','dta'],[-.3,.35,1],['cagna','cagnp','cagl'],{hide:['cagao']}),
 S('Coronaries moved','Each opening goes across with a collar of wall.','cagbt',[...KV,'cagna','cagbt','caglc','cagrc'],[.1,.45,1],['cagbt','cagl'],{ghost:['cagr'],plain:0}),
 S('New pulmonary artery','From the old aortic root, brought in front of the new aorta.','cagnp',[...KV,'svc','cagna','cagnp','cagbt','rpai','lpai'],[0,.6,1],['cagnp']),
 S('Rastelli: tunnel','With pulmonary stenosis. From the hole to the aortic valve inside the right ventricle.','cagra',['cags','cagl','cagra','cagav','cagtv','cagpv'],[.95,.25,.55],['cagra','cagav'],{hide:[]}),
 S('Rastelli: conduit','From the right ventricle to the pulmonary arteries, shown on the left of the aorta.','cagco',[...KV,'rab','raa','svcj','cagao','cagco','rpa','lpa','svc','laa','lab'],[.45,.25,1],['cagco','cagao','cagr']),
 S('Hemi-Mustard and Glenn','Only the inferior caval vein is baffled. The superior caval vein goes to the lung artery.','cabhm',['cabhm','cabse','cabaw','ogln','rpa','ivc','svc'],[-1,.2,.45],['cabhm','ogln'],{hide:['svc']})]});
const AX=['cabaw','cabse','lab','laa'];
tours.push({n:'Mustard atrial switch',d:'One patch, two channels',g:'op',s:[
 S('Atrium open','Stay in front of the terminal groove. Koch’s triangle is off limits.','cabaw',['cabaw','ias','lab','laa','svcj','ivcj','koch','cs','san','tv'],[-1,.1,.3],['cabaw'],{hide:['cht']}),
 S('Septum out','Left and right atria are now one room. The left pulmonary veins are seen across it.','cabse',['cabaw','cabse','lab','tv','mv'],[-1,.15,.2],['cabse','cabaw'],{hide:['cht','chm']}),
 S('The baffle','Two legs from the caval veins meet over the mitral valve.','cabmu',['cabaw','cabse','cabmu','lab','tv'],[-1,.12,.3],['cabmu','cabaw'],{hide:['cht'],ghost:['cabaw']}),
 S('Caval blood','Inside the patch to the mitral valve.','cabfv',['cabmu','cabfv','mv','tv'],[-.55,.15,1],['cabmu','mv'],{ghost:['cabmu'],hide:['cht','chm']}),
 S('Pulmonary venous blood','Behind and round the crotch to the tricuspid valve.','cabfp',['cabmu','cabfp','mv','tv','lspv','lipv','rspv','ripv'],[-1,.3,.35],['cabmu','tv'],{hide:['cht','chm']}),
 S('In transposition','Right ventricle to aorta, left ventricle to lungs. The switch is inside the atria only.','cabmu',['cabmu','cabfv','cabfp','rvin','rvap','rvout','lv1','lv7','lv13','vtgx','vtgp','mv','tv'],[-.5,.2,1],['cabmu','vtgx','rvout'],{ghost:['rvin','rvap','rvout','lv1','lv7','lv13'],hide:['cht','chm']})]});
tours.push({n:'Senning atrial switch',d:'Three flaps of the patient’s own atrium',g:'op',s:[
 S('Two parallel cuts','Right atrium in front of the terminal groove, left atrium in front of the right pulmonary veins.','cabin',['rab','raa','svcj','ivcj','ias','lab','svc','ivc','rspv','ripv','cabin','san'],[-1,.1,-.05],['rab','lab'],{ghost:[]}),
 S('Septal flap','Laid back in front of the left pulmonary veins, as the back wall of the caval channel.','cabsf',['cabsf','cabse','lab','lspv','lipv','mv'],[-1,.15,.45],['cabsf','lab'],{hide:['chm'],plain:0}),
 S('Back flap of right atrium','Sewn to the front rim of the septum. It roofs the channel.','cabsr',['cabsf','cabsr','cabse','lab','tv'],[-1,.15,.35],['cabsr','cabsf'],{hide:['cht'],plain:0}),
 S('Front flap of right atrium','Drawn over the caval veins to the edge of the left atrium. The sinus node ends up inside.','cabso',['cabsr','cabso','raa','svcj','ivcj','lab','rspv','ripv','svc','ivc','san'],[-1,.15,.15],['cabso','lab'],{plain:0}),
 S('Two channels','Caval blood within, pulmonary venous blood between channel and outer wall.','cabfp',['cabsf','cabsr','cabfv','cabfp','mv','tv'],[-1,.25,.4],['cabsr','tv'],{hide:['cht','chm']})]});
}
}
// ---- module cb
{const AV_=['bca','lcca','lsa','rcca','rsa'],ATR=['rab','raa','svcj','ivcj','lab','laa','svc','ivc'],PVS=['lspv','lipv','rspv','ripv'];
const TF=['cbtfa','cbtff','cbtfo','cbtfp','cbtfw','cbtfk','rab','raa','svcj','ivcj','lab','laa','ladm','rcam','bca','lcca','lsa','arch','dta','svc'],MB=['arch','bca','lcca','lsa','dta'];
const AB=['bca','lcca','lsa','rcca','rsa'];
const EBH=['cbeba','cbebs','cbebh','cbebt','cbebw','cbebr','pt'];
const BS=['rvin','rvap','rvout','lv1','lv2','lv3','lv4','lv5','lv6','lv7','lv8','lv12','aml','pml','atl','ptl','stl'],RB=['cbrt','cbrp','cbrl',...BS],SW=x=>[...BS,'ladm','rcam',...x];
const HL=['cbhl',...ATR,...AV_,'rpa','lpa','dta','tv'];
tours.push(
 {n:'Hypoplastic left heart',d:'Small aorta, slit ventricle, duct-dependent arch',g:'var',s:[
  {n:'Two great arteries, one job',t:'A wide pulmonary trunk runs through the duct into the descending aorta. The thread beside it is the ascending aorta, filled backward and feeding only the coronaries.',sel:'cbhla',show:HL,hide:['tv'],dir:[-.15,.25,1],focus:['cbhla','cbhld']},
  {n:'Duct and coarctation',t:'The arch widens toward the duct. A coarctation beside it is present in about four out of five.',sel:'cbhld',show:HL,hide:['tv'],dir:[1,.25,.45],focus:['cbhla','cbhld']},
  {n:'The right ventricle makes the apex',t:'It is thick and about three times its normal volume. The left ventricle is tucked behind on the left.',sel:'cbhlr',plain:1,show:HL,hide:['tv'],dir:[.35,.1,1],focus:['cbhlr']},
  {n:'Slit left ventricle',t:'Cut through both ventricles. The left is a thick shell around a slit. With both valves shut it is a dead end.',sel:'cbhll',plain:1,show:[...HL,'rspv','ripv','lspv','lipv'],cut:'a4c',focus:['cbhlr']},
  {n:'White lining',t:'Fibroelastosis lines the cavity and stiffens it.',sel:'cbhle',show:['cbhll'],ghost:['cbhll'],dir:[.9,.5,.2],focus:['cbhll']},
  {n:'The only way out of the left atrium',t:'Pulmonary venous blood crosses a stretched hole in a thick, bulging septum. If it is tight, the lungs flood.',sel:'cbhls',show:['cbhls','ias','svcj','ivcj','rab','tv','cs','koch','lab'],hide:['fossa','limbus'],ghost:['rab','ias'],dir:'tricuspid',focus:['cbhls','koch']}]},
 {n:'Norwood operation',d:'Septum, new aorta, source of lung flow',g:'op',s:[
  {n:'Atrial septectomy',t:'The whole floor of the fossa is cut out. Stop at the rim: in front and below lie the node and bundle, above and behind the cut leaves the heart.',sel:'cbnws',show:['cbnws','ias','svcj','ivcj','rab','tv','cs','koch','avn','his','lab'],hide:['fossa','limbus'],ghost:['rab','ias'],dir:'tricuspid',focus:['cbnws','koch']},
  {n:'Divide the pulmonary trunk',t:'Cut above the commissures and below the right branch. There is little room between them. The lower end becomes the new aortic root.',sel:'cbnwt',show:['cbnwt','cbhla','cbhlr','cbhll','rpa','lpa','cbnwc','dta',...ATR,...AV_],dir:[.05,.35,1],focus:['cbnwt','cbhla']},
  {n:'Join the small aorta',t:'Opened down to the marked point and sewn to the side of the new root. This channel is the whole coronary supply, so it is probed before it is closed.',sel:'cbnwa',show:['cbnwa','cbnwt','cbhlr','cbhll','rpa','lpa','cbnwc','raa','rab','svcj','laa','lab','lm','rcap'],ghost:['raa'],dir:[-.75,.5,.85],focus:['cbnwa','cbnwt']},
  {n:'Open the arch',t:'Along the under surface, past the duct, and on to healthy descending aorta. The roof with its branches stays.',sel:'cbnwn',show:['cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','dta',...ATR,...AV_],dir:[.9,.05,.65],focus:['cbnwn','cbnwt']},
  {n:'Patch the arch',t:'A long triangle of allograft, broad round the trunk and pointed beyond the duct. If it is too long it kinks.',sel:'cbnwp',show:['cbnwp','cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','dta','lmb','tr',...ATR,...AV_],dir:[.85,.15,.75],focus:['cbnwn','cbnwt']},
  {n:'Arterial shunt',t:'From the brachiocephalic to the right pulmonary artery. Flow runs off into the lungs in diastole and lowers coronary pressure.',sel:'obts',show:['obts','cbnwp','cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','dta','lab','laa','rab','raa','svcj','ivcj',...AV_],dir:[-.9,.4,.85],focus:['obts','cbnwn']},
  {n:'Or a ventricular conduit',t:'From the infundibulum to the closed confluence, left of the new aorta. Diastolic pressure is better kept, but the working ventricle has been cut.',sel:'cbnwr',show:['cbnwr','cbnwp','cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','dta',...ATR,...AV_],dir:[.6,.2,1],focus:['cbnwr','cbnwn','cbhlr']},
  {n:'The infundibular core',t:'A full-thickness plug of muscle comes out just below the pulmonary valve. A slit alone would close.',sel:'cbnwi',show:['cbnwi','cbnwt','cbhlr','pv','cbnwa','raa','laa'],ghost:['cbhlr','cbnwt'],dir:[.5,.25,1],focus:['cbnwi','pv']},
  {n:'Confluence',t:'With the trunk gone, a patch keeps right and left branches in one piece for the shunt now and the Glenn later.',sel:'cbnwc',show:['cbnwc','rpa','lpa','cbnwa','cbnwt','cbhlr','cbhll','raa','laa'],ghost:['cbnwa'],dir:[.1,.55,1],focus:['cbnwc','rpa']}]},
 {n:'Hybrid first stage, then Glenn and Fontan',d:'Bands and stent without bypass, and the later stages',g:'op',s:[
  {n:'Band both branches',t:'A cuff on each branch pulmonary artery protects the lungs. The small ascending aorta must not be pulled or squeezed.',sel:'cbhy',show:['cbhy','cbhla','cbhld','cbhlr','cbhll','dta',...ATR,...AV_],hide:['svc'],ghost:['cbhld'],dir:[-.1,.6,1],focus:['cbhy','cbhld']},
  {n:'Stent the duct',t:'Placed through the pulmonary trunk after the bands. Too long, and it covers a branch artery or shuts off backward flow to the arch.',sel:'cbhys',show:['cbhys','cbhy','cbhla','cbhld','cbhlr','cbhll','dta',...ATR,...AV_],ghost:['cbhld','cbhla'],dir:[1,.3,.5],focus:['cbhys','cbhla']},
  {n:'Second stage: Glenn',t:'The shunt or conduit is taken down and the SVC feeds the right pulmonary artery. After a hybrid, the Norwood arch repair is done at the same operation.',sel:'ogln',show:['ogln','cbnwp','cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','ta','dta','rbcv','lbcv','rab','raa','svcj','ivcj','ivc','lab','laa',...AV_],dir:[-.7,.3,1],focus:['ogln','rpa','cbnwt']},
  {n:'Third stage: Fontan',t:'The IVC joins through a conduit outside the heart. The right ventricle now pumps only to the body, through the pulmonary valve.',sel:'ofon',show:['ofon','ogln','cbnwp','cbnwn','cbnwt','cbnwa','cbhlr','cbhll','rpa','lpa','cbnwc','ta','dta','rbcv','lbcv','rab','raa','svcj','ivcj','ivc','lab','laa','rspv','ripv',...AV_],dir:[-1,.2,.8],focus:['ofon','ogln','cbhlr']}]},
 {n:'Coronary patterns in transposition',d:'Leiden numbers and seven arrangements',g:'var',s:[
  {n:'Number the sinuses',t:'Stand in the front sinus and look back at the pulmonary trunk. Sinus 1 is at your right hand, on the patient\u2019s left. Sinus 2 is at your left.',sel:'cbrt',show:RB,dir:[.12,1,.42],focus:['cbrt','cbrp']},
  {n:'Commissures back to back',t:'One commissure of each valve meets its neighbour where the roots touch. In 13\u201340% they are out of line, which changes where the buttons can go.',sel:'cbrl',show:RB,ghost:['cbrt','cbrp'],dir:[.12,1,.42],focus:['cbrt','cbrp']},
  ...[['Usual, 1LCx-2R','About 70%. Nothing passes behind the pulmonary root.','cbpu'],['Circumflex from sinus 2, 1L-2RCx','About 15%. The circumflex loops behind the pulmonary root and can kink when the button moves back.','cbpc'],['Inverted, 1R-2LCx','About 2%. The right coronary crosses in front of the aorta. The whole left coronary loops behind.','cbpi'],['Shared sinus 1, 1RL-2Cx','2\u20136%. Typical when the great arteries lie side by side.','cbpr'],['Single artery, 2RLCx','One opening for the whole heart. This one sends the left main behind.','cbps']].map(([n,t,sel],i)=>({n,t,sel,show:[...RB,sel,'ladm','rcam'],dir:i==1||i==4?[.3,1,-.3]:[.12,1,i==2?.2:.5],focus:['cbrt','cbrp']})),
  {n:'The loop from behind',t:'The circumflex lies in the transverse sinus, between the pulmonary root and the roof of the left atrium.',sel:'cbpc',show:[...RB,'cbpc','ladm','rcam','lab'],ghost:['lab'],dir:[.15,.75,-1],focus:['cbrp','cbrt']},
  {n:'Intramural left coronary',t:'Opens in sinus 2 beside the commissure and tunnels through the wall to sinus 1. From outside it looks normal.',sel:'cbpm',show:[...RB,'cbpm','cbpn','ladm','rcam'],ghost:['cbrt'],dir:[.3,1,-.25],focus:['cbrt']},
  {n:'What comes out in front',t:'Beyond the tunnel LAD and circumflex follow their usual course. Only the inside of the aorta gives it away.',sel:'cbpn',hot:['cbpm'],show:[...RB,'cbpm','cbpn','ladm','rcam'],dir:[.9,.7,.5],focus:['cbrt','cbrp']}]},
 {n:'Arterial switch, step by step',d:'Buttons, transfer, Lecompte, new roots',g:'op',s:[
  {n:'Before: aorta in front',t:'The aorta comes from the right ventricle, the pulmonary trunk behind it from the left. The coronaries leave the sinuses that face backward.',sel:'cbrp',show:[...RB,'cbpu','ladm','rcam'],dir:[.75,.75,.4],focus:['cbrt','cbrp']},
  {n:'Cut the buttons',t:'Divide the aorta above the junction, look inside, then take each opening with a wide cuff of sinus.',sel:'cbasb',show:SW(['cbasb','cbasx','cbrp']),dir:[.25,1,.5],focus:['cbasx','cbrp']},
  {n:'What is left in front',t:'Two gaps in the facing sinuses. The commissure between them stays.',sel:'cbasx',show:SW(['cbasb','cbasx','cbrp']),dir:[.35,.9,-.8],focus:['cbasx','cbrp']},
  {n:'Prepare the new aortic root',t:'Horseshoes are cut in the two facing sinuses of the old pulmonary root, clear of its commissures.',sel:'cbasy',show:SW(['cbasb','cbasy','cbasx']),dir:[.2,1,.55],focus:['cbasy','cbasx']},
  {n:'Move the coronaries back',t:'Left button to the left-facing sinus, right to the right-facing. The path should be a short, smooth curve.',sel:'cbase',show:SW(['cbase','cbasy','cbasx']),dir:[.3,1,.45],focus:['cbasy','cbasx']},
  {n:'Join the aorta behind',t:'The upper aorta passes behind the pulmonary bifurcation and is sewn to the new root.',sel:'cbasa',show:SW(['cbase','cbasy','cbasx','cbasa','arch','bca','lcca','lsa','dta','rab','svcj','lab']),dir:[.7,.4,.9],focus:['cbasy','cbasx','cbasa']},
  {n:'Fill the old sinuses',t:'Pericardial patches close the gaps in the front root. The transferred arteries lie just behind them.',sel:'cbasp',show:SW(['cbase','cbasy','cbasx','cbasa','cbasp']),ghost:['cbasa'],dir:[.75,.85,-.45],focus:['cbasx','cbasp','cbasy']},
  {n:'Lecompte',t:'The bifurcation is now in front of the aorta, with a branch down each side. Free them out to the hila or they stretch.',sel:'cbasm',show:SW(['cbase','cbasy','cbasx','cbasa','cbasp','cbasm','arch','bca','lcca','lsa','dta','svc','rpai','lpai','ta','rab','raa','svcj','lab','laa']),dir:[.1,.75,1],focus:['cbasm','cbasa']},
  {n:'Lecompte from the left',t:'New aorta behind, pulmonary trunk in front. Press on neither the left main nor the circumflex.',sel:'cbasm',show:SW(['cbase','cbasy','cbasx','cbasa','cbasp','cbasm','arch','bca','lcca','lsa','dta','lpai','laa']),ghost:['laa'],dir:[1,.3,.35],focus:['cbasm','cbasy']}]},
 {n:'Switch with a loop behind',d:'Circumflex from sinus 2 and the trapdoor',g:'op',s:[
  {n:'The problem',t:'Right coronary and circumflex share sinus 2. Moving that button straight back folds the circumflex.',sel:'cbpc',show:[...RB,'cbpc','ladm','rcam'],dir:[-.45,.9,-.6],focus:['cbrt','cbrp']},
  {n:'Trapdoor',t:'A flap hinged on its inner edge swings out to meet the button, so the button hardly turns.',sel:'cbast',show:SW(['cbasy','cbast','cbasu','cbasx']),dir:[-1,.9,-.35],focus:['cbasy']},
  {n:'A smooth curve',t:'The circumflex passes behind without a fold. Placing the button high on the root helps, so the trunk is cut as high as possible.',sel:'cbasu',show:SW(['cbasy','cbast','cbasu','cbasx']),dir:[-.1,.8,-1],focus:['cbasy']}]},
 {n:'Ebstein malformation',d:'Rotated hinge, sail leaflet, atrialised ventricle',g:'var',s:[
  {n:'The hinge has turned',t:'From the right atrium. Septal and inferior leaflets leave the wall far below the true annulus. The hinge is normal only at the membranous septum and in front.',sel:'cbebh',show:['cbebh','cbebt','cbeba','cbebs','cbebw','cbebr','cs','koch','memb'],dir:[-1,.35,-.35],focus:['cbebt','cbebh']},
  {n:'Displaced septal and inferior leaflets',t:'Short, thick and stuck down. Seen with the free wall made clear.',sel:'cbebs',show:EBH,ghost:['cbebr','cbebw'],dir:[-.35,-.35,1],focus:['cbebs','cbeba','cbebt']},
  {n:'The sail',t:'The anterosuperior leaflet keeps its hinge at the annulus and billows toward the outflow.',sel:'cbeba',show:[...EBH,'rab','svcj','ivcj'],ghost:['cbebr','cbebw','rab','svcj','ivcj'],dir:[-.1,.25,1],focus:['cbeba','cbebt']},
  {n:'Atrialised ventricle',t:'Thin, smooth, dilated wall between the two lines. The right coronary artery lies on it.',sel:'cbebw',show:['cbebw','cbebr','cbebt','rca','pda','rab','raa','svcj','ivcj','lv4','lv10','lv15','lv3','lv9'],dir:[-.75,-.75,.55],focus:['cbebw','cbebr']},
  {n:'What still works',t:'The outflow, the apex and the space under the sail. This ventricle is thin and dilated too.',sel:'cbebr',show:['cbebw','cbebr','rab','raa','svcj','ivcj','rca','pt','aao','laa','lab','lad'],dir:[-.1,.05,1],focus:['cbebr']},
  {n:'The junction that never moved',t:'The true annulus, with coronary sinus and triangle of Koch, still marks the node and bundle.',sel:'cbebt',show:['cbebt','cbebh','cbebs','cbeba','cs','koch','avn','his','rca','memb'],dir:[-1,.3,-.3],focus:['cbebt','koch']},
  ...[['Type A','Slight displacement. The working ventricle is adequate.','cbeca'],['Type B','Large atrialised part, mobile sail.','cbecb'],['Type C','The sail is tied down along its edge and blocks the way to the outflow.','cbecc'],['Type D','A sac lines nearly the whole ventricle. Only the infundibulum pumps.','cbecd']].map(([n,t,sel])=>({n:'Carpentier '+n.toLowerCase().replace(/ (.)$/,(m,c)=>' '+c.toUpperCase()),t,sel,plain:1,show:[sel,sel+'z','cbebr','cbebt','pt'],ghost:['cbebr','pt'],dir:[-.8,-.75,.6],focus:['cbebr']}))]},
 {n:'Cone repair',d:'Detach, turn, fold, reattach',g:'op',s:[
  {n:'Detach',t:'Start at 12 o\u2019clock on the sail, a few millimetres from the annulus. Go clockwise and carry on round the displaced hinge.',sel:'cbcni',show:['cbcni','cbebt','cbeba','cbebs','cbebw','cbebr','cs','koch'],dir:[-1,.35,-.2],focus:['cbebt','cbcni']},
  {n:'Fold the thin wall',t:'A triangle from apex to groove. Bites are shallow, because the right coronary crosses its wide end.',sel:'cbcnp',show:['cbcnp','cbebt','cbebw','cbebr','rca','cs','koch'],dir:[-.8,.6,-.4],focus:['cbebt','cbcnp']},
  {n:'Close the cone',t:'The inferior leaflet turns clockwise to meet the septal leaflet. The seam makes a full circle of tissue.',sel:'cbcnm',show:['cbcnm','cbcnl','cbebt','memb','koch','cs'],dir:[-1,.45,-.1],focus:['cbcnl']},
  {n:'The finished cone',t:'Wide at the annulus, narrow at the tip, still on its own cords.',sel:'cbcnl',plain:1,show:['cbcnl','rvin','rvap','rvout','rab','svcj','ivcj'],ghost:['rvin','rvap','rvout','rab','svcj','ivcj'],dir:[-.3,.05,1],focus:['cbcnl','rvin']},
  {n:'Reattach',t:'Round the true annulus. Beside the septum the line drops just below it, away from node and bundle.',sel:'cbcnr',hot:['avn','his'],show:['cbcnr','cbcnl','koch','avn','his','cs','memb','rca'],dir:[-1,.3,-.3],focus:['cbcnr','koch']},
  {n:'Band',t:'Supports the front and floor of the annulus and leaves the conduction area open.',sel:'cbcnb',show:['cbcnb','cbcnl','koch','avn','his','cs','memb','rca'],dir:[-1,.3,-.15],focus:['cbcnb','koch']}]},
 {n:'Tetralogy of Fallot',d:'One shift, four results',g:'var',s:[
  {n:'From the front',t:'A big aorta sits forward and hides a small pulmonary trunk. The right ventricle is as thick as the left.',sel:'cbtfa',show:[...TF.filter(k=>k!='cbtff'),'cbtfr'],dir:[.1,.2,1],focus:['cbtfa','cbtfr']},
  {n:'Outlet septum out of place',t:'Seen through a window in the outflow. The bar of muscle has swung forward, with a septal end on the left and a parietal end on the right.',sel:'cbtfo',show:TF,hide:['cbtfk'],dir:[.05,-.1,1],focus:['cbtfo']},
  {n:'The tight ring',t:'Between the outlet septum and the free wall. This is where most of the obstruction lies.',sel:'cbtfi',show:['cbtfi',...TF.filter(k=>k!='cbtff'),'cbtfr'],hide:['cbtfk'],ghost:['cbtfr'],dir:[-.9,.1,.6],focus:['cbtfo','cbtfi']},
  {n:'The defect and the aorta',t:'Look up through the defect and you see the aortic leaflets. On average half the aortic opening is over the right ventricle.',sel:'cbtfa',show:['cbtfa','cbtff','cbtfo','tv','aml','cbtfh'],hide:['cht'],ghost:['cbtfo'],dir:[-.2,-.6,1],focus:['cbtfo']},
  {n:'The bundle on the edge',t:'It runs along the lower edge toward the medial papillary muscle. Stitches stay back from this edge.',sel:'cbtfh',show:['cbtfa','cbtfr','cbtfo','cbtfh','stl','atl','avn'],ghost:['cbtfr'],dir:[-.35,-.1,1],focus:['cbtfh','cbtfo']},
  {n:'Small pulmonary valve and arteries',t:'Short trunk, thick valve, often two cusps.',sel:'cbtfp',show:[...TF.filter(k=>k!='cbtff'),'cbtfr'],ghost:['cbtfa'],dir:[.35,.7,1],focus:['cbtfp']},
  {n:'Two cusps',t:'Tethered at the commissures, which narrows the trunk just above as well.',sel:'cbtfw',show:['cbtfw','cbtfp','cbtfr'],ghost:['cbtfp'],dir:[.2,1,.5],focus:['cbtfw']},
  {n:'LAD from the right coronary',t:'About 5%. It crosses exactly where the outflow would be opened.',sel:'cbtfl',show:[...TF.filter(k=>k!='cbtff'),'cbtfr'],hide:['cbtfk'],dir:[-.05,.15,1],focus:['cbtfl','cbtfr']}]},
 {n:'Tetralogy repair',d:'Bands, patch, annulus, crossing LAD',g:'op',s:[
  {n:'Read the coronaries first',t:'Find the LAD and the large conus branch before choosing the incision.',sel:'cbtfk',show:[...TF.filter(k=>k!='cbtff'),'cbtfr'],dir:[.1,.15,1],focus:['cbtfr','cbtfk']},
  {n:'Incision',t:'Vertical and short. It stops below the annulus until the valve has been measured.',sel:'cbtrv',show:[...TF.filter(k=>k!='cbtff'),'cbtfr','cbtrv'],dir:[.05,.1,1],focus:['cbtrv','cbtfo']},
  {n:'Divide the bands',t:'Parietal band on the right, septal band on the left. The aortic root lies behind the parietal cut.',sel:'cbtrm',show:[...TF,'cbtrm'],hide:['cbtfk'],dir:[0,-.1,1],focus:['cbtfo','cbtrm']},
  {n:'Close the defect',t:'The patch leans forward at the top, so the left ventricle opens straight into the aorta.',sel:'cbtrp',show:[...TF.filter(k=>k!='cbtfo'),'cbtrp','stl','atl'],hide:['cbtfk'],dir:[-.1,-.15,1],focus:['cbtrp']},
  {n:'Where the stitches go',t:'Tricuspid leaflet at the back corner, septum well below the edge, then up beside the aortic leaflets.',sel:'cbtrs',hot:['cbtfh'],show:['cbtrs','cbtrp','cbtfh','cbtfa','stl','atl','avn','cbtfr'],ghost:['cbtfr','cbtrp'],dir:[-.45,-.1,1],focus:['cbtrp','cbtfh']},
  {n:'Transannular patch',t:'Used when the annulus is too small. It relieves the obstruction and leaves a leaking valve.',sel:'cbtrt',show:[...TF.filter(k=>k!='cbtff'),'cbtfr','cbtrt','cbtrp'],hide:['cbtfw'],dir:[.35,.3,1],focus:['cbtrt']},
  {n:'When the LAD is in the way',t:'A conduit starts below the artery and passes over it to the pulmonary arteries.',sel:'cbtrc',show:[...TF.filter(k=>k!='cbtff'),'cbtfr','cbtfl','cbtrc'],hide:['cbtfk'],dir:[-.45,.2,1],focus:['cbtrc','cbtfl']}]},
 {n:'Pulmonary atresia and unifocalisation',d:'Collaterals joined to the true arteries',g:'op',s:[
  {n:'Thread-like true arteries',t:'A blind trunk and two tiny branches behind a large aorta.',sel:'cbmpn',show:['cbmpn','cbtfa','cbtfr','cbtfo','cbtfk',...MB],ghost:['cbtfa'],dir:[.15,.45,1],focus:['cbmpn']},
  {n:'Collaterals from the aorta',t:'Winding arteries, mostly from the upper descending aorta, each to its own part of the lung. Seen from behind.',sel:'vmap',show:['vmap','cbmpn','dta','arch','tr','rmb','lmb','bi','lllb','lulb','rulb','eso'],ghost:['eso'],dir:[.05,.15,-1],focus:['vmap']},
  {n:'Clip at the source',t:'Every one is controlled before bypass, or blood runs off into the lungs.',sel:'cbufk',show:['cbufk','cbufs','dta','arch','tr','rmb','lmb','bi','eso','cbmpn'],ghost:['eso'],dir:[-.05,.1,-1],focus:['cbufk']},
  {n:'Stumps',t:'The cut ends stay on the descending aorta. The other ends are carried forward behind the hilum.',sel:'cbufs',show:['cbufk','cbufs','cbufu','dta','arch','tr','rmb','lmb','bi','eso'],ghost:['eso'],dir:[.55,.2,-1],focus:['cbufs','cbufu']},
  {n:'Join them side to side',t:'Along the back of the central arteries, from the midline out to each lung.',sel:'cbufu',show:['cbufu','cbtfr','tr','rmb','lmb','bi','lab','rab','svcj','svc','arch','dta','lspv','rspv','raa','laa'],ghost:['svc'],dir:[.05,.75,1],focus:['cbufu']},
  {n:'Widen the front',t:'One long patch from hilum to hilum.',sel:'cbufp',show:['cbufu','cbufp','cbtfr','cbtfa','lab','laa','rab','raa','svcj','svc','arch','dta'],ghost:['svc','cbtfa'],dir:[.05,.6,1],focus:['cbufp']},
  {n:'Connect the ventricle',t:'A valved conduit from the right ventricle. The defect is closed only if the rebuilt arteries take full flow at low pressure.',sel:'cbtrc',show:['cbtrc','cbufu','cbufp','cbtfr','cbtfa','cbtfk','lab','laa','rab','raa','svcj','ivcj','svc','ivc',...MB],ghost:['svc'],dir:[.45,.3,1],focus:['cbtrc','cbtfr']}]},
 {n:'Coarctation and duct repair',d:'Resection, sliding join, ties and nerve',g:'op',s:[
  {n:'The shelf',t:'On the wall opposite the duct, just beyond the left subclavian. The aorta widens below it.',sel:'vcoa',show:['vcoa','aao',...AB,'la_','pt','lpa','vag','rln'],dir:[1,.2,.1],focus:['la_','lsa','lpa']},
  {n:'Lines of resection',t:'Take out the shelf and all ductal tissue. The cut under the arch runs as far as the left carotid.',sel:'cbcox',show:['cbcox','vcoa','aao',...AB,'pt','lpa','vag','rln'],dir:[1,.1,-.05],focus:['cbcox']},
  {n:'Slide up and join',t:'The descending aorta goes under the arch. The long slanting join widens the arch and shares the tension.',sel:'cbcos',show:['cbcor','aao',...AB,'pt','lpa','lmb','tr','vag','rln'],dir:[1,-.05,.1],focus:['cbcos','lpa']},
  {n:'Tie the duct',t:'One tie at each end. The recurrent nerve turns under the duct and climbs behind it.',sel:'cbdut',hot:['rln'],show:['cbdut','vpda','aao','arch','dta',...AB,'pt','lpa','vag','rln','phr'],dir:[1,.1,.35],focus:['vpda']}]},
 {n:'Interrupted arch, types A to C',d:'Where the gap lies, and the repair',g:'var',s:[
  {n:'Type A',t:'The gap is beyond the left subclavian. About 40%. The widest gap of the three.',sel:'cbiaa',show:['cbiaa','cbiad',...AB,'pt','rpa','tr'],ghost:['tr'],dir:[1,.2,.45],focus:['cbiaa','lsa']},
  {n:'Type B',t:'Between left carotid and left subclavian. About 55%, and nearly always with a septal defect.',sel:'vint',show:['vint','bca','rcca','rsa','pt','rpa','dta','tr'],ghost:['tr'],dir:[1,.2,.45],focus:['vint']},
  {n:'Type C',t:'Rare. The ascending aorta feeds only the brachiocephalic artery.',sel:'cbica',show:['cbica','cbicd','cbiad',...AB,'pt','rpa','tr'],ghost:['tr'],dir:[1,.25,.6],focus:['cbica','cbicd']},
  {n:'What hangs on the duct in type C',t:'Left carotid, left arm and lower body all fill through it.',sel:'cbicd',hot:['cbiad'],show:['cbica','cbicd','cbiad',...AB,'pt','rpa','tr'],ghost:['tr'],dir:[1,.1,-.1],focus:['cbicd','cbica']},
  {n:'Repair',t:'The descending aorta is brought up to the ascending aorta. The left main bronchus runs beneath the new arch and must not be pinched.',sel:'cbird',show:['cbird','vina','vins','bca','rcca','rsa','pt','rpa','lpa','tr','lmb','rmb'],dir:[1,.1,.3],focus:['vina','lmb','vins']}]},
 {n:'Sling and circumflex arch repair',d:'Moving vessels away from the airway',g:'op',s:[
  {n:'Sling',t:'The left pulmonary artery hooks over the right main bronchus and passes between trachea and oesophagus.',sel:'vslg',show:['vslg','rpa','pt','tr','rmb','lmb','bi','rulb','voes'],ghost:['pt','voes'],dir:[-.35,.6,-.8],focus:['vslg','rmb']},
  {n:'Move it to the front',t:'Cut from the right artery, drawn out from behind the trachea and joined to the pulmonary trunk.',sel:'cbslr',show:['cbslr','rpa','pt','tr','rmb','lmb','bi','rulb','voes','phr','lpai'],hide:[],dir:[.75,.45,1],focus:['cbslr','lmb']},
  {n:'Circumflex aorta',t:'The arch goes over the right main bronchus, then behind the oesophagus to come down on the left.',sel:'cbcia',show:['cbcia','voes','tr','rmb','lmb','pt','lpa','cbcil'],dir:[-.35,.45,-1],focus:['tr','rmb','lmb','lpa'].slice(1)},
  {n:'The ligament',t:'It closes the ring on the left. Cutting it alone leaves the arch pressing from behind.',sel:'cbcil',show:['cbcia','voes','tr','rmb','lmb','pt','lpa','cbcil'],ghost:['pt'],dir:[1,.3,-.25],focus:['cbcil','lmb']},
  {n:'Stump on the right',t:'The arch is cut beyond the right subclavian and closed. The space behind the oesophagus is empty.',sel:'cbcus',show:['cbcu','voes','tr','rmb','lmb','pt','lpa'],dir:[-.45,.4,-1],focus:['cbcus','lmb','lpa']},
  {n:'New arch in front',t:'The descending aorta now crosses in front of trachea and oesophagus to the ascending aorta.',sel:'cbcuj',show:['cbcu','voes','tr','rmb','lmb','pt','lpa'],dir:[.6,.5,1],focus:['cbcus','lmb','lpa']}]},
 {n:'Left heart obstructions',d:'Supravalvar, subaortic, mitral, atrial, and a ruptured sinus',g:'var',s:[
  {n:'Supravalvar stenosis',t:'An hourglass above the sinuses. The ring pulls the commissures together.',sel:'cbsva',plain:1,show:['cbsva','lm','lad','cx','rca','arch','bca','lcca','lsa','lv1','lv2','lv7','lv8','mv'],hide:['chm'],dir:[-.6,.2,1],focus:['cbsva']},
  {n:'Inside the ridge',t:'Much tighter inside than outside. The coronary openings lie just below it and can be shut off by a stuck leaflet.',sel:'cbsvr',hot:['lm','rca'],show:['cbsva','cbsvr','rcc','lcc','ncc','lm','rcap','ladp','cx','aml'],ghost:['cbsva'],dir:[-.7,.35,1],focus:['cbsvr','rcc','lcc']},
  {n:'Three-patch repair',t:'A triangle in every sinus, set away from the coronary openings, makes the junction round again.',sel:'cbsvb',show:['cbsvb','cbsvc','lm','lad','cx','rca','rcc','lcc','ncc','arch','bca','lcca','lsa','mv'],hide:['chm'],dir:[-1,.35,.5],focus:['cbsvb']},
  {n:'The new junction',t:'Its width should match the annulus or fall 10\u201315% short of it.',sel:'cbsvc',show:['cbsvb','cbsvc','lm','ladp','cx','rcap','rcc','lcc','ncc'],dir:[.1,1,.35],focus:['cbsvb']},
  {n:'Subaortic shelf',t:'Peeled off whole. It starts over the bundle and may reach the mitral leaflet.',sel:'vshf',show:['vshf','heart','aao','his','lbb'],hide:['cond','crista','limbus','fossa','koch','todaro','efat'],cut:'lax',focus:['vshf','av','aml']},
  {n:'Parachute mitral valve',t:'Every cord runs to one papillary muscle. The other is missing.',sel:'cbpmm',show:['cbpmm','aml','pml','annm','lv4','lv5','lv6','lv10','lv11','lv12','lv15','lv16'],ghost:['lv4','lv5','lv6','lv10','lv11','lv12','lv15','lv16'],dir:[.25,.35,1],focus:['cbpmm','annm']},
  {n:'Cords like parachute lines',t:'Short, thick and gathered. Blood can pass only between them.',sel:'cbpmc',show:['cbpmm','aml','pml','annm'],dir:[-.6,-.5,1],focus:['cbpmc','annm']},
  {n:'Cor triatriatum: cut the sheet out',t:'Open it at the hole, find all four veins and the mitral valve, then cut round. The left lower vein is close to the edge.',sel:'cbctr',show:['cbctr','vtri','mv','lab','laa','lspv','lipv','rspv','ripv','ias'],hide:['chm'],ghost:['lab','laa'],dir:[.15,.35,-1],focus:['vtri','lipv']},
  {n:'Sinus aneurysm into the right atrium',t:'A windsock from the non-coronary sinus. It opens near the tricuspid hinge, the node and the bundle.',sel:'cbsna',show:['cbsna','rcc','lcc','ncc','aotr','aotl','aotn','tv','rab','ias','avn','his','memb','koch','rca'],ghost:['rab','ias','aotn'],dir:[-1,.55,-.1],focus:['cbsna','av']},
  {n:'Close the aortic end',t:'Cut off the sock and patch its mouth, without pulling on the leaflet hinge.',sel:'cbsnp',show:['cbsnp','rcc','lcc','ncc','aotr','aotl','avn','his','memb','tv','koch'],hide:['cbsna'],dir:[-1,.3,-.5],focus:['cbsnp','ncc']}]}
);
WEB.cbebs=['Ebstein anomaly, StatPearls NBK534824','https://www.ncbi.nlm.nih.gov/books/NBK534824/'];
WEB.cbebn=['Ebstein anomaly, J Thorac Dis 2020 (PMC7139083)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7139083/'];
WEB.cbjaha=['Coronary patterns in 605 patients after arterial switch, JAHA 2021','https://www.ahajournals.org/doi/10.1161/JAHA.120.020479'];
WEB.cbrev=['Coronary patterns in transposition, review (PMC11355351)','https://pmc.ncbi.nlm.nih.gov/articles/PMC11355351/'];
WEB.cbleiden=['Coding of coronary origin and branching: modified Leiden Convention, JTCVS 2018;156:2260\u20139','https://repub.eur.nl/pub/110470'];
const Q_=n=>tours.findIndex(t=>t.n==n),split=(n,i,k,nn,d)=>{const j=Q_(n),s=tours[j].s.splice(i,k);tours.splice(j+1,0,{n:nn,d,g:tours[j].g,s});return s},ins=(n,i,st)=>tours[Q_(n)].s.splice(i,0,st);
split('Norwood operation',5,4,'Norwood: shunt or conduit','Two ways to feed the lungs');
ins('Hybrid first stage, then Glenn and Fontan',1,{n:'Narrow waist, normal branch beyond',t:'The left band sits midway between origin and first lobar branch. The right one must not pinch the upper lobe branch. Both are stitched to the adventitia so they stay put.',sel:'cbhyv',show:['cbhyv','cbhy','cbhla','cbhld','cbhlr','cbhll','rab','raa','svcj','lab','laa'],ghost:['cbhla','cbhld'],dir:[.35,.8,1],focus:['cbhyv']});
tours[Q_('Coronary patterns in transposition')].s.splice(7,1);
split('Coronary patterns in transposition',7,2,'Intramural coronary in transposition','A tunnel in the aortic wall').push({n:'The commissure in the way',t:'The tunnel runs behind the top of this commissure. It is taken off the wall so that the button can hold the whole tunnel, then hung again on the pericardial patch.',sel:'cbrl',hot:['cbpm'],show:[...RB,'cbpm','cbpn','ladm','rcam'],ghost:['cbrt','cbrp'],dir:[.2,.75,-1],focus:['cbrt']});
tours[Q_('Arterial switch, step by step')].s.splice(8,1);
{const s=split('Ebstein malformation',6,4,'Carpentier types of Ebstein malformation','How much ventricle is left');
 const z=s.map(x=>({...x,n:x.n+': atrialised part',sel:x.sel+'z',dir:[-1,.1,-.15],focus:['cbebr'],t:{cbeca:'A narrow strip of inlet, seen from the right.',cbecb:'Most of the inlet has gone over to the atrium.',cbecc:'As large as in type B, but the leaflet beyond it hardly moves.',cbecd:'Nearly the whole ventricle is lined by the sac.'}[x.sel]}));s.splice(0,4,...s.flatMap((x,i)=>[x,z[i]]))}
ins('Tetralogy repair',2,{n:'Inside the outflow',t:'Opened from the front. Ridged septoparietal bands line the free wall and the outlet septum crosses behind them.',sel:'cbtff',plain:1,show:TF,hide:['cbtfk'],dir:[.05,-.05,1],focus:['cbtfo','cbtfi','cbtfp']});
ins('Coarctation and duct repair',3,{n:'The arch afterwards',t:'An even curve with no ductal tissue left. The left main bronchus lies in its hollow.',sel:'cbcor',show:['cbcor','aao',...AB,'pt','lpa','lmb','tr'],ghost:['pt','lpa'],dir:[1,.1,.5],focus:['cbcos','lmb','lsa']});
ins('Sling and circumflex arch repair',6,{n:'After uncrossing',t:'Seen from behind. The airway and oesophagus are free, and the descending aorta stays on the left.',sel:'cbcu',show:['cbcu','voes','tr','rmb','lmb','pt','lpa'],dir:[.2,.3,-1],focus:['cbcus','lmb','lpa']});
split('Left heart obstructions',4,6,'Subaortic, mitral, atrial and sinus lesions','Shelf, parachute valve, cor triatriatum, ruptured sinus');{const t=tours[Q_('Left heart obstructions')];t.n='Supravalvar aortic stenosis';t.d='Hourglass root and the three-patch repair'}
}
// ---- module cw
{Object.assign(WEB,{"cwnhs": ["NHS England policy statement, pectus surgery", "https://www.england.nhs.uk/wp-content/uploads/2023/04/prn00394-interim-clinical-commissioning-urgent-policy-statement-pectus-surgery-v0.2.pdf"], "cwboa": ["BOAST: management of blunt chest wall trauma, 2016", "https://www.boa.ac.uk/static/ef5f6208-c6dd-4f19-b9b3ee628d28b774/boast%20-%20the%20management%20of%20blunt%20chest%20wall%20trauma.pdf"], "cwnic": ["NICE guidance on metal rib reinforcements for flail chest", "https://www.nice.org.uk/guidance/ipg361/chapter/1-Guidance"], "cwrib": ["Rib stabilisation after blunt trauma, review, 2017", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5392539"], "cwmgtx": ["Randomised trial of thymectomy in myasthenia, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5189669"]});
tours.push(
{n:"Funnel chest",d:"Index, bar, and open repair",g:'op',h:"Chest wall and pleura",s:[{n:"The deformity",t:"Cut in the middle and seen from the right. The manubrium keeps its place, and the body sinks back toward the spine.",sel:"cwpxs",show:["cwpxs", "cwpxc", "ribs", "spine"],dir:[-1, 0.08, 0.2],focus:["cwpxs", "spine"],plain:1,cut:"sag",at:0.5},{n:"Measuring it",t:"Seen from below, like a CT slice. Inside width divided by the shortest distance from sternum to spine, here 3.4. The heart is pushed to the left.",sel:"cwhi",show:["cwpxs", "cwpxc", "cwhi", "cwpxh", "ribs", "spine"],ghost:["cwpxh"],dir:[0, -1, 0.12],focus:["ribs"],plain:1},{n:"Bar behind the sternum",t:"From the right, behind the sternum and in front of the heart, out on the left. Then it is turned over.",sel:"cwnb",show:["cwnb", "cwns", "ster", "ccar", "ribs", "spine", "clav"],ghost:["ster", "ccar"],dir:[-0.3, -0.35, 1],focus:["cwnb", "ster"],plain:1},{n:"What lies behind the bar",t:"Pericardium and right ventricle lie right behind. The internal thoracic vessels cross in front of it.",sel:"cwnb",show:["cwnb", "ster", "ccar", "ima", "itv", "heart", "aao", "pt", "svc"],ghost:["ster", "ccar"],dir:[-0.35, -0.5, 1],focus:["cwnb", "ster"],plain:1},{n:"Open repair, cartilages",t:"Three to seven are shelled out on both sides, the last two only as far as the costal margin. Their sleeves stay.",sel:"cwrc",show:["cwrc", "cwrk", "ster", "ribs", "spine", "clav"],dir:[-0.1, 0.1, 1],focus:["cwrc", "ster"],plain:1},{n:"Open repair, sternum",t:"A wedge just above the third cartilage lets the lower part come forward, on a strut.",sel:"cwrw",show:["cwrw", "cwrs", "cwrk", "ster", "ribs", "spine", "clav"],dir:[-0.45, 0.15, 1],focus:["cwrs", "ster"],plain:1},{n:"Pigeon chest",t:"The opposite shape. A brace works while the chest is still flexible.",sel:"cwpcs",show:["cwpcs", "cwpcc", "ribs", "spine", "clav"],dir:[-0.8, 0.1, 0.8],focus:["cwpcs", "ribs"],plain:1}]},
{n:"Flail chest",d:"Broken ribs and how to fix them",g:'op',h:"Chest wall and pleura",s:[{n:"Flail segment",t:"Four ribs broken twice each. The loose piece moves the wrong way with every breath.",sel:"cwrd",show:["cwr0", "cwre", "cwrd", "ccar", "ster", "spine"],dir:[-1, 0.05, 0.25],focus:["cwrd"],plain:1},{n:"Back in line",t:"The pieces are lifted out. The nerve and vessels run under the lower edge.",sel:"cwrn",show:["cwr0", "cwre", "cwrn", "ccar", "ster", "spine", "icn", "ica"],dir:[-1, -0.15, 0.25],focus:["cwrd"],plain:1},{n:"Plates",t:"On the outer face, across each break. Stay off the lower edge.",sel:"cwrp",show:["cwr0", "cwre", "cwrn", "cwrp", "cwrx", "ccar", "ster", "spine"],dir:[-1, 0.1, 0.25],focus:["cwrp"],plain:1},{n:"From inside",t:"Screws must stop at the inner face of the rib.",sel:"cwrx",show:["cwr0", "cwre", "cwrn", "cwrp", "cwrx"],ghost:["cwr0"],dir:[1, 0.05, -0.1],focus:["cwrp"],plain:1}]},
{n:"Muscle and omental flaps",d:"What reaches where",g:'op',h:"Chest wall and pleura",s:[{n:"Latissimus dorsi",t:"The right muscle in place, made clear. Its vessels come down from the armpit and enter the deep face.",sel:"cwlp",show:["lat", "ribs", "spine", "clav", "cwlp"],ghost:["lat"],dir:[-1, 0.15, 0.1],focus:["cwlp", "lat"],plain:1},{n:"Latissimus into the chest",t:"Turned on its vessels, through a gap in the upper ribs, on to the bronchial stump.",sel:"cwld",show:["cwld", "cwlp", "ribs", "tr", "rmb", "lmb", "rpa", "svc", "azy"],ghost:["ribs"],dir:[-0.7, 0.45, 0.6],focus:["cwld"],plain:1},{n:"Serratus anterior",t:"On the side wall, from the ribs to the shoulder blade. Usually still whole after a thoracotomy, so it is a common cover for a bronchial stump.",sel:"cwsa",show:["cwsa", "ribs", "spine", "scap", "ccar", "ster"],ghost:["scap"],dir:[-1, 0.1, 0.25],focus:["cwsa"],plain:1},{n:"Pectoralis major",t:"Both muscles slide to the midline over an open sternum.",sel:"cwpma",show:["cwpma", "ribs", "ccar", "clav"],dir:[0, 0.1, 1],focus:["cwpma"],plain:1},{n:"Rectus abdominis",t:"Turned up on the superior epigastric artery to fill the lower end.",sel:"cwra",show:["cwra", "cwrv", "ima", "ribs", "ccar", "ster", "dia"],ghost:["dia", "ster"],dir:[0.25, 0.05, 1],focus:["cwra", "ccar"],plain:1},{n:"Omentum",t:"Up through the front of the diaphragm, on the right gastroepiploic artery.",sel:"cwom",show:["cwom", "cwov", "ribs", "ccar", "dia"],ghost:["dia"],dir:[0.25, 0.1, 1],focus:["cwom", "ccar"],plain:1}]},
{n:"Extended thymectomy",d:"All the fat from nerve to nerve",g:'op',h:"Mediastinum",s:[{n:"The gland",t:"Two lobes in front of the great vessels. The upper horns run toward the thyroid.",sel:"thy",show:["thy", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv"],dir:[0, 0.25, 1],focus:["thy"]},{n:"The whole field",t:"Phrenic nerve to phrenic nerve, thyroid to diaphragm. Seven pockets of fat go with the gland.",sel:"cwth",show:["thy", "dia", "cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv"],ghost:["dia"],dir:[0, 0.15, 1],focus:["cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7"],plain:1},{n:"Two fat pads below",t:"On the diaphragm, in front of each phrenic nerve.",sel:"cwt2",show:["thy", "dia", "cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv"],ghost:["cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "dia"],dir:[0.35, 0.05, 1],focus:["cwt1", "cwt2"],plain:1},{n:"Aortopulmonary window",t:"Over the pulmonary trunk and in under the arch. Hard to see from the right.",sel:"cwt4",show:["thy", "cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv"],ghost:["cwt1", "cwt2", "cwt3", "cwt5", "cwt6", "cwt7"],dir:[0.9, 0.25, 0.8],focus:["cwt4"],plain:1},{n:"Between aorta and cava",t:"Easy to leave behind. Lift the brachiocephalic vein to see it.",sel:"cwt5",show:["cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv"],ghost:["cwt1", "cwt2", "cwt3", "cwt4", "cwt7", "thy", "lbcv"],dir:[-0.35, 0.4, 1],focus:["cwt5", "cwt6"],plain:1},{n:"The veins",t:"Usually two or three short veins run into the brachiocephalic vein, mostly at its lower edge. Clip them early.",sel:"thyv",show:["thy", "thyv", "lbcv", "rbcv", "svc", "aao", "arch", "bca"],ghost:["thy"],dir:[0, -0.15, 1],focus:["thyv", "lbcv"]},{n:"Neck",t:"The upper poles come down with gentle traction. The recurrent nerves lie beside the trachea.",sel:"cwt7",show:["thy", "cwt1", "cwt2", "cwt3", "cwt4", "cwt5", "cwt6", "cwt7", "peri", "svc", "lbcv", "rbcv", "bca", "arch", "aao", "pt", "tr", "phr", "lcca", "lsa", "thyv", "rln"],ghost:["cwt1", "cwt2", "cwt3", "cwt4"],dir:[0, 0.2, 1],focus:["cwt7"],plain:1}]});
}
// ---- module dz
{
}
// ---- module em
{Object.assign(WEB,{"emhik": ["The human heart from 3.5 to 8 weeks, 3D atlas, 2022", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8917235/"], "emand": ["Normal development and malformed hearts, 2025", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11925143/"]});
tours.push(
{n:"Heart tube to finished heart",d:"Slide through the weeks",g:'tour',h:"Congenital",sl:1,s:[{n:"Straight tube",t:"About four weeks. Veins below, arteries above. Colours stay the same in every step, so you can follow each part.",sel:"em1",show:["em1v", "em1a", "em1l", "em1r", "em1t"],dir:[-0.25, 0.12, 1],focus:["em1v", "em1a", "em1l", "em1r", "em1t"],plain:1},{n:"First bend",t:"The tube bends to the right and forward. Bending to the left is the start of corrected transposition.",sel:"em2",show:["em2v", "em2a", "em2l", "em2r", "em2t"],dir:[-0.25, 0.12, 1],focus:["em1v", "em1a", "em1l", "em1r", "em1t"],plain:1},{n:"The atrium moves up",t:"It ends behind and above the ventricles. At this stage all blood still passes both ventricles in turn.",sel:"em3",show:["em3v", "em3a", "em3l", "em3r", "em3t"],dir:[-0.25, 0.12, 1],focus:["em1v", "em1a", "em1l", "em1r", "em1t"],plain:1},{n:"Four swellings",t:"Now it looks like a heart. The amber part becomes the right ventricle and the purple part the left.",sel:"em4",show:["em4v", "em4a", "em4l", "em4r", "em4t"],dir:[-0.25, 0.12, 1],focus:["em1v", "em1a", "em1l", "em1r", "em1t"],plain:1},{n:"Finished",t:"By eight weeks the chambers, valves and great arteries are in place. The rim of the oval fossa and the four vein openings finish later.",sel:"heart",show:["heart", "aao", "pt", "svc", "arch", "lpa", "rpa"],dir:[-0.25, 0.12, 1],focus:["heart", "aao"],plain:1}]},
{n:"How the atria divide",d:"Two walls and three holes",g:'tour',h:"Congenital",sl:1,s:[{n:"First septum",t:"A thin wall grows down from the roof. Blood passes under it.",sel:"emp1",show:["emrim", "emcus", "emp1", "emb1"],dir:[-1, 0.15, 0.45],focus:["emrim"],plain:1},{n:"A new hole above",t:"Before the lower gap closes, holes open near the roof. They keep the way to the left side open.",sel:"emp2",show:["emrim", "emcus", "emp2"],dir:[-1, 0.15, 0.45],focus:["emrim"],plain:1},{n:"Second septum",t:"From about eight weeks the roof folds in on the right side and leaves an oval opening. The first septum lies behind it like a flap.",sel:"emse",show:["emrim", "emcus", "emp3", "emse", "emb3"],dir:[-1, 0.15, 0.45],focus:["emrim"],plain:1},{n:"Primum defect",t:"The first septum never met the cushions. The hole is low, beside the valves.",sel:"emp1",show:["emrim", "emp1"],dir:[-1, 0.15, 0.45],focus:["emrim"],plain:1},{n:"Defect in the oval fossa",t:"The flap is too small for the hole. This is the common kind.",sel:"emde",show:["emrim", "emcus", "emde"],dir:[-1, 0.15, 0.45],focus:["emrim"],plain:1},{n:"In the adult",t:"The flap is the floor of the oval fossa. The fold is its upper and back rim.",sel:"fossa",show:["fossa", "limbus", "ias", "cs", "koch", "todaro", "tv"],dir:[-1, 0.1, 0.3],focus:["fossa", "limbus", "koch", "cs"]}]},
{n:"How the ventricles and valves divide",d:"Muscle below, cushions above",g:'tour',h:"Congenital",sl:1,s:[{n:"One canal",t:"Four cushions round a single opening, seen from above with the front at the bottom. The blue one is the superior cushion.",sel:"emcu",show:["emcr", "emcu", "emci", "emcl"],dir:[0, 1, 0.2],focus:["emcr"]},{n:"Two openings",t:"The two large cushions meet: tricuspid opening on the left of the picture, mitral on the right. If they do not meet, there is one common valve.",sel:"emcf",show:["emcr", "emcf", "emcl"],dir:[0, 1, 0.2],focus:["emcr"],plain:1},{n:"Muscular septum",t:"Seen from the front. A ridge rises from the floor as both ventricles grow. The pale piece above is the joined cushions.",sel:"emv1",show:["emvw", "emv1", "emvc"],dir:[0, 0.05, 1],focus:["emvw"],plain:1},{n:"A gap at the top",t:"The two ventricles still connect above the ridge.",sel:"emv2",show:["emvw", "emv2", "emvc"],dir:[0, 0.05, 1],focus:["emvw"],plain:1},{n:"The last piece",t:"The membranous septum closes the gap at about seven weeks. Most ventricular septal defects are here.",sel:"emvm",show:["emvw", "emv2", "emvc", "emvm"],dir:[0, 0.05, 1],focus:["emvw"]},{n:"In the adult",t:"A small thin patch below the aortic valve, with the bundle at its lower edge.",sel:"memb",show:["memb", "his", "aotr", "aotn", "ivs", "rcc", "ncc", "tv"],ghost:["aotr", "aotn", "ivs"],dir:[-0.7, 0.2, 0.7],focus:["memb", "rcc"]}]},
{n:"How the outflow tract divides",d:"A wall that turns",g:'tour',h:"Congenital",sl:1,s:[{n:"Turning wall",t:"Ventricles below, arch above. The wall turns through about half a circle, so the two streams wind round each other.",sel:"emss",show:["emtr", "emss"],ghost:["emtr"],dir:[0.15, 0.1, 1],focus:["emtr"],plain:1},{n:"Two crossing paths",t:"The aorta starts behind, climbs on the right and ends in front. The pulmonary path starts in front and ends behind.",sel:"emcas",show:["emtr", "emss", "emcas", "emcps"],ghost:["emtr"],dir:[0.15, 0.1, 1],focus:["emtr"],plain:1},{n:"If it does not turn",t:"Straight paths, one in front of the other. The aorta comes from the right ventricle: transposition.",sel:"emst",show:["emtr", "emst", "emcat", "emcpt"],ghost:["emtr"],dir:[0.5, 0.1, 1],focus:["emtr"],plain:1},{n:"In the adult",t:"The pulmonary trunk still crosses in front of the aorta.",sel:"pt",show:["aao", "pt", "arch", "rpa", "lpa", "rvout", "lv1", "lv7"],dir:[0.1, 0.2, 1],focus:["aao", "pt"],plain:1}]},
{n:"What becomes of the aortic arches",d:"Six pairs, and what survives",g:'tour',h:"Congenital",sl:1,s:[{n:"All the arches",t:"Drawn together, but never all present at once. They run round the gut from the sac in front to the aortas behind.",sel:"emaa",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],dir:[0.55, 0.2, 1],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Third arches",t:"The carotid arteries.",sel:"ema3",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],dir:[0.55, 0.2, 1],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Left fourth arch",t:"Part of the final aortic arch, between the left carotid and subclavian arteries.",sel:"ema4l",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],dir:[0.7, 0.2, 0.9],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Right fourth arch",t:"The first part of the right subclavian artery. If it is lost, that artery comes off the descending aorta and runs behind the oesophagus.",sel:"ema4r",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4l", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],dir:[-0.6, 0.2, 0.9],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Left sixth arch",t:"The arterial duct. It holds the left recurrent nerve down.",sel:"ema6l",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4l", "ema4r", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],dir:[0.7, 0.2, 0.9],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Right sixth arch",t:"Its back part goes. The right recurrent nerve then slips up to the subclavian artery.",sel:"ema6r",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "emas", "emda", "emdr", "emi7", "empa"],dir:[-0.6, 0.2, 0.9],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"Subclavian arteries",t:"The seventh intersegmental arteries. The left one climbs past the duct to reach the arch. The right one joins the right fourth arch.",sel:"emi7",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "empa"],dir:[0, 0.2, -1],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"What must go",t:"The piece of right dorsal aorta in grey, below the right subclavian artery. If it stays, a ring forms round the trachea and oesophagus.",sel:"emdr",show:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],ghost:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emi7", "empa"],dir:[-0.6, 0.2, -0.9],focus:["ema1", "ema3", "ema4l", "ema4r", "ema6l", "ema6r", "emas", "emda", "emdr", "emi7", "empa"],plain:1},{n:"In the adult",t:"Arch, its branches and the ligament of the duct.",sel:"arch",show:["arch", "aao", "bca", "lcca", "rcca", "lsa", "rsa", "la_", "pt", "lpa", "rpa", "dta", "rln", "vag", "tr"],dir:[0.6, 0.25, 1],focus:["arch", "bca", "lsa"],plain:1}]},
{n:"How the pulmonary veins form",d:"From one vein to four",g:'tour',h:"Congenital",sl:1,s:[{n:"One vein",t:"A single stem from the back of the left atrium meets the veins of both lungs.",sel:"empv1",show:["emla", "empv1"],dir:[0.45, 0.75, -0.8],focus:["emla", "empv1"],plain:1},{n:"The stem widens",t:"The atrium takes it into its back wall. A narrow neck here is cor triatriatum.",sel:"empv2",show:["emla", "empv2"],dir:[0.45, 0.75, -0.8],focus:["emla", "empv1"],plain:1},{n:"Four openings",t:"Two openings first, then four, long after the eighth week. The wall between them is smooth.",sel:"empv3",show:["emla", "empv3"],dir:[0.45, 0.75, -0.8],focus:["emla", "empv1"],plain:1},{n:"In the adult",t:"Four veins in most hearts. A shared left trunk is the common exception.",sel:"lab",show:["lab", "laa", "rspv", "ripv", "lspv", "lipv"],dir:[0.1, 0.35, -1],focus:["lab", "rspv", "lspv", "ripv", "lipv"],plain:1}]},
{n:"Blood flow before and after birth",d:"Three short cuts",g:'tour',h:"Congenital",s:[{n:"Blood from the placenta",t:"Past the liver, up the inferior cava, through the foramen ovale, and out to the brain and heart.",sel:"emfo",show:["emfo", "emfv", "ivc", "rab", "ias", "lab", "lv1", "lv4", "lv5", "aao", "arch", "bca"],ghost:["ivc", "rab", "ias", "lab", "lv1", "lv4", "lv5", "aao", "arch", "bca"],dir:[-0.2, 0.1, 1],focus:["emfo", "arch"],plain:1},{n:"The venous duct",t:"From the umbilical vein to the inferior cava, past the liver. It shuts after birth, and the blood of the gut then has to pass the liver.",sel:"emfv",show:["emfv", "ivc", "rab"],ghost:["ivc", "rab"],dir:[-0.75, 0.15, 0.8],focus:["emfv", "ivc"]},{n:"Blood from the head",t:"Right ventricle, pulmonary trunk, duct, descending aorta.",sel:"emfd",show:["emfd", "emfc", "svc", "rab", "rvin", "pt", "lpa", "rpa", "arch", "dta"],ghost:["svc", "rab", "rvin", "pt", "lpa", "rpa", "arch", "dta", "emfc"],dir:[0.3, 0.15, 1],focus:["emfd"],plain:1},{n:"The duct",t:"Joins the pulmonary trunk to the aorta just beyond the left subclavian artery. The left recurrent nerve turns under it.",sel:"emfc",show:["emfc", "pt", "lpa", "rpa", "arch", "aao", "lsa", "dta", "rln", "vag"],ghost:["lpa", "pt", "arch"],dir:[1, 0.05, 0.25],focus:["emfc", "arch"]},{n:"After birth",t:"With the first breath the lungs open. Left atrial pressure rises and shuts the flap, and the muscle of the duct shuts it. The ligament is what remains.",sel:"la_",show:["la_", "pt", "lpa", "rpa", "arch", "aao", "lsa", "dta", "rln", "vag"],dir:[0.8, 0.3, 0.7],focus:["la_", "arch"]}]});
}
// ---- module hf
{WEB.hfvsr=['Mechanical complications of infarction, JACC Focus Seminar 2024','https://www.jacc.org/doi/10.1016/j.jacc.2024.01.041'];
WEB.hfvsrp=['Septal rupture after infarction, review with autopsy series, Neth Heart J',pmc('PMC3967561')];
WEB.hfaneu=['Left ventricular aneurysm, surgical series of 244 patients (PubMed 6332950)','https://pubmed.ncbi.nlm.nih.gov/6332950'];
WEB.hfstat=['StatPearls, left ventricular aneurysm (NBK555955)','https://www.ncbi.nlm.nih.gov/books/NBK555955/'];
WEB.hfpseu=['Sites of left ventricular pseudoaneurysm (PubMed 42609766)','https://pubmed.ncbi.nlm.nih.gov/42609766/'];
const NV=['rab','raa','svcj','ivcj','ias','lab','laa'],G2=['aao','pt','svc','ivc'],LVC=['lab','lv4','lv5','lv6','lv10','lv11','lv12','lv15','lv16'],LVX=['ladp','ladm','ladd'];
const S=(n,t,sel,show,dir,focus,o={})=>({n,t,sel,show,dir,focus,plain:1,...o});
tours.push({n:'Septal rupture after infarction',d:'Anterior and inferior tears compared',g:'var',s:[
S('Anterior infarct','An occluded LAD kills the apical septum, the front of the apex and the lower anterior wall. The tear is hidden beneath this patch.','hfsa',['hfsa','hfsaw',...NV,...G2,'lad','d1','d2','aiv'],[.6,.1,1],['hfsaw']),
S('The hole','Short axis near the apex. A direct tear through the apical septum, left ventricle to right at one level.','hfsa',['hfsa','hfsaw'],[0,0,1],['hfsaw'],{cut:'sax',at:.74}),
S('Living border','Dead muscle ends in front of the anterolateral papillary muscle. Stitches belong in this border, not at the edge of the hole.','hfsaw',['hfsa','hfsaw',...NV,...G2,'lad','d1'],[1,.35,.6],['hfsaw']),
S('Inferior infarct','Heart lifted, seen from below. The dead zone runs from the mitral annulus along the posterior descending artery.','hfsp',['hfsp','hfspw',...NV,'ivc','pda','mcv','cs'],[-.05,-1,.1],['hfspw']),
S('Complex track','The way through winds along the septum. It enters near the base and leaves nearer the apex.','hfspt',['hfsp','hfspw','hfspt'],[-.5,-.6,.6],['hfspw'],{ghost:['hfspw','hfsp']}),
S('What survives','Septum above, lateral wall and the mitral annulus are the only firm edges round an inferior tear.','hfspw',['hfsp','hfspw'],[0,0,1],['hfspw'],{cut:'sax',at:.42})]});
tours.push({n:'Papillary muscle rupture',d:'One artery, one muscle, both leaflets',g:'var',s:[
S('Two muscles','Septum and front wall removed. The anterolateral muscle has two arteries.','hfpma',['hfpma','hfpmb','hfpmp','hfpmq','aml','pml',...LVC],[-.5,.45,.75],['hfpma','hfpmp','mv']),
S('Lateral chordae','Each muscle holds half of both leaflets. These go to the lateral half.','hfpmb',['hfpma','hfpmb','hfpmp','hfpmq','aml','pml',...LVC],[-.5,.75,.55],['hfpmb','mv']),
S('The one at risk','The posteromedial muscle stands on the inferior wall. In most hearts it lives on the posterior descending territory alone.','hfpmp',['hfpma','hfpmb','hfpmp','hfpmq','aml','pml',...LVC,'pda','plv'],[-.6,.35,.75],['hfpma','hfpmp','mv']),
S('Medial chordae','They reach A3, P3 and the medial halves of A2 and P2.','hfpmq',['hfpma','hfpmb','hfpmp','hfpmq','aml','pml',...LVC],[-.75,.5,.45],['hfpmq','mv']),
S('Torn off','The head whips through the orifice into the atrium with every beat.','hfpm',['hfpma','hfpmb','hfpm','hfpms','hfpmc','hfpml',...LVC],[-.5,.5,.75],['hfpma','hfpms','hfpm']),
S('Both leaflets flail','Seen from the atrium. The medial halves of both leaflets turn up, held by nothing.','hfpml',['hfpmb','hfpm','hfpmc','hfpml','annm','av'],'mitral',['hfpml']),
S('Slack chordae','The chordae are intact. The muscle is what failed.','hfpmc',['hfpmb','hfpm','hfpmc','hfpml','annm'],[-.8,.55,-.4],['hfpm','hfpmc']),
S('Dead stump','Soft muscle that will not hold a stitch. This is why the valve is usually replaced.','hfpms',['hfpma','hfpmb','hfpm','hfpms','hfpmc','hfpml',...LVC],[-.5,.6,.7],['hfpms'])]});
tours.push({n:'Free wall rupture and aneurysms',d:'Tear, true sac, false sac',g:'var',s:[
S('Free wall tear','A ragged split in a lateral infarct, half way from base to apex.','hffr',['hffr','hffrw',...NV,...G2],[1,0,.1],['hffrw']),
S('Clot','Blood fills the pericardium over the lateral wall. Tamponade may be all that holds the bleeding.','hffrc',['hffr','hffrw','hffrc',...NV,...G2,'phr'],[1,.1,.45],['hffrw']),
S('In section','Short axis through the tear. Clot lies between the heart and the pericardium.','hffrw',['hffr','hffrw','hffrc'],[0,0,1],['hffrw'],{cut:'sax',at:.6}),
S('True aneurysm','Thin scar with a wide mouth. The LAD borders it on the septal side.','hfta',['hfta','hftaw','hftal',...NV,...G2],[.9,.2,.9],['hftaw','hfta']),
S('Inside it','All layers of the wall are there, as scar. The neck is as wide as the sac.','hftaw',['hfta','hftaw','hftat'],[.8,.2,1],['hftaw','hfta'],{cut:'a4c'}),
S('Thrombus','More than half contain clot. Do not handle the ventricle until the aorta is clamped.','hftat',['hfta','hftaw','hftat'],[.8,.2,1],['hfta'],{cut:'a4c'}),
S('LAD on the edge','Incise to the side of it and keep it out of the closure.','hftal',['hfta','hftaw','hftal','aao','pt','laa','raa'],[.6,.25,1],['hfta']),
S('False aneurysm','A contained rupture on the basal inferolateral wall, seen from behind.','hfpa',['hfpa','hfpaw','hfpai',...NV,...G2,'cs'],[1,-.25,-.8],['hfpaw','hfpa'])]});
tours.push({n:'Inside a false aneurysm',d:'Narrow neck, no muscle in the sac',g:'var',s:[
S('Narrow neck','The mouth is less than half as wide as the sac.','hfpaw',['hfpa','hfpaw','hfpai','hfpat'],[1,-.2,-.8],['hfpaw','hfpa'],{cut:'sax',at:.35}),
S('Edge of the hole','Scar at the neck takes the patch once it has matured.','hfpai',['hfpa','hfpaw','hfpai','hfpat'],[1,-.2,-.8],['hfpa','hfpai'],{cut:'sax',at:.35}),
S('Clot in the sac','Contrast fills only the channel, so the sac looks smaller than it is.','hfpat',['hfpa','hfpaw','hfpai','hfpat'],[1,-.2,-.8],['hfpa'],{cut:'sax',at:.35})]});
tours.push({n:'Infarct exclusion, anterior',d:'David patch through the infarct',g:'op',s:[
S('Open the infarct','Through dead muscle, 2–3 cm to the left of the LAD and parallel to it.','hfxaw',['hfxai','hfxaw',...NV,...G2,...LVX],[.85,.4,.6],['hfxaw']),
S('Find the tear','Looking through the ventriculotomy at the septum.','hfxai',['hfxai','hfxaw'],[.76,.64,.05],['hfxai']),
S('Septal edge first','The stitch line runs on living septum below and behind the tear, then crosses to the anterolateral wall.','hfxas',['hfxai','hfxaw','hfxa','hfxas'],[.76,.64,.05],['hfxai']),
S('Patch in place','The tear and the infarct now lie on the low-pressure side of the patch.','hfxa',['hfsa','hfsaw','hfxa','hfxas'],[.8,.2,1],['hfsaw'],{cut:'a4c'}),
S('Mind the papillary muscle','The lateral edge passes in front of the anterolateral papillary muscle.','hfpma',['hfxa','hfxas','hfpma','hfpmb','aml','pml','lv2','lv3','lv8','lv9','lv14','lv4','lv10','lv15'],[1,.55,.1],['hfxa','hfpma']),
S('Close the wall','Two strips of felt, to the left of the LAD.','hflc',['hfsa','hfsaw','hflc','hflcs',...NV,...G2,...LVX],[.8,.35,.8],['hfsaw']),
S('Two layers','Mattress stitches through both edges, then a running stitch over them.','hflcs',['hfsa','hfsaw','hflc','hflcs',...LVX],[.75,.6,.5],['hflc'])]});
tours.push({n:'Infarct exclusion, inferior',d:'Triangular patch from the mitral annulus',g:'op',s:[
S('Lift the apex and open','In the infarct, to the left of the posterior descending artery.','hfxbw',['hfxbi','hfxbw',...NV,'ivc','pda','mcv','cs'],[.1,-1,0],['hfxbw']),
S('Inside','Septum on the medial side, mitral annulus toward the base, papillary muscle lateral.','hfxbi',['hfxbi','hfxbw','annm','lab'],[.45,-.85,-.2],['hfxbi']),
S('Three sides of stitches','Annulus, septum, then the free wall beside the papillary muscle.','hfxbs',['hfxb','hfxbs','annm','aml','pml','hfpmp','hfpmq','lv4','lv5','lv11','lv10','lv15'],[-.3,.9,.4],['hfxb','annm']),
S('Patch in place','In long section the patch bridges the dead inferior wall and hides the track.','hfxb',['hfsp','hfspw','hfxb','hfxbs'],[1,0,0],['hfspw'],{cut:'a2c'}),
S('Close the wall','Felt on both sides. If muscle was removed, a second patch replaces the wall.','hfli',['hfsp','hfspw','hfli','hflis','pda','mcv',...NV,'ivc'],[.1,-1,0],['hfspw']),
S('Clear of the artery','The posterior descending lies just medial to the closure.','hflis',['hfsp','hfspw','hfli','hflis','pda','mcv'],[.15,-1,0],['hfli'])]});
tours.push({n:'Apical amputation',d:'Sandwich closure of an apical rupture',g:'op',s:[
S('Cut back to living muscle','Both cavities are open with the septum between them.','hfda',['hfda',...NV,...G2],[.45,-.45,.8],['hfda']),
S('Four strips','Right wall, two on the septum, left wall.','hfdf',['hfdc','hfdf','hfds'],[.45,-.45,.8],['hfdf']),
S('One stitch, all layers','Miss the septum and the ventricles still communicate.','hfds',['hfdc','hfdf','hfds'],[.75,-.1,.7],['hfdf']),
S('Closed','A shorter heart with both chambers sealed in one line.','hfdc',['hfdc','hfdf','hfds',...NV,...G2],[.6,-.2,1],['hfdc'])]});
tours.push({n:'Surgical ventricular restoration',d:'Dor patch, and the glued patch',g:'op',s:[
S('Open the scar','Parallel to the LAD, through the thinnest part.','hfdow',['hfdow','hfdos',...NV,...G2,...LVX],[.9,.25,.9],['hfdow']),
S('Purse-string','Where scar meets muscle, on the septum and the free wall.','hfdor',['hfdow','hfdos','hfdor','hfdo',...LVX],[.9,.1,.75],['hfdos']),
S('Patch','Set at the neck. Septal scar stays outside.','hfdo',['hfdo','hfdor','hfdow','hfdos'],[.8,.2,1],['hfdow'],{cut:'a4c'}),
S('Fold the scar over','The rim is trimmed and sewn over the patch, clear of the LAD.','hfdos',['hfdow','hfdos','hfdo','hfdor',...NV,...G2,...LVX],[.75,.15,1],['hfdos']),
S('Free wall: glued patch','For an oozing tear. It reaches past the infarct on to living muscle.','hffp',['hffr','hffrw','hffp',...NV,...G2],[1,0,.25],['hffrw'])]});
WEB.hfhtx14=['Heart transplantation, technique review, J Thorac Dis 2014',pmc('PMC4133541')];
WEB.hfhtxba=['Bicaval versus biatrial transplantation, chapter 2018','https://www.intechopen.com/chapters/63063'];
WEB.hfhtxim=['Biatrial, bicaval and modified bicaval technique compared, 2022',pmc('PMC9693903')];
const PV4=['lspv','lipv','rspv','ripv'],RV_=['arch','rpa','lpa','hftca','hftcp'],BED=['hftc','hftci',...RV_,'svc','ivc',...PV4],DON=['hftd','hftdv','hftdt','hftds'],OFF=['svc'];
tours.push({n:'Donor cardiectomy',d:'Where each vessel is cut',g:'op',s:[
S('Vessels in front','SVC high, IVC at the atrium, aorta beyond the brachiocephalic artery, pulmonary arteries at the reflection.','hftdl',[...ALLH,'hftdl'],[.15,.25,1],['heart','arch'],{hide:HH}),
S('Veins, heart only','All four veins are cut at the pericardium. The openings are joined on the bench.','hftdp',[...ALLH,'hftdp','hftdl'],[0,.1,-1],['lab','heart'],{hide:[...HH,'dta']}),
S('Atrium, lungs taken','One line in front of all the veins. The coronary sinus and circumflex lie just ahead of it.','hftda',[...ALLH,'hftda'],[.55,-.15,-1],['lab','cs'],{hide:[...HH,'dta'],hot:['cs','cx']}),
S('Donor heart','Right atrium whole, left atrium open at the back. Close a patent foramen now.','hftd',[...DON,'cs','cx'],[0,.1,-1],['hftd']),
S('Sinus node','At the junction with the SVC. Leave the vein long and do not handle this area.','san',[...DON,'san','sana','rca'],[-1,.3,.55],['hftd','hftds']),
S('SVC left long','Cut at the brachiocephalic vein, with the azygos vein tied.','hftds',[...DON,'san'],[-.7,.5,.7],['hftds','san','hftdv'])]});
tours.push({n:'Transplantation, bicaval',d:'Cuffs, then five joins',g:'op',s:[
S('Empty pericardium','What is left after the recipient heart comes out, seen from the front.','hftc',[...BED,'phr'],[.05,.2,1],['hftc','hftca','hftcp','hftci']),
S('Caval cuffs','Cut with a rim of atrium. The lower one passes through the coronary sinus orifice.','hftci',[...BED],[-.6,.25,1],['hftci','hftc']),
S('Great arteries','Divided above both valves and separated.','hftca',[...BED],[.1,.45,1],['hftca','hftcp']),
S('Pulmonary trunk','Keep about 2 cm beyond the valve.','hftcp',[...BED],[.5,.4,1],['hftca','hftcp']),
S('Left atrium','First and deepest. Starts on the left and meets at the right veins.','hftl',['hftc','hftl','hftd',...PV4],[.35,.1,-1],['hftd']),
S('IVC','Second in Kirklin. Do not leave it under tension.','hftli',['hftc','hftl','hftli','hftci',...DON,...PV4,'ivc'],[-1,-.25,.55],['hftd']),
S('Aorta','With this join done, the clamp can come off.','hftla',['hftc','hftl','hftli','hftla',...DON,...PV4,...RV_.filter(k=>k!='hftcp'),'ivc'],[-.1,.45,1],['hftla','hftdv','hftdt']),
S('SVC','Above the sinus node. Too long and it kinks, too tight and it gathers.','hftls',['hftc','hftl','hftli','hftls','hftla','hftci',...DON,...PV4,...RV_,'ivc','san','phr'],[-1,.3,.6],['hftls','hftds','san','hftla'])]});
tours.push({n:'Transplantation: last joins and other methods',d:'Pulmonary artery, biatrial, total',g:'op',s:[
S('Pulmonary artery','Short on both sides, so that it does not kink when the heart fills.','hftlp',['hftl','hftli','hftls','hftla','hftlp','hftc','hftci',...DON,...PV4,...RV_,'ivc'],[.35,.35,1],['hftd','hftca']),
S('Trim the trunk','Opened to the bifurcation when the recipient vessel is wide.','hftdt',[...DON],[.5,.6,1],['hftdt','hftdv']),
S('Aortic length','Free it from the pulmonary trunk and trim to a gentle curve.','hftdv',[...DON],[-.2,.7,1],['hftdt','hftdv']),
S('Biatrial: the bed','The back of both atria with the septum between them. All six veins stay attached.','hftb',['hftb',...PV4,'svc','ivc',...RV_],[-.05,.15,1],['hftb']),
S('Biatrial: donor cut','From the IVC toward the appendage, clear of the terminal groove.','hftbd',['hftbd','hftbs','san','sana','rca'],[-.9,.25,-.35],['hftbd']),
S('Biatrial: right line','Second join. It overlaps the left line on the septum.','hftbr',['hftb','hftbd','hftbr','hftl','hftbs','svc','ivc',...PV4],[-1,.2,.35],['hftbd']),
S('Donor SVC','Closed. The recipient cava already drains into the cuff.','hftbs',['hftb','hftbd','hftbr','hftbs','svc','ivc','hftdv','san'],[-.6,.55,1],['hftbs','svc','hftdv']),
S('Total: two islands','Only the pulmonary veins remain.','hftv',['hftv',...PV4,'hftci','ivc','eso','dta',...RV_],[0,.15,1],['hftv']),
S('Total: donor','Two openings in a whole left atrium.','hftvd',['hftvd','hftv',...PV4],[-.1,.1,-1],['hftvd'])]});
WEB.hflvad=['LVAD inflow and outflow sites, Ann Cardiothorac Surg 2021',pmc('PMC8033267')];
WEB.hfhm3=['Less invasive LVAD implantation, J Thorac Dis 2018',pmc('PMC6035962')];
WEB.hfvent=['Left ventricular unloading during VA ECMO, Perfusion 2018',pmc('PMC6378398')];
WEB.hfvent2=['Venting during VA ECMO, Clin Res Cardiol 2022',pmc('PMC10050067')];
WEB.hfimp=['Review of the Impella devices, 2022',pmc('PMC9026144')];
const LV_=['hflvw','hflv','hflvi','hflvr','hflvg','hflvb','hflvj'],GR=['aao','pt','svc','ivc','arch'],TRK=['hfpva','hfpvv','ivc','dta','arch','aao','svc','bca','lcca','lsa','rsa','rcca','rab','raa','svcj','ivcj','rbcv','lbcv','ijv'],RG=['rab','raa','svcj','ivcj','ivc','svc','rbcv','ijv','hfpvv'];
tours.push({n:'Left ventricular assist device',d:'Core, inflow, outflow, driveline',g:'op',s:[
S('Core the apex','About 2 cm to the left of the LAD, opposite the mitral valve.','hflvw',['hflvw','lad','d1','d2',...GR],[.95,.05,.7],['hflvw']),
S('Take the core','Look inside for clot and loose trabeculae.','hflvc',['hflvw','hflvc','lad'],[1,-.05,.75],['hflvc','hflvw']),
S('Sewing ring','Its plane sets the line of the cannula.','hflvr',['hflvw','hflvr','lad','d1'],[1,.05,.7],['hflvr','hflvw']),
S('Aim at the mitral valve','Parallel to the septum, with the tip free in the cavity.','hflvi',[...LV_,'aml','pml'],[.8,.2,1],['hflvw','hflv'],{cut:'a2c'}),
S('Wrong line','Pointed at the septum. Muscle blocks the opening as the ventricle empties.','hflvx',['hflvw','hflvx','hflvr','aml','pml'],[.8,.2,1],['hflvw'],{ghost:['hflvw']}),
S('Pump in the pericardium','It rests on the diaphragm at the apex.','hflv',[...LV_,'hflvd',...GR,'lad'],[.5,.05,1],['hflvw','hflv']),
S('Bend relief','Keeps the first part of the graft open on the diaphragm.','hflvb',[...LV_,'hflvd',...GR,'dia'],[-.1,-.1,1],['hflvb','hflv'],{ghost:['dia']}),
S('Graft beside the right atrium','Under the right ventricle, up beside the atrium, away from the midline.','hflvg',[...LV_,...GR],[-.6,.05,1],['hflvw','hflvg'])]});
tours.push({n:'Assist devices: joins, driveline, right side',d:'Outflow, cable, RVAD',g:'op',s:[
S('Join to the aorta','On the right front of the ascending aorta, with room left for a clamp.','hflvj',[...LV_,...GR],[-.5,.4,1],['hflvj','aao']),
S('Driveline','Through the rectus sheath, then under the skin of the upper abdomen.','hflvd',[...LV_,'hflvd',...GR,'ster','ccar','ribs'],[.05,0,1],['hflvd','hflvw'],{ghost:['ster','ccar','ribs']}),
S('RVAD drainage','From the side wall of the right atrium.','hfrv',['hfrv','hfrvo',...ALLH],[-.55,.05,1],['heart'],{hide:HH}),
S('RVAD return','To the pulmonary trunk above the valve.','hfrvo',['hfrv','hfrvo',...ALLH],[.3,.25,1],['heart','aao'],{hide:HH}),
S('One cannula from the neck','Through the tricuspid and pulmonary valves. No sternotomy.','hfrvd',['hfrvd',...ALLH,'ijv'],[-.15,.1,1],['rv','svc','rab'],{hide:[...HH,'rca','lad','d1','d2','cx','om','cv','cor','cv'],ghost:WALLS.concat(['svc','rbcv','lbcv','pt','rpa','aao'])})]});
tours.push({n:'Total artificial heart',d:'Atrial rims, collars, two pumps',g:'op',s:[
S('Leave two rims','Ventricles cut off beyond the groove, valves out, atria kept.','hfthc',['hfthc','svc','ivc','arch','hftca','hftcp','rpa','lpa',...PV4],[.45,0,1],['hfthc']),
S('Felt','Buttress both rims. Oversew the coronary sinus.','hfthf',['hfthc','hfthf','svc','ivc'],[.6,-.1,1],['hfthf']),
S('Collars','Sewn to the rims, left first.','hfthq',['hfthc','hfthf','hfthq','svc','ivc'],[.8,.1,1],['hfthq']),
S('Grafts','To the aorta and pulmonary trunk. Measure them with the pumps in place.','hfthg',['hfthc','hfthf','hfthq','hfthg','hfth','arch','hftca','hftcp','rpa','lpa','svc','ivc'],[-.35,.45,1],['hfthg']),
S('Pumps in place','The right chamber sits in front, the left behind and to the side.','hfth',['hfth','hfthc','hfthf','hfthq','hfthg','hfthd','svc','ivc','arch','hftca','hftcp','rpa','lpa',...PV4],[.1,.05,1],['hfth','hfthc']),
S('Drivelines','Below the left costal margin.','hfthd',['hfth','hfthc','hfthq','hfthg','hfthd','svc','ivc','arch','hftca','hftcp','ster','ccar','ribs'],[.1,0,1],['hfth','hfthd'],{ghost:['ster','ccar','ribs']})]});
tours.push({n:'ECMO cannulae',d:'VA, limb perfusion and VV',g:'op',s:[
S('VA: drain the atrium','From the right femoral vein. The tip lies near the SVC.','hfecd',[...TRK,'hfecd','hfecr'],[-.2,.05,1],['rab','ivc'],{ghost:RG}),
S('Groin vessels','Artery on the outer side, vein on the inner side.','hfpva',['hfpva','hfpvv'],[0,.05,1],['hfpva']),
S('VA: return','Short cannula in the common femoral artery. Flow runs backward up the aorta.','hfecr',['hfpva','hfpvv','hfecd','hfecr','hfecp'],[-.35,0,1],['hfecr'],{ghost:['hfpvv','hfpva']}),
S('Protect the leg','A small sheath points down the superficial femoral artery.','hfecp',['hfpva','hfpvv','hfecd','hfecr','hfecp'],[-.7,.05,1],['hfecp'],{ghost:['hfpvv','hfpva']}),
S('Right vein, straight run','Iliac veins join on the right of the aorta.','hfpvv',['hfpva','hfpvv','ivc'],[0,0,1],['hfpvv']),
S('VV: drain below','Tip in the IVC, short of the atrium.','hfvvd',[...TRK,'hfvvr','hfvvd'],[-.2,.05,1],['rab','ivc'],{ghost:RG}),
S('VV: return above','Tip at the top of the right atrium. Keep the two apart.','hfvvr',[...TRK,'hfvvr','hfvvd'],[-.2,.05,1],['rab','svc','ijv'],{ghost:RG}),
S('VV: one cannula','Drains both cavae, returns in the middle.','hfvvb',[...TRK,'hfvvb','hfvvj','atl','stl','ptl'],[-.35,.05,1],['rab','svc'],{ghost:RG})]});
tours.push({n:'Balloon, axial pump and venting',d:'Position of each device',g:'op',s:[
S('VV: aim the jet','At the tricuspid valve.','hfvvj',['rab','svcj','ivcj','hfvvb','hfvvj','atl','stl','ptl'],[-.9,.25,.75],['atl','hfvvj'],{ghost:['rab','svcj','ivcj']}),
S('Balloon','Two centimetres beyond the left subclavian, and above the renal arteries.','hfib',['hfpva','dta','arch','aao','lsa','lcca','bca','hfib','hfibc','lmb','rmb','tr'],[.45,.05,1],['hfib','arch'],{ghost:['dta','arch','hfpva']}),
S('Balloon shaft','Common femoral artery, below the inguinal ligament.','hfibc',['hfpva','hfpvv','hfib','hfibc'],[.3,.05,1],['hfpva'],{ghost:['hfpva','hfpvv']}),
S('Axial pump','Across the aortic valve, along the outflow tract.','hfax',['hfax','hfaxw','hfaxc','lv','lab','laa','av','aao','aml','pml'],[.6,.2,1],['lv'],{ghost:['aao'],hide:['alpm','pmpm'],cut:'lax'}),
S('Inlet and outlet','Inlet 3.5 cm below the annulus and clear of the mitral valve. Outlet above the leaflets.','hfaxw',['hfax','hfaxw','av','aml','pml','hfpma','hfpmb','hfpmp','hfpmq','aao'],[.5,.1,1],['hfaxw','av'],{ghost:['aao','aotr','aotl','aotn','aot']}),
S('Round the arch','From the groin, or from the axillary artery through a graft.','hfaxc',['hfax','hfaxw','hfaxc','av','aao','arch','dta','bca','lcca','lsa','hfpva'],[.5,.1,1],['arch','av'],{ghost:['aao','arch','dta','hfpva']}),
S('Apical vent','For a ventricle that distends on VA ECMO.','hfvna',['hfvna',...ALLH],[.7,.05,1],['heart'],{hide:HH})]});
const PAs=['pt','rpa','rpai','ta','lpa','lpai'],SEGA=['rs1a','rs2a','rs3a','rs4a','rs5a','rs6a','rs8a','rs9a','rs10a','ls1a','ls2a','ls3a','ls4a','ls5a','ls6a','ls78a','ls9a','ls10a'],HT=['rab','raa','svcj','ivcj','rvin','rvap','rvout','lv','lab','laa'],HTH=['alpm','pmpm'],GVx=['aao','arch','dta','bca','lcca','lsa','ivc','lbcv','rbcv'];
tours.push({n:'Acute pulmonary embolectomy',d:'Clot, trunk incision, right incision',g:'op',s:[
S('Clot at the bifurcation','Loose clot lies across the division and runs into both arteries.','hfpe',['hfpe',...PAs,...HT,'svc','aao','arch','ivc'],[.05,.55,1],['hfpe','pt'],{hide:HTH,ghost:[...PAs,'aao','arch','svc']}),
S('Open the trunk','Well above the valve and toward the left artery.','hfpei',['hfpei',...PAs,...HT,'svc','aao','arch','ivc','lm','lad'],[.45,.4,1],['pt','hfpei'],{hide:HTH}),
S('Right side','Between the aorta and the SVC, for clot that will not come through the trunk.','hfper',['hfper','hfpei',...PAs,...HT,'hfpts','aao','arch','ivc','phr'],[-.55,.75,.75],['hfper'],{hide:HTH,ghost:['aao','arch']})]});
tours.push({n:'Pulmonary endarterectomy',d:'Exposure, plane, specimen',g:'op',s:[
S('Hold the SVC aside','Free it all round, up to the brachiocephalic vein. Watch the phrenic nerve on its outer side.','hfpts',['hfpts',...PAs,...HT,'aao','arch','ivc','phr','lbcv','rbcv','azy','rspv'],[-.6,.55,.8],['hfpts','aao'],{hide:HTH}),
S('Right incision','From beneath the aorta to the lower lobe artery, in the middle of the vessel.','hfpt',['hfpt','hfpts',...PAs,'aao','arch','rab','raa','svcj','lab','rspv','ripv'],[-.75,.45,.75],['hfpt','rpai'],{ghost:['aao','arch','hfpts']}),
S('Left incision','From the trunk to the pericardial reflection and no further.','hfpty',['hfpty',...PAs,...HT,'aao','arch','svc','phr','la_','lspv'],[.7,.4,.8],['hfpty','lpa'],{hide:HTH}),
S('Two layers','The outer wall stays. The thick lining comes away.','hfpto',['hfpto','hfptp','aao','hfpts','rmb','bi'],[-.6,.5,.85],['hfpto'],{ghost:['aao','hfpts']}),
S('Find the plane','Start on the back wall. The bed should look smooth and white.','hfptp',['hfpto','hfptp'],[-.35,.6,.85],['hfptp']),
S('Draw it out','Every branch has to end in a tail.','hfpss',['hfpss','hfpto','hfpt','aao','hfpts','rab','raa','svcj','rvin','rvout'],[-.5,.1,1],['hfpss'],{ghost:['aao','hfpts']}),
S('Why the circulation is stopped','Enlarged bronchial arteries fill the opened artery from beyond.','hfbr',['hfbr','dta','arch','tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','rpa','lpa','rpai','lpai'],[-.25,.15,-1],['hfbr'],{ghost:['rpa','lpa','rpai','lpai']})]});
tours.push({n:'Levels of chronic thromboembolic disease',d:'UCSD levels I to IV',g:'op',s:[
S('Level I','Starts in the main arteries.','hfpl1',['hfpl1',...PAs,...SEGA],[.05,.2,1],['hfpl2','hfpl1'],{plain:0,ghost:[...PAs,...SEGA]}),
S('Level II','Starts in lobar or interlobar arteries.','hfpl2',['hfpl2',...PAs,...SEGA],[.05,.2,1],['hfpl2','hfpl1'],{plain:0,ghost:[...PAs,...SEGA]}),
S('Level III','Starts at the segmental origins. The main arteries look clean.','hfpl3',['hfpl3',...PAs,...SEGA],[.05,.15,1],['hfpl3'],{plain:0,ghost:[...PAs,...SEGA]}),
S('Level IV','Starts beyond them, in subsegmental branches.','hfpl4',['hfpl4',...PAs,...SEGA],[.05,.1,1],['hfpl4'],{plain:0,ghost:[...PAs,...SEGA]})]});
const HX=['heart','aao','arch','pt','svc','ivc','lbcv','rbcv','bca','lcca','lsa'],CG=['ribs','ccar','ster'];
tours.push({n:'Redo sternotomy',d:'What the saw can meet',g:'op',s:[
S('The old line','Oscillating saw, outer table first, wires left to lift the bone.','hfrs',['hfrs','ster','ccar','clav','ribs'],[.15,.05,1],['ster']),
S('Stuck to the bone','Right ventricle below, brachiocephalic vein above. Seen from the left.','hfrsa',['hfrsa',...HX,'ster'],[1,.12,.1],['hfrsa','ster'],{hide:HH}),
S('Brachiocephalic vein','First in line behind the manubrium.','lbcv',['hfrsa','lbcv','rbcv','svc','aao','arch','bca','lcca','lsa','ster','thy'],[.55,.5,1],['lbcv','aao'],{ghost:['ster','thy']}),
S('Patent LIMA graft','Drifted to the midline and stuck. Losing it can stop the heart.','hfrsg',['hfrsg',...HX,'ster','phr'],[.55,.12,1],['hfrsg'],{hide:HH,ghost:['ster']}),
S('From behind the sternum','The graft on the back of the bone.','hfrsg',['hfrsg','hfrs','ster','ccar','clav'],[.3,.1,-1],['ster'])]});
tours.push({n:'Pericardiectomy',d:'Phrenic to phrenic, floor and back',g:'op',s:[
S('Front','Between the two phrenic nerves, about 1 cm short of each.','hfpc',['hfpc','hfpcs','phr',...HX],[.12,.12,1],['hfpc'],{hide:HH}),
S('Front removed','Right ventricle and front of the left ventricle are free. Both nerves are safe on their strips.','phr',['hfpcs','hfpcd','hfpcl','phr',...HX],[.35,.12,1],['hfpcs'],{hide:HH}),
S('Floor','Lifted off the diaphragm, back to the IVC.','hfpcd',['hfpcd','hfpcs','phr',...HX],[.1,-.9,.55],['hfpcd'],{hide:HH}),
S('Behind the left nerve','From the nerve to just short of the pulmonary veins.','hfpcl',['hfpcl','hfpcs','phr','lspv','lipv',...HX],[1,.05,-.15],['hfpcl'],{hide:HH}),
S('What stays','Strips under the nerves, and the back of the sac.','hfpcs',['hfpcs','phr','lspv','lipv','rspv','ripv',...HX],[.8,.15,.7],['hfpcs'],{hide:HH})]});
tours.push({n:'Pericardial window and drain',d:'Below the xiphoid or from the left',g:'op',s:[
S('Incisions','Short midline cut below the xiphoid.','hfpwi',['hfpwi','hfpw','ster','ccar','ribs','dia','phr'],[.25,-.1,1],['hfpwi','hfpw'],{ghost:['ster','ccar','ribs','dia']}),
S('Two windows','The lower one drains the floor. The left one opens in front of the phrenic nerve into the pleura.','hfpw',['hfpw','phr',...HX],[.65,-.15,.9],['hfpw'],{hide:HH}),
S('Drain','Left in for several days.','hfpwt',['hfpw','hfpwt','phr','dia',...HX],[.2,-.35,1],['hfpwt','hfpw'],{hide:HH,ghost:['dia']})]});
tours.push({n:'Resuscitative thoracotomy',d:'Five moves through the left chest',g:'op',s:[
S('Incision','Fourth or fifth space, sternum to posterior axillary line.','hfet',['hfet','ribs','ccar','ster','clav','intc'],[.65,.05,1],['hfet','ster']),
S('Open the pericardium','Lengthwise, in front of the phrenic nerve.','hfetp',['hfetp','peri','phr','pcph','lpa','lspv','lipv','lmb','arch','dta','lsa'],[1,.05,.35],['peri']),
S('Clamp the aorta','Above the diaphragm, with the lung lifted forward. The oesophagus is in front.','hfetc',['hfetc','dta','eso','arch','lsa','peri','phr','lspv','lipv','lpa','lmb','dia'],[1,.05,-.1],['hfetc','dta'],{ghost:['dia']}),
S('Clamp the hilum','Whole lung root in one clamp, after dividing the ligament.','hfeth',['hfeth','lpa','lpai','lspv','lipv','lmb','lulb','lllb','peri','phr','vag','dta','arch'],[1,.1,.3],['hfeth']),
S('Or twist it','Turn the lung 180 degrees on its root.','hfett',['hfett','lul','lll','lpa','lspv','lipv','lmb','dta','arch','peri'],[1,.05,.15],['lul','lll'],{ghost:['lul','lll']}),
S('Clamshell','Across the sternum if you cannot see. Tie the internal thoracic arteries.','hfetx',['hfetx','hfet','ribs','ccar','ster','clav','ima'],[.05,.05,1],['hfetx','ster'],{ghost:['ribs','ccar','ster']})]});
tours.push({n:'Cardiac wound beside a coronary artery',d:'Stitch under the vessel',g:'op',s:[
S('The wound','A slit a few millimetres from the LAD. Finger first.','hfcw',['hfcw','lad','d1','aiv','aao','pt'],[.75,.25,1],['lad']),
S('The track','Through the free wall into the cavity.','hfcwk',['hfcw','hfcwk','lad'],[.65,.25,1],['hfcw'],{cut:'sax',at:.86}),
S('Pass deep to the artery','In on one side, under the vessel, out on the other.','hfcws',['hfcw','hfcws','hfcwp','hfcwk','lad','d1'],[.2,.1,1],['hfcws'],{ghost:['hfcw']}),
S('Pledgets','On both sides, with the LAD free between them.','hfcwp',['hfcw','hfcws','hfcwp','lad','d1','aiv'],[.75,.55,.7],['hfcwp'])]});
tours.push({n:'Left atrial myxoma',d:'Two atriotomies, septal disc, patch',g:'op',s:[
S('On the septum','Stalk at the edge of the oval fossa. The tumour lies over the mitral valve.','hfmx',['hfmx',...WALLS,'aml','pml','lspv','lipv','rspv','ripv'],[0,0,1],['lab','hfmx'],{cut:'a4c'}),
S('Left atriotomy first','Behind the interatrial groove. Find the stalk and leave the tumour alone.','oatr',[...ALLH,'oatr'],[-1,.1,.1],['ias','lab','rab'],{hide:HH}),
S('Then the right atrium','An oblique cut in front of the terminal groove.','hfmxa',[...ALLH,'hfmxa','oatr','san'],[-1,.15,.45],['rab','raa'],{hide:HH}),
S('Cut round the stalk','A disc of septum with 5 mm to spare, seen from the right.','hfmxl',['hfmxl','ias','fossa','limbus','koch','cs','avn','tv','rab','hfmx','svcj','ivcj'],'tricuspid',['hfmxl','koch'],{ghost:['rab','ias','svcj','ivcj'],hide:['cht']}),
S('Disc out','Left atrium seen through the gap.','hfmxh',['hfmxh'],[0,0,1],['hfmxh'],{cut:'a4c'}),
S('Patch','Pericardium over the gap.','hfmxp',['hfmxp','hfmxs','hfmxh'],[0,0,1],['hfmxp','hfmxs'],{cut:'a4c'}),
S('Stitches near the node','The lower front edge faces the coronary sinus and AV node.','hfmxs',['hfmxs','hfmxp','ias','koch','cs','avn','tv','rab','svcj','ivcj'],'tricuspid',['hfmxs','koch'],{ghost:['rab','ias','svcj','ivcj'],hide:['cht']})]});
}
// ---- module lg
{Object.assign(WEB,{lgnom:['Names of upper lobe subsegments, table, 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC8977263/'],lgsar:['Names of all subsegmental bronchi, Saremi and Kiyosue, 2021','https://radiologykey.com/2-tracheobronchial-system/'],lgrml:['Bronchi of the right middle and lower lobes, CT of 270 patients, 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5437148/']});
tours.push(
{n:"Subsegments: right upper lobe",d:"6 parts, with their bronchi and arteries",g:'tour',h:'Lung',s:[{n:'All of them',t:"Each colour is one subsegment. Tap one to read about it, or go through the segments in turn.",sel:'sgru',plain:1,show:["sr1a", "sr1b", "sr2a", "sr2b", "sr3a", "sr3b"],dir:[-0.85, 0.25, 0.75],focus:["sr1a", "sr1b", "sr2a", "sr2b", "sr3a", "sr3b"]},{n:"S1",t:"Two parts. S1a is the very top. S1b lies in front and leans on S3.",sel:'sr1a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr1a", "sr1b", "sr2a", "sr2b", "sr3a", "sr3b"],ghost:["sr2a", "sr2b", "sr3a", "sr3b"],dir:[-0.85, 0.25, 0.75],focus:["sr1a", "sr1b"]},{n:"S1 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr1ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr1a", "sr1b", "sr1ab", "sr1aa", "sr1bb", "sr1ba"],ghost:["sr1a", "sr1b"],dir:[-0.85, 0.25, 0.75],focus:["sr1a", "sr1b"]},{n:"S2",t:"S2a looks backwards. S2b lies against the ribs and touches S3a at the side.",sel:'sr2a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr1a", "sr1b", "sr2a", "sr2b", "sr3a", "sr3b"],ghost:["sr1a", "sr1b", "sr3a", "sr3b"],dir:[-0.85, 0.25, 0.75],focus:["sr2a", "sr2b"]},{n:"S2 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr2ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr2a", "sr2b", "sr2ab", "sr2aa", "sr2bb", "sr2ba"],ghost:["sr2a", "sr2b"],dir:[-0.85, 0.25, 0.75],focus:["sr2a", "sr2b"]},{n:"S3",t:"S3a reaches the side wall. S3b is the front and inner part.",sel:'sr3a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr1a", "sr1b", "sr2a", "sr2b", "sr3a", "sr3b"],ghost:["sr1a", "sr1b", "sr2a", "sr2b"],dir:[-0.85, 0.25, 0.75],focus:["sr3a", "sr3b"]},{n:"S3 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr3ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr3a", "sr3b", "sr3ab", "sr3aa", "sr3bb", "sr3ba"],ghost:["sr3a", "sr3b"],dir:[-0.85, 0.25, 0.75],focus:["sr3a", "sr3b"]}]},
{n:"Subsegments: right middle lobe",d:"4 parts, with their bronchi and arteries",g:'tour',h:'Lung',s:[{n:'All of them',t:"Each colour is one subsegment. Tap one to read about it, or go through the segments in turn.",sel:'sgrm',plain:1,show:["sr4a", "sr4b", "sr5a", "sr5b"],dir:[-0.7, 0.05, 1],focus:["sr4a", "sr4b", "sr5a", "sr5b"]},{n:"S4",t:"S4a is the outer back part, along the oblique fissure. S4b is the lower front part, next to S5.",sel:'sr4a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr4a", "sr4b", "sr5a", "sr5b"],ghost:["sr5a", "sr5b"],dir:[-0.7, 0.05, 1],focus:["sr4a", "sr4b"]},{n:"S4 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr4ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr4a", "sr4b", "sr4ab", "sr4aa", "sr4bb", "sr4ba"],ghost:["sr4a", "sr4b"],dir:[-0.7, 0.05, 1],focus:["sr4a", "sr4b"]},{n:"S5",t:"S5a is the upper part and S5b the lower part, beside the heart.",sel:'sr5a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr4a", "sr4b", "sr5a", "sr5b"],ghost:["sr4a", "sr4b"],dir:[-0.7, 0.05, 1],focus:["sr5a", "sr5b"]},{n:"S5 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr5ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr5a", "sr5b", "sr5ab", "sr5aa", "sr5bb", "sr5ba"],ghost:["sr5a", "sr5b"],dir:[-0.7, 0.05, 1],focus:["sr5a", "sr5b"]}]},
{n:"Subsegments: right lower lobe",d:"12 parts, with their bronchi and arteries",g:'tour',h:'Lung',s:[{n:'All of them',t:"Each colour is one subsegment. Tap one to read about it, or go through the segments in turn.",sel:'sgrl',plain:1,show:["sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],dir:[-1, 0.05, -0.25],focus:["sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"]},{n:"S6",t:"Seen from behind. S6a is the top. S6b looks to the side. S6c lies beside the spine.",sel:'sr6a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],ghost:["sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],dir:[-0.4, 0.08, -1],focus:["sr6a", "sr6b", "sr6c"]},{n:"S6 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr6ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr6ab", "sr6aa", "sr6bb", "sr6ba", "sr6cb", "sr6ca"],ghost:["sr6a", "sr6b", "sr6c"],dir:[-0.4, 0.08, -1],focus:["sr6a", "sr6b", "sr6c"]},{n:"S7",t:"Seen from the inner side. The only basal segment that faces the mediastinum. S7a lies in front of the inferior pulmonary vein and S7b behind it. It is the smallest basal segment here.",sel:'sr7a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],ghost:["sr6a", "sr6b", "sr6c", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],dir:[0.95, 0.05, 0.35],focus:["sr7a", "sr7b"]},{n:"S7 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr7ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr7a", "sr7b", "sr7ab"],ghost:["sr7a", "sr7b"],dir:[0.95, 0.05, 0.35],focus:["sr7a", "sr7b"]},{n:"S8",t:"S8a looks to the side, up to the fissure. S8b sits on the diaphragm.",sel:'sr8a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],ghost:["sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],dir:[-1, 0.05, -0.25],focus:["sr8a", "sr8b"]},{n:"S8 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr8aa',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr8a", "sr8b", "sr8aa", "sr8bb", "sr8ba"],ghost:["sr8a", "sr8b"],dir:[-1, 0.05, -0.25],focus:["sr8a", "sr8b"]},{n:"S9",t:"S9a looks to the side. S9b sits on the diaphragm.",sel:'sr9a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],ghost:["sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr10a", "sr10b", "sr10c"],dir:[-1, 0.05, -0.25],focus:["sr9a", "sr9b"]},{n:"S9 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr9ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr9a", "sr9b", "sr9ab", "sr9aa", "sr9bb", "sr9ba"],ghost:["sr9a", "sr9b"],dir:[-1, 0.05, -0.25],focus:["sr9a", "sr9b"]},{n:"S10",t:"Seen from behind. S10a is the upper back part, just under S6. S10b and S10c form the base, to the side and beside the spine.",sel:'sr10a',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b", "sr10a", "sr10b", "sr10c"],ghost:["sr6a", "sr6b", "sr6c", "sr7a", "sr7b", "sr8a", "sr8b", "sr9a", "sr9b"],dir:[-0.4, 0.02, -1],focus:["sr10a", "sr10b", "sr10c"]},{n:"S10 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sr10ab',plain:1,show:["rspv","ripv","rpa","ta","rpai","rmb","rulb","bi","rllb","sr10a", "sr10b", "sr10c", "sr10ab", "sr10aa", "sr10bb", "sr10ba", "sr10cb", "sr10ca"],ghost:["sr10a", "sr10b", "sr10c"],dir:[-0.4, 0.02, -1],focus:["sr10a", "sr10b", "sr10c"]}]},
{n:"Subsegments: left upper lobe",d:"10 parts, with their bronchi and arteries",g:'tour',h:'Lung',s:[{n:'All of them',t:"Each colour is one subsegment. Tap one to read about it, or go through the segments in turn.",sel:'sglu',plain:1,show:["sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],dir:[0.85, 0.25, 0.75],focus:["sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"]},{n:"S1+2",t:"On the left, apex and posterior segment share a stem, so they are named together. S1+2a is the top, b the back and c the side.",sel:'sl1a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],ghost:["sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],dir:[0.85, 0.25, 0.75],focus:["sl1a", "sl2b", "sl2c"]},{n:"S1+2 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl1ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl1a", "sl2b", "sl2c", "sl1ab", "sl1aa", "sl2bb", "sl2ba", "sl2cb", "sl2ca"],ghost:["sl1a", "sl2b", "sl2c"],dir:[0.85, 0.25, 0.75],focus:["sl1a", "sl2b", "sl2c"]},{n:"S3",t:"Three parts. S3c is the upper one, under S1+2. S3a looks to the side and S3b to the front.",sel:'sl3a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],ghost:["sl1a", "sl2b", "sl2c", "sl4a", "sl4b", "sl5a", "sl5b"],dir:[0.85, 0.25, 0.75],focus:["sl3a", "sl3b", "sl3c"]},{n:"S3 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl3ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl3a", "sl3b", "sl3c", "sl3ab", "sl3aa", "sl3bb", "sl3ba", "sl3cb", "sl3ca"],ghost:["sl3a", "sl3b", "sl3c"],dir:[0.85, 0.25, 0.75],focus:["sl3a", "sl3b", "sl3c"]},{n:"S4",t:"S4a reaches the side and the fissure. S4b is the front.",sel:'sl4a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],ghost:["sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl5a", "sl5b"],dir:[0.85, 0.25, 0.75],focus:["sl4a", "sl4b"]},{n:"S4 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl4ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl4a", "sl4b", "sl4ab", "sl4aa", "sl4bb", "sl4ba"],ghost:["sl4a", "sl4b"],dir:[0.85, 0.25, 0.75],focus:["sl4a", "sl4b"]},{n:"S5",t:"S5a lies above S5b, which ends at the tip of the lingula.",sel:'sl5a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b", "sl5a", "sl5b"],ghost:["sl1a", "sl2b", "sl2c", "sl3a", "sl3b", "sl3c", "sl4a", "sl4b"],dir:[0.85, 0.25, 0.75],focus:["sl5a", "sl5b"]},{n:"S5 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl5aa',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl5a", "sl5b", "sl5aa", "sl5bb", "sl5ba"],ghost:["sl5a", "sl5b"],dir:[0.85, 0.25, 0.75],focus:["sl5a", "sl5b"]}]},
{n:"Subsegments: left lower lobe",d:"10 parts, with their bronchi and arteries",g:'tour',h:'Lung',s:[{n:'All of them',t:"Each colour is one subsegment. Tap one to read about it, or go through the segments in turn.",sel:'sgll',plain:1,show:["sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],dir:[1, 0.05, -0.25],focus:["sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"]},{n:"S6",t:"Seen from behind. The same three parts as on the right: top, side, and beside the spine.",sel:'sl6a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],ghost:["sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],dir:[0.4, 0.08, -1],focus:["sl6a", "sl6b", "sl6c"]},{n:"S6 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl6ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl6a", "sl6b", "sl6c", "sl6ab", "sl6aa", "sl6bb", "sl6ba", "sl6cb", "sl6ca"],ghost:["sl6a", "sl6b", "sl6c"],dir:[0.4, 0.08, -1],focus:["sl6a", "sl6b", "sl6c"]},{n:"S7+8",t:"S7 and S8 share a stem on the left. S8a looks to the side and S8b sits on the diaphragm.",sel:'sl78a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],ghost:["sl6a", "sl6b", "sl6c", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],dir:[1, 0.05, -0.25],focus:["sl78a", "sl78b"]},{n:"S7+8 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl78ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl78a", "sl78b", "sl78ab", "sl78aa", "sl78bb", "sl78ba"],ghost:["sl78a", "sl78b"],dir:[1, 0.05, -0.25],focus:["sl78a", "sl78b"]},{n:"S9",t:"S9a looks to the side. S9b is the lower part, on the diaphragm.",sel:'sl9a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],ghost:["sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl10a", "sl10b", "sl10c"],dir:[1, 0.05, -0.25],focus:["sl9a", "sl9b"]},{n:"S9 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl9ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl9a", "sl9b", "sl9ab", "sl9aa", "sl9bb", "sl9ba"],ghost:["sl9a", "sl9b"],dir:[1, 0.05, -0.25],focus:["sl9a", "sl9b"]},{n:"S10",t:"Seen from behind. S10a is the upper back part. S10b and S10c form the base, to the side and beside the spine.",sel:'sl10a',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b", "sl10a", "sl10b", "sl10c"],ghost:["sl6a", "sl6b", "sl6c", "sl78a", "sl78b", "sl9a", "sl9b"],dir:[0.4, 0.02, -1],focus:["sl10a", "sl10b", "sl10c"]},{n:"S10 inside",t:"Bronchus and artery of each part, with the lung made clear. The veins, not drawn here, run between the parts.",sel:'sl10ab',plain:1,show:["lspv","lipv","lpa","lpai","lmb","lulb","lllb","sl10a", "sl10b", "sl10c", "sl10ab", "sl10aa", "sl10bb", "sl10ba", "sl10cb", "sl10ca"],ghost:["sl10a", "sl10b", "sl10c"],dir:[0.4, 0.02, -1],focus:["sl10a", "sl10b", "sl10c"]}]},
{n:'Where each lobe drains',d:'Lymph routes to the mediastinum',g:'tour',h:'Mediastinum',s:[{n:"Right S1 and S2",t:"Straight up the right side: hilum, azygos arch, trachea, neck.",sel:'lyx1',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx1','rul'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','rul'],dir:[-0.45, 0.1, 1],focus:['lyx1','n7','n2','rul']},{n:"Right S3",t:"Half goes that way too. The rest goes under the carina, or forward and across to the left.",sel:'lyx2',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx2','rul'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','rul'],dir:[-0.35, 0.15, 1],focus:['lyx2','n7','n2','rul']},{n:"Middle lobe and S6",t:"Under the carina, or straight to the azygos nodes. Cancers of S6 often take the direct way.",sel:'lyx3',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx3','rml','rs6'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','rml','rs6'],dir:[-0.5, 0.05, 0.9],focus:['lyx3','n7','n2','rml','rs6']},{n:"Right basal segments",t:"Under the carina first. Station 7 is the first mediastinal stop for the base.",sel:'lyx4',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx4','rs8','rs9','rs10'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','rs8','rs9','rs10'],dir:[-0.5, 0.05, 0.9],focus:['lyx4','n7','n2','rs8','rs9','rs10']},{n:"Left S1+2",t:"Through the aortopulmonary window, then beside the vagus or the recurrent nerve.",sel:'lyx5',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx5','ls1','ls2'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','ls1','ls2'],dir:[0.7, 0.1, 0.9],focus:['lyx5','n7','n2','ls1','ls2']},{n:"Left S3 and lingula",t:"In front of the aorta and up beside the phrenic nerve.",sel:'lyx6',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx6','ls3','ls4'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','ls3','ls4'],dir:[0.6, 0.1, 1],focus:['lyx6','n7','n2','ls3','ls4']},{n:"Along the left main bronchus",t:"To 4L, then up on the left or across to the right.",sel:'lyx7',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx7','ls6'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','ls6'],dir:[0.5, 0.1, 1],focus:['lyx7','n7','n2','ls6']},{n:"Left basal segments",t:"Under the carina, and from there usually to the right side.",sel:'lyx8',plain:1,show:['tr','rmb','lmb','svc','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','lbcv','rbcv','bi','rulb','rllb','lulb','lllb','dta','phr','vag','rln','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10','n11','n12','lyx8','ls9','ls10'],ghost:['svc','aao','arch','pt','lbcv','rbcv','rpa','lpa','bca','lcca','lsa','dta','eso','azy','ls9','ls10'],dir:[0.5, 0.05, 1],focus:['lyx8','n7','n2','ls9','ls10']}]},
{n:'Mediastinal node dissection',d:'Four packets and their landmarks',g:'op',h:'Mediastinum',s:[{n:"Right paratracheal, 2R and 4R",t:"Open the pleura along the cava. Sling the azygos and pull it down, lift the cava forward, and take the fat off the trachea from the brachiocephalic artery to the upper lobe bronchus.",sel:'lyp4',plain:1,ghost:[],show:['tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','svc','rbcv','lbcv','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','phr','vag','rln','dta','rspv','ripv','lspv','lipv','la_','lyp4'],dir:[-1, 0.2, 0.35],focus:['lyp4'],tags:1},{n:"Subcarinal, 7, from the right",t:"Open the pleura behind, between the inferior vein and the azygos. Hold the oesophagus back and the bronchus intermedius forward. Clear the left main bronchus first.",sel:'lyp7',plain:1,ghost:['eso','azy'],show:['tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','svc','rbcv','lbcv','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','phr','vag','rln','dta','rspv','ripv','lspv','lipv','la_','lyp7'],dir:[-0.75, -0.1, -1],focus:['lyp7'],tags:1},{n:"Aortopulmonary, 5 and 6",t:"Open the pleura between the phrenic and vagus nerves. Find the ligament and keep heat away from it, because the recurrent nerve is right behind.",sel:'lyp5',plain:1,ghost:[],show:['tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','svc','rbcv','lbcv','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','phr','vag','rln','dta','rspv','ripv','lspv','lipv','la_','lyp5'],dir:[1, 0.25, 0.55],focus:['lyp5'],tags:1},{n:"Subcarinal, 7, from the left",t:"Open the pleura in front of the descending aorta. The space is deep, so draw the left main bronchus forward and the oesophagus back.",sel:'lyp7',plain:1,ghost:['dta','eso'],show:['tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','svc','rbcv','lbcv','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','phr','vag','rln','dta','rspv','ripv','lspv','lipv','la_','lyp7'],dir:[0.8, -0.2, -0.9],focus:['lyp7'],tags:1},{n:"Pulmonary ligament, 8 and 9",t:"Seen from behind. These come while the ligament is freed, up to the inferior vein.",sel:'lyp9',plain:1,ghost:[],show:['tr','rmb','lmb','bi','rulb','lulb','lllb','rllb','svc','rbcv','lbcv','arch','aao','bca','lcca','lsa','azy','eso','rpa','lpa','pt','phr','vag','rln','dta','rspv','ripv','lspv','lipv','la_','lyp9','iplg'],dir:[-0.75, -0.1, -0.9],focus:['lyp9'],tags:1}]});
}
// ---- module lv
{Object.assign(WEB,{
mvann:['Mitral annular area through the beat, Circulation 2012','https://www.ahajournals.org/doi/10.1161/CIRCULATIONAHA.111.084483'],
mvsad:['Mitral saddle shape, JAHA 2013','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3698758/'],
cmrdesc:['Annular descent on MRI, JCMR 2014','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4045599/'],
lang15:['ASE and EACVI chamber quantification, 2015','https://www.asecho.org/wp-content/uploads/2016/02/2015_ChamberQuantificationREV.pdf'],
annct:['Aortic annulus in systole and diastole on CT, 2016','https://pubmed.ncbi.nlm.nih.gov/26239964/'],
ahhv:['Conduction intervals at electrophysiology study, JACC 1997','https://www.jacc.org/doi/10.1016/S0735-1097(97)00267-2'],
lastrain:['Left atrial volumes and function on MRI, JCMR 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC5056480/'],
strain:['Normal left ventricular strain, meta-analysis, 2013','https://www.ncbi.nlm.nih.gov/books/NBK127156/'],
twist:['Left ventricular twist on 3D echo, STAAB cohort, 2024','https://www.nature.com/articles/s41598-024-81662-x'],
tagmri:['Left ventricular twist on tagged MRI','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3560035/'],
durrer:['Durrer, total excitation of the isolated human heart, Circulation 1970','https://www.ahajournals.org/doi/10.1161/01.cir.41.6.899'],
cchs:['Cardiac time intervals, Copenhagen City Heart Study','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11946970/'],
tee13:['ASE and SCA comprehensive TOE guideline, 2013','https://www.asecho.org/wp-content/uploads/2014/05/2013_Performing-Comprehensive-TEE.pdf'],
bse20:['British Society of Echocardiography minimum dataset, 2020','https://eprints.whiterose.ac.uk/id/eprint/201179/']});
{const H=['heart','arch','pt','svc','ivc','lspv','rspv','lipv','ripv'],hd=['cond','peri'],a4={show:H,hide:hd,dir:[0,0,1],cut:'a4c',at:.5,focus:['lv','la','rv','ra'],plain:1},lx={...a4,cut:'lax'},vp={show:['mv','tv','av','pv'],dir:[-.25,1,-.35],focus:['mv','tv','av','pv'],plain:1},st=(n,sel,b,o,t)=>({n,sel,beat:b,...o,t});
tours.push({n:'One heartbeat',d:'Six phases, with the valves and walls in position',g:'tour',h:'General',s:[
 st('End of filling','lv',.852,a4,'The ventricle is full and the atria have just emptied. The mitral and tricuspid leaflets are closing. All of the times here are measured from the start of ventricular contraction.'),
 st('Isovolumic contraction','mv',.03,a4,'About 40 ms on tissue Doppler. All four valves are shut. Pressure climbs with no change in volume.'),
 st('Ejection','av',.12,vp,'The four valves seen from above and behind, with the walls removed. The aortic and pulmonary cusps have swung out toward the sinuses, and the mitral and tricuspid leaflets are shut. Ejection lasts about 290 ms on tissue Doppler. Older methods give about 415 ms.'),
 st('End of systole','annm',.335,a4,'The mitral annulus has come down 13 to 15 mm toward an apex that hardly moves. The tricuspid annulus has come down about 23 mm. The wall is at its thickest.'),
 st('Isovolumic relaxation','lv',.39,a4,'About 96 ms on the same tissue Doppler study. Every valve is shut and the ventricle untwists.'),
 st('Rapid filling','mv',.5,vp,'The same view in diastole. The arterial valves are shut and the mitral leaflets swing wide open into the ventricle. The anterior leaflet comes close to the septum, the space that narrows in obstructive cardiomyopathy.'),
 st('Diastasis','mv',.66,a4,'Little flow. The leaflets drift half shut. This is the phase that disappears first as the heart rate rises.'),
 st('Atrial contraction','la',.80,a4,'The atria empty and the leaflets reopen. The base moves back up a few millimetres. In atrial fibrillation this step is lost.')]});
const wv={show:['heart'],hide:['peri'],dir:[0,0,1],cut:'a4c',at:.5,plain:1,wave:1,focus:['lv','la','rv','ra']},surf={show:['heart'],hide:['peri'],dir:[.15,.1,1],plain:1,wave:1};
tours.push({n:'Electrical activation',d:'From sinus node to the base of the ventricles',g:'tour',h:'Rhythm',s:[
 {...surf,n:'Sinus node',sel:'san',beat:.665,t:'The impulse starts at the upper end of the terminal groove. The coloured front shows muscle as it fires, on a modelled map.'},
 {...wv,n:'Atria',sel:'la',beat:.715,t:'The front crosses the right atrium, then the left. This is the P wave.'},
 {...wv,n:'Delay at the node','sel':'avn',beat:.755,t:'The impulse is held at the atrioventricular node. The AH interval is 60 to 125 ms and the HV interval 35 to 55 ms at electrophysiology study.'},
 {...wv,n:'Three left septal sites',sel:'lbb',beat:.818,t:'The left ventricle fires first, at three places: the middle of the septum, high on the anterior wall beside it, and low on the posterior wall beside it.'},
 {...wv,n:'Right ventricle',sel:'rbb',beat:.832,t:'Right ventricular activation starts near the anterior papillary muscle, 5 to 10 ms after the left.'},
 {...wv,n:'Endocardium to epicardium',sel:'lv',beat:.848,t:'The front moves outward through the wall. The septum and apex have fired. This is the QRS.'},
 {...surf,n:'Last to fire',sel:'lv5',beat:.012,dir:[.6,-.2,-1],t:'The posterobasal wall fires last, about 60 to 70 ms after the start.'}]});}
}
// ---- module nv
{Object.assign(WEB,{
nvdom:['Coronary dominance, meta-analysis of 39 studies, 2026','https://www.sciencedirect.com/science/article/pii/S1109966626001624'],
nvdomj:['Coronary dominance, review, JAHA','https://www.ahajournals.org/doi/pdf/10.1161/JAHA.123.032851'],
nvorig:['Coronary origin variants, pooled analysis, Diagnostics 2024','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11241028/'],
nvanom:['Main coronary anomalies, 58 studies pooled','https://pubmed.ncbi.nlm.nih.gov/41936934/'],
nvct9:['Coronary variants on dual-source CT, 924 patients','https://pmc.ncbi.nlm.nih.gov/articles/PMC6334062'],
nvcad5:['Left ventricular branches, 50 cadaver hearts','https://scielo.br/j/rbccv/a/xdwHPxqvdxDLrGpszxr4kVq/?lang=en'],
nvrami:['Ramus intermedius on CT, 4,866 patients','https://pmc.ncbi.nlm.nih.gov/articles/PMC10091592/'],
nvlmd:['Coronary variation, summary of an angiographic series','https://www.researchgate.net/publication/403503174_Prevalence_and_clinical_significance_of_coronary_artery_variations_A_systematic_review_with_meta-analysis'],
nvdual:['Dual anterior descending on CT, 2,080 patients, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10381748'],
nvdual4:['Dual anterior descending on CT, 1,337 patients','https://pmc.ncbi.nlm.nih.gov/articles/PMC4463358'],
nvcon3:['Separate conus openings, case and literature search, Medicina 2024','https://www.mdpi.com/1648-9144/60/5/730'],
nvsan:['Sinus node artery, meta-analysis of 21,455 hearts, 2016','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4743947/'],
nvavn:['AV nodal artery, small cadaver series','https://www.nepjol.info/index.php/AJMS/article/download/53315/49314'],
nvavb:['AV nodal branch, 31 cadaver hearts','https://pmc.ncbi.nlm.nih.gov/articles/PMC10042528/']});
const VEN=['rvin','rvap','rvout',...WALLS.filter(k=>/^lv/.test(k))],ATR=['rab','raa','svcj','ivcj','ias','lab'],WG=[...VEN,...ATR,'laa'];
const LC=['lm','lad','d1','d2','cx','om'],RC=['rca','conus','rvb','am'];
const inf=[-.12,-1,-.45],s_=(n,t,sel,show,dir,focus,o={})=>({n,t,sel,show,dir,focus,...o});
tours.push(
{n:'Coronary dominance',d:'Who gives the inferior artery, and what it means at the mitral annulus',g:'var',s:[
 s_('Right dominant, the usual','The right coronary turns at the crux, gives the inferior interventricular artery, and goes on to the left ventricle. About 82% of hearts.','rca',[...VEN,...ATR,...RC,'pda','plv','cx','om','cs'],inf,['pda','plv','rcad'],{hot:['pda','plv']}),
 s_('Left dominant','Now the circumflex runs the full length of the groove and gives the inferior artery. About 10%.','nvld',[...VEN,...ATR,'nvld','nvldr','om'],inf,['nvld']),
 s_('Along the whole mitral annulus','Seen from the left atrium. The artery follows the mural leaflet from one commissure to the other.','nvld',['nvld','nvava','mv','av','cs','avn','his','lm','lad','trigr','trigl'],'mitral',['mv','nvld'],{hide:['chm'],ghost:['cs']}),
 s_('Nodal artery from the left','The artery to the AV node leaves the circumflex at the crux and runs beside the medial commissure.','nvava',['nvld','nvava','avn','his','koch','cs','mv','tv','annm'],[-.25,-.35,-1],['nvava','avn','cs'],{hide:['chm','cht'],ghost:['cs','koch']}),
 s_('A small right coronary','It stops at the acute margin and never reaches the crux. Normal, not blocked.','nvldr',[...VEN,...ATR,'nvldr','lm','lad','aao','svc','pt'],[-.75,.05,1],['nvldr','rvin']),
 s_('Balanced','The circumflex takes all the inferolateral branches.','nvbal',[...VEN,...ATR,'nvbal','nvbar','plv','om'],inf,['nvbal','nvbar'],{hot:['plv']}),
 s_('Right side of a balanced heart','The right coronary gives the inferior artery and ends there.','nvbar',[...VEN,...ATR,'nvbal','nvbar','plv','om'],[-.5,-1,.2],['nvbar'])]},
{n:'How the left coronary divides',d:'Two branches, three, or no stem at all',g:'var',s:[
 s_('Ramus intermedius','A third branch, between the anterior descending and the circumflex, to the obtuse margin.','nvram',[...VEN,...ATR,'nvram','lm','lad','d2','cx','aao','pt','laa'],[1,.35,.55],['nvram','lm'],{ghost:['pt','laa']}),
 s_('One large marginal','The first obtuse marginal supplies the whole lateral wall.','nvoml',[...VEN,...ATR,'nvoml','nvcxs','laa','lm','lad','d1','d2'],[1,.15,.1],['nvoml','lm'],{ghost:['laa']}),
 s_('And a circumflex that ends early','Beyond that branch the circumflex tapers out in the groove.','nvcxs',[...VEN,...ATR,'nvoml','nvcxs','laa','lm','lad'],[1,.35,-.45],['nvcxs'],{ghost:['laa']}),
 s_('Several small marginals','Slim parallel branches, none large enough to choose.','nvomm',[...VEN,...ATR,'nvomm','cx','laa','lm','lad','d1','d2'],[1,.05,-.25],['nvomm','lm'],{ghost:['laa']}),
 s_('Two openings in the left sinus','No left main. The anterior descending has its own opening, in front.','nvsol',['nvsol','nvsoc','aao','av','pt','rca','ladm','ladd','om',...VEN],[1,.55,.35],['nvsol','aotl'],{ghost:['pt',...VEN]}),
 s_('The circumflex behind it','From above. One cannula cannot perfuse both.','nvsoc',['nvsol','nvsoc','av','aotl','aotr','aotn','rca','mv','ladm'],[.35,1,-.1],['nvsoc','av'],{hide:['chm'],ghost:['aotl','aotr','aotn']})]},
{n:'Anterior descending: length and doubles',d:'Where the artery ends, and when there are two',g:'var',s:[
 s_('Wrap-around','The artery turns under the apex and climbs the inferior groove.','nvlaw',[...VEN,'nvlaw','rca','plv','d1','d2'],[.45,-1,.6],['nvlaw','lv17'],{}),
 s_('Short','It ends before the apex.','nvlas',[...VEN,...ATR,'laa','nvlas','nvpdl','lm','cx','d1','d2','pt'],[.75,.1,1],['nvlas','lv17']),
 s_('Long inferior artery','The posterior descending rounds the apex to make up for it.','nvpdl',[...VEN,'nvpdl','nvlas','rca','d2'],[.7,-.55,.8],['lv17','lv15','lv13']),
 s_('Dual: the short branch','It keeps the usual line, gives the septals, and stops high.','nvd0',[...VEN,...ATR,'nvd0','nvd1','lm','cx'],[.8,.15,1],['nvd1']),
 s_('Type I','The long branch runs on the left ventricle and gives the diagonals.','nvd1',[...VEN,...ATR,'nvd0','nvd1','lm','cx'],[.8,.15,1],['nvd1']),
 s_('Type II','The long branch runs on the right ventricle.','nvd2',[...VEN,...ATR,'nvd0','nvd2','lm','cx'],[.55,.1,1],['nvd2']),
 s_('Type III','The long branch dives into the septum and surfaces near the apex.','nvd3',[...VEN,'nvd0','nvd3','lm','cx'],[.8,.1,1],['nvd3'],{ghost:VEN}),
 s_('Type IV','The long branch comes from the right coronary, across the outflow of the right ventricle.','nvd4',[...VEN,...ATR,'nvd0','nvd4','rca','lm','cx','aao','pt','raa'],[.2,.15,1],['nvd4','rcap'])]},
{n:'Small arteries that matter',d:'Conus artery and the courses of the sinus node artery',g:'var',s:[
 s_('A third coronary artery','The conus artery leaves the right sinus by its own opening.','nvco',[...VEN,'raa','rab','nvco','rca','aao','pt','lad'],[-.1,.75,1],['nvco','aotr'],{ghost:['raa','rvout','pt','aao']}),
 s_('Its opening','Two holes in the right sinus. A cannula in one misses the other.','nvcoo',['nvco','rca','av','aotr','aotl','aotn','lm'],[.35,1,.15],['aotr','nvcoo'],{ghost:['aotr','aotl','aotn']}),
 s_('Behind the SVC','The usual retrocaval course, 47% of pooled hearts. It lies deep in the interatrial groove.','sana',[...ATR,'laa','sana','san','rca','svc','aao'],[-.2,.9,-.7],['sana','san'],{ghost:['aao','svc']}),
 s_('In front of the SVC','Precaval, 39%.','nvsna',[...ATR,'nvsna','san','rca','svc','aao'],[-.55,.75,.8],['nvsna','san'],{ghost:['aao','svc']}),
 s_('On both sides','A ring round the junction, 14%.','nvsnr',[...ATR,'nvsnr','san','rca','svc','aao'],[-.3,1,.1],['nvsnr','san'],{ghost:['aao','svc']}),
 s_('S-shaped, from the circumflex','Between the left appendage and the left upper vein, then over the roof.','nvsns',[...ATR,'laa','nvsns','san','cx','lm','lspv','lipv','rspv','ripv'],[1,.6,-.75],['nvsns','laa'])]});
Object.assign(WEB,{
nvbavc:['Bicuspid valve nomenclature, international consensus, 2021 (STS copy)','https://www.sts.org/sites/default/files/Expert%20Consensus/Nomenclature%20and%20Classification%20of%20the%20Congenital%20Bicuspid%20Aortic%20Valve_July%202021.pdf'],
nvbavr:['The same consensus in Radiology: Cardiothoracic Imaging','https://pubs.rsna.org/doi/abs/10.1148/ryct.2021200496'],
nvbava:['The same consensus, ACC summary','https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2021/09/02/18/37/summary-international-consensus-statement'],
nvunie:['Unicuspid valve in adults, echo series','https://pubmed.ncbi.nlm.nih.gov/14658804/'],
nvquad:['Quadricuspid aortic valve, review','https://pmc.ncbi.nlm.nih.gov/articles/PMC5407143'],
nvosta:['Coronary openings before TAVI, 50 tricuspid and 30 bicuspid valves on CT','https://jtd.amegroups.org/article/view/74326/html'],
nvostd:['Coronary openings in 34 right–left bicuspid valves on CT','https://pmc.ncbi.nlm.nih.gov/articles/PMC9790995']});
{const BV=(n,t,sel,o={})=>({n,t,sel,plain:1,show:[o.wall||'nvr3','lm','rca',sel,...(o.add||[])],hide:['chm',...(o.hide||[])],ghost:[...(o.ghost||[])],dir:o.dir||'aortic',focus:o.focus||[sel]});
tours.push(
{n:'Bicuspid, unicuspid, quadricuspid',d:'The 2021 types as real leaflets, seen from the aorta',g:'var',s:[
 {n:'Three sinuses, two leaflets',t:'The wall of a fused valve. Two sinuses open behind the conjoined leaflet, one behind the free leaflet.',sel:'nvr3',show:['nvr3','nvbrl','lm','rca'],hide:[],dir:'aortic',focus:['nvr3']},
 BV('Right–left fusion','The commonest. A raphe replaces the right–left commissure, in front. The non-coronary leaflet is free.','nvbrl'),
 BV('Right–non fusion','The raphe sits over the membranous septum and the bundle.','nvbrn',{add:['memb','his']}),
 BV('Left–non fusion','The rarest. The raphe is at the back, above the mitral valve.','nvbln',{add:['mv'],hide:['chm']}),
 BV('Two sinuses, side by side','No raphe, no third sinus. One coronary from each side.','nvb2l',{wall:'nvr2'}),
 BV('Two sinuses, front and back','Both coronaries leave the front sinus.','nvb2a',{wall:'nvr2a'}),
 BV('Partial fusion','Three leaflets, two of them joined for a few millimetres.','nvbpf',{add:['nvbpr']}),
 BV('Unicuspid','One commissure, at the back. Two raphes. A slit for an orifice.','nvuni'),
 BV('Quadricuspid','Four edges that cannot meet in the middle.','nvqua')]},
{n:'Bicuspid valve: angle and bundle',d:'The number that plans a repair, and what lies beneath',g:'var',s:[
 {...BV('Commissural angle','Stand on the free leaflet. Measure between its two commissures at the centre. This valve is 150°, asymmetrical.','nvang',{add:['nvbrl'],focus:['nvbrl']})},
 BV('Close to 180°','Two leaflets of nearly equal size.','nvbsy'),
 BV('Close to 120°','A small free leaflet, a large slack conjoined one, and a short raphe.','nvbva'),
 BV('The mini-raphe','Under half of the commissure is joined, so the leaflets still open in three.','nvbpr',{add:['nvbpf'],focus:['nvbpf']}),
 {...BV('Bundle under the raphe','From the right side. In right–non fusion the bundle runs below the raphe instead of below a commissure.','his',{add:['nvbrn','memb','avn','lbb','lv2','lv3'],ghost:['lv2','lv3','nvr3'],dir:[-1,.25,.25],focus:['nvbrn','his']}),plain:0,hot:['memb']}]},
{n:'Aortic shapes with a bicuspid valve',d:'Ascending, root and extended, and the two-sinus root',g:'var',s:[
 ['Ascending','The bulge is on the outer curve, above a near-normal root. About 70%.','nvaoa'],['Root','The sinuses are wide and the tube is not. About 20%.','nvaor'],['Extended','Root, ascending aorta and the start of the arch.','nvaoe']].map(([n,t,sel])=>({n,t,sel,plain:1,show:[sel,'bca','lcca','lsa','lm','rca','lad','cx','pt','svc',...VEN,'rab','raa','laa'],ghost:['pt','svc','raa','rvout'],dir:[-.2,.25,1],focus:[sel]})).concat([
 {n:'Two-sinus root, side by side',t:'From above. Two bulges, with a coronary artery from each.',sel:'nvr2',show:['nvr2','nvb2l','lm','rca','mv'],hide:['chm'],dir:'aortic',focus:['nvr2']},
 {n:'Two-sinus root, front and back',t:'Turned through a quarter. Both coronaries leave the front.',sel:'nvr2a',show:['nvr2a','nvb2a','lm','rca','mv'],hide:['chm'],dir:'aortic',focus:['nvr2a']}])});}
Object.assign(WEB,{
nvkaw:['Kawashima and Sasaki 2005, as summarised in JACC 2018','https://www.jacc.org/doi/10.1016/j.jacc.2018.06.017'],
nvlbb:['Anatomy of the left bundle branch, JACC Case Reports 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC8302008'],
nvmse:['Membranous septum on CT before TAVI, 272 patients, EuroIntervention 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9725046'],
nvmsb:['Membranous septum in 58 bicuspid valves before TAVI','https://pmc.ncbi.nlm.nih.gov/articles/PMC9258482'],
nvms:['Membranous septum length and TAVI, J Cardiovasc CT 2024','https://www.journalofcardiovascularct.com/article/S1934-5925(24)00434-9/fulltext'],
nvmj:['Massing and James 1976, 32 hearts','https://qxmd.com/r/1253382'],
nvsq:['Conduction axis, review with histology, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10672045'],
nvhisz:['His bundle pacing review','https://www.eponline.gr/wp-content/uploads/2017/07/6.1-min.pdf'],
nvk3d:['Human conduction system in situ, 23 hearts, Sci Rep 2021','https://nature.com/articles/s41598-021-88109-7.pdf']});
{const LVS=[.42,.12,1],K=(n,t,sel,ms,cr,o={})=>({n,t,sel,show:[sel,ms,cr,'rcc','ncc',...(o.add||[])],hide:['nvhs','nvhg'].filter(k=>k!=sel),ghost:o.ghost||[cr],dir:o.dir||LVS,focus:o.focus||[ms],...(o.x||{})});
tours.push(
{n:'Where the bundle lies',d:'Kawashima types, left- and right-sided bundles, low node',g:'var',s:[
 {...K('The wedge','A piece of septum from under the right–non commissure, seen from the left ventricle. Leaflets above, muscle below, membranous septum between.','nvcrn','nvmsn','nvcrn',{ghost:[],dir:[1,.12,.45],focus:['nvcrn']}),plain:1},
 K('Type I','Seen from the front, left ventricle on the right of the picture. The bundle follows the lower border under a thin cover of muscle. 47%.','nvk1','nvmsn','nvcrn'),
 K('Type II','Lower, inside the muscle. 32%.','nvk2','nvmsn','nvcrn'),
 K('Type III','Naked on the membranous septum. 21%.','nvk3','nvmsn','nvcrn'),
 K('Left-sided','On the left face of the crest, close to the outflow tract.','nvhl','nvmsn','nvcrn'),
 K('Right-sided','From the right ventricle. The right branch runs straight on from the bundle. About one heart in six.','nvhr','nvmsn','nvcrn',{dir:[-1,.2,.45]}),
 {n:'A low node',t:'From the right atrium. The node sits nearer the coronary sinus and sends a tail toward it.',sel:'nvnol',show:['nvnol','koch','todaro','cs','stl','rab','ias','memb','annt','fossa','limbus'],hide:[],ghost:['rab','ias','koch','stl'],dir:'tricuspid',focus:['koch','nvnol']},
 {n:'Course of the right bundle',t:'It lies 1–2 mm under the right ventricular surface to the medial papillary muscle, then follows the moderator band.',sel:'rbb',show:['rbb','his','avn','memb','smt','spmr','modb','apmr','lv2','lv3','lv8','lv9','lv14'],hide:[],ghost:['smt','spmr','modb','lv2','lv3'],dir:[-.75,.15,1],focus:['rbb']}]},
{n:'Membranous septum: short and long',d:'How much room there is between valve and bundle',g:'var',s:[
 K('Average','About 4–5 mm, deeper behind than in front.','nvmsn','nvmsn','nvcrn',{add:['nvk1']}),
 K('Short','The crest nearly reaches the ring.','nvmss','nvmss','nvcrs',{add:['nvcrs']}),
 K('Bundle under a short one','A millimetre or two below the hinge.','nvhs','nvmss','nvcrs'),
 K('Long','A wide thin window.','nvmsl','nvmsl','nvcrl'),
 K('Bundle under a long one','Well clear of the valve.','nvhg','nvmsl','nvcrl'),
 {...K('Short crest, from the right','The same wedge from the right ventricle. The muscle hides the bundle.','nvcrs','nvmss','nvcrs',{dir:[-1,.25,.4],ghost:[]}),plain:1},
 {...K('Long crest, from the right','The thin window is where a perimembranous defect forms.','nvcrl','nvmsl','nvcrl',{dir:[-1,.25,.4],ghost:[]}),plain:1}]});}
Object.assign(WEB,{
nvdib:['Appendage shape in 932 AF patients (Di Biase), TCTMD report','https://www.tctmd.com/news/left-atrial-appendage-morphology-may-help-predict-stroke-risk-fib-patients'],
nvken:['Appendage shape, Kenyan cohort, J Morphol Sci','https://www.thieme-connect.com/products/ejournals/html/10.1055/s-0038-1660488'],
nvlaw2:['Appendage size and shape, 2024 series','https://journals.lww.com/amit/fulltext/2024/11010/a_study_on_variations_in_size_and_shape_of_left.8.aspx'],
nvase:['ASE/SCA TOE guideline, 2013','https://www.asecho.org/wp-content/uploads/2014/05/2013_Performing-Comprehensive-TEE.pdf'],
nvlaad:['Left atrial appendage, review, Curr Cardiol Rep 2026','https://link.springer.com/article/10.1007/s11886-026-02428-7'],
nvpvm:['Pulmonary vein ostia, meta-analysis of 73 studies','https://heart.cm.uj.edu.pl/documents/104468614/0/Variations+in+human+pulmonary+vein+ostia+morphology++A+systematic+review+with.pdf/eda6debc-ae80-4d8c-af3b-81ec58179736'],
nvpva:['The same meta-analysis, preprint','https://www.authorea.com/doi/full/10.22541/au.164482613.39113865/v1'],
nvpvc:['Pulmonary veins in 130 autopsied hearts, PeerJ 2016','https://peerj.com/articles/1579/']});
{const LAs=['lab','ias','rab','raa','svcj','ivcj',...VEN,'lspv','lipv','aao','pt','lm','lad','cx','d1','om','gcv','aiv'],ap=(n,t,sel,o={})=>({n,t,sel,show:[...LAs,sel],hide:[],dir:[1,.45,.55],focus:[sel],plain:1,...o});
tours.push(
{n:'Shapes of the left appendage',d:'Four shapes, the ostium, and what lies beneath',g:'var',s:[
 ap('Chicken wing','The main lobe folds back on itself. 48% of AF patients on CT or MRI. Seen from above and the left.','nvach',{dir:[.75,1,.15],hide:['lspv']}),
 ap('Cactus','A central lobe with branches. 30%.','nvaca'),
 ap('Windsock','One long lobe. 19%.','nvaws'),
 ap('Cauliflower','Short, with many small lobes. 3% in that series, but 30% in a Kenyan one.','nvacf'),
 {n:'The ostium',t:'With the appendage lifted off. The left superior vein is behind it and the circumflex artery passes just below.',sel:'nvaos2',plain:1,hot:[],show:[...LAs,'nvaos2','marsh'],hide:[],dir:[1,.6,.35],focus:['nvaos2','cx']}]},
{n:'Pulmonary vein patterns',d:'Four openings in about 70%. The rest differ',g:'var',s:[
 {n:'Four openings',t:'The usual pattern, in 70% of 13,811 people. Seen from behind.',sel:'lab',plain:1,show:['lab','ias','lspv','lipv','rspv','ripv','cs','rab','ivcj','svcj'],dir:[0,.1,-1],focus:['lab']},
 {n:'Left common trunk',t:'Both left veins share one opening in 17% of pooled series, 4% at autopsy. The stem can be stapled by mistake.',sel:'nvlco',show:['nvlco','lab','ias','rspv','ripv','cs','laa'],dir:[.6,.1,-1],focus:['nvlco','lab']},
 {n:'Right middle vein',t:'Its own small opening between the other two. 8% pooled, 19% at autopsy.',sel:'nvrmv',show:['nvrmv','lab','ias','rspv','ripv','rab','raa','svcj','ivcj','svc','ivc'],dir:[-1,.2,-.12],focus:['nvrmv','rspv','ripv']},
 {n:'Early branching',t:'The right inferior vein divides at the wall of the atrium, leaving no stem to staple.',sel:'nvebr',show:['nvebr','lab','ias','rspv','rab','raa','svcj','ivcj','svc','ivc'],dir:[-.55,.1,-1],focus:['nvebr','rspv']}]});}
Object.assign(WEB,{
nvpap:['Papillary muscles in 52 cadaver hearts, 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6306352'],
nvpmv:['Parachute mitral valve, pooled review of 330 patients','https://pmc.ncbi.nlm.nih.gov/articles/PMC7067029'],
nvpdir:['Papillary muscle inserted into the mitral leaflet, 157 operated patients, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10731039/'],
nvft:['False tendons, commentary with autopsy figures, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC7847795'],
nvft2:['False tendons and ventricular function','https://pmc.ncbi.nlm.nih.gov/articles/PMC5659742'],
nvcry:['Myocardial crypts on MRI, 1,020 patients, 2014','https://pmc.ncbi.nlm.nih.gov/articles/PMC4164788'],
nvmesa:['Trabeculated and compact myocardium, MESA','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3304787/'],
nvlvnc:['Excessive trabeculation, expert panel, 2023','https://pubmed.ncbi.nlm.nih.gov/36764891/'],
nvmb:['Moderator band in 38 hearts, 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6449581'],
nvct:['Prominent terminal crest, case and review','https://pmc.ncbi.nlm.nih.gov/articles/PMC8666457'],
nvrab:['Right atrial barriers to the coronary sinus, 110 hearts, PeerJ 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC4731008'],
nvchia:['Chiari network, 80 cadaver hearts','https://pmc.ncbi.nlm.nih.gov/articles/PMC4579302'],
nvcsa:['Coronary sinus in 560 autopsied hearts','https://pmc.ncbi.nlm.nih.gov/articles/PMC8576278/'],
nvthe:['Thebesian valve in 104 autopsied hearts','https://pmc.ncbi.nlm.nih.gov/articles/PMC10121213/'],
nvcti:['Cavotricuspid isthmus and terminal crest, 140 hearts, 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC5040420'],
nvsp:['Atrial septal pouch, 200 autopsied hearts','https://heart.cm.uj.edu.pl/documents/104468614/110577839/Atrial%20septal%20pouch%20%E2%80%94%20Morphological%20features%20and%20clinical%20considerations.pdf'],
nviac:['Interatrial channels, 31 hearts, with cited foramen figures','https://pmc.ncbi.nlm.nih.gov/articles/PMC7869977'],
nvlasp:['Left septal pouch on TOE, 306 patients','https://link.springer.com/article/10.1007/s12975-020-00864-3']});
{const LW=VEN.filter(k=>/^lv/.test(k)),FW=['lv5','lv6','lv11','lv12','lv16','lv1','lv7','lv13'],SW=LW.filter(k=>!FW.includes(k)),
 pm=(n,t,sel,add,o={})=>({n,t,sel,show:[...SW,'mv','av',sel,...add],hide:['chm',...(o.hide||[])],ghost:o.ghost||[],dir:[1,.35,.1],focus:[sel,'aml','pml'],...(o.x||{})});
const DN=['lv3','lv4','lv5','lv8','lv9','lv10','lv11','lv14','lv15','lv16','lv17'],fd=(n,t,sel)=>({n,t,sel,show:[...DN,'mv',sel,'nvpsn','nvpsc'],ghost:['lv8','lv14'],hide:['chm'],dir:[.15,1,.3],focus:[sel,'nvpsc']});
tours.push(
{n:'Papillary muscles and cords',d:'Single, split, absent, or sewn to the leaflet',g:'var',s:[
 pm('One head on each side','The textbook valve, seen from the left with the free wall removed. Only a quarter of hearts look like this.','nvpsn',['nvpsc']),
 pm('Cords from one tip','Everything on that side hangs from a single point.','nvpsc',['nvpsn'],{x:{focus:['nvpsc','aml','pml']}}),
 pm('Several heads','The posteromedial group is divided in about 70%, the anterolateral in a third.','nvpmh',['nvpmc']),
 pm('Shared load','Each head serves its own part of the free edge.','nvpmc',['nvpmh'],{x:{focus:['nvpmc','aml','pml']}}),
 pm('No anterolateral muscle','A parachute valve. All cords go to one muscle.','nvpar',['nvpac']),
 pm('Where it is narrow','The gaps between the cords are the true orifice.','nvpac',['nvpar'],{x:{focus:['nvpac','aml','pml']}}),
 pm('Muscle into the leaflet','No cords in the middle of the anterior leaflet. The muscle itself crowds the outflow.','nvpdi',['nvpdc']),
 pm('What still holds the edge','The other cords are normal.','nvpdc',['nvpdi'],{x:{focus:['nvpdc','aml','pml']}})]},
{n:'Bands, false tendons and clefts',d:'What crosses or indents the ventricles',g:'var',s:[
 fd('Septum to papillary muscle','Looking down into the ventricle with the front wall removed. A cord that never reaches a leaflet. These may carry conduction fibres.','nvfts'),
 fd('Between papillary muscles','Joins the two muscles below their tips.','nvftp'),
 fd('Septum to free wall','A thicker band near the apex.','nvftw'),
 {n:'Crypts',t:'Three clefts in the basal inferior wall, seen from inside the ventricle.',sel:'nvcrw',plain:1,show:['nvcrw','lv3','lv9','lv10','pml','aml'],hide:[],dir:[.25,1,.35],focus:['nvcrw']},
 {n:'How deep they go',t:'With the wall made clear. Each reaches past half its thickness.',sel:'nvcry',show:['nvcrw','nvcry','lv3','lv10','pml'],hide:[],ghost:['nvcrw'],dir:[.75,.25,-.9],focus:['nvcrw']},
 {n:'Excess trabeculation',t:'A loose layer over apex and side wall. The MRI ratio is passed by 43% of healthy people.',sel:'nvlnc',plain:1,show:['nvlnc',...LW,'mv','alpm','pmpm'],hide:['chm'],cut:'a4c',focus:LW},
 ...[['Moderator band: long and thin','42% of bands.','nvmb1'],['Broad and flat','39%. The apex is hidden behind it.','nvmb2'],['Branching','31%. One limb to the papillary muscle, one to the free wall.','nvmb3']].map(([n,t,sel])=>({n,t,sel,show:[sel,'lv2','lv3','lv8','lv9','lv14','lv17','smt','apmr','spmr','ppmr','rvap'],hide:[],ghost:['rvap'],dir:[-.35,.35,1],focus:[sel]}))]},
{n:'Remnants in the right atrium',d:'Crest, valves, network and pouch',g:'var',s:[
 ...[['Prominent terminal crest','Seen from inside. A smooth ridge, not a tumour.','nvctp',['eust','theb'],['crista'],['nvctp']],
 ['Large Eustachian valve','Stands up in front of the IVC and points at the fossa.','nveul',['theb'],['eust'],['nveul','fossa']],
 ['Chiari network','A lace of strands between the caval valve, the crest and the fossa.','nvchi',['eust','theb'],['pect'],['nvchi','fossa']],
 ['Covered coronary sinus','The fold leaves only a slit. A retrograde cannula slides past.','nvthc',['eust'],['theb'],['nvthc','ptl']],
 ['Fenestrated','A mesh. The cannula tip wedges in one hole.','nvthf',['eust'],['theb'],['nvthf','ptl']]].map(([n,t,sel,add,hide,focus])=>({n,t,sel,show:[sel,'ias','ivcj','svcj','cs','fossa','limbus','annt','stl','ptl','rab',...(sel=='nvctp'||sel=='nveul'?['pect']:[]),...(sel=='nvctp'?['raa']:[]),...add],hide,ghost:['rab','raa'],dir:'tricuspid',focus})),
 {n:'Sub-Thebesian pouch',t:'A sac in the floor between IVC, coronary sinus and tricuspid hinge. Half of hearts have one.',sel:'nvsth',show:['nvsth','ias','ivcj','ivc','cs','koch','theb','eust','annt','stl','rcad','fossa','limbus'],hide:[],dir:[-.6,-.15,1],focus:['nvsth','koch']}]},
{n:'Patent foramen and septal pouches',d:'A door against its frame, sealed or not',g:'var',s:[
 {n:'The flap',t:'From the left atrium. The flap overlaps the rim above and in front.',sel:'nvpff',show:['nvpff','limbus','ias','svcj','ivcj'],hide:[],ghost:['ias'],dir:[.45,.15,-1],focus:['nvpff','limbus']},
 {n:'Tunnel',t:'From the side. An unsealed gap between rim and flap, up to 17 mm long. A quarter of hearts.',sel:'nvpfo',show:['nvpff','nvpfo','limbus','ias','av'],hide:[],ghost:['ias','nvpff'],dir:[-1,.1,-.35],focus:['nvpff','nvpfo']},
 {n:'Mouth in the right atrium',t:'Under the front rim of the fossa.',sel:'nvpfo',show:['nvpff','nvpfo','limbus','ias','koch','cs','svcj','ivcj','annt','stl'],hide:[],dir:'tricuspid',focus:['limbus']},
 {n:'Left septal pouch',t:'Sealed on the right side. A pocket open to the left atrium. 42% at autopsy.',sel:'nvlsp',show:['nvpff','nvlsp','limbus','ias','av'],hide:[],ghost:['ias','nvpff'],dir:[-1,.1,-.35],focus:['nvpff','nvlsp']},
 {n:'Right septal pouch',t:'Sealed on the left. Open to the right atrium. 5.5%.',sel:'nvrsp',show:['nvpff','nvrsp','limbus','ias','av'],hide:[],ghost:['ias','nvpff'],dir:[-1,.1,-.35],focus:['nvpff','nvrsp']}]});}
Object.assign(WEB,{
nvcvct:['Coronary veins on 256-slice CT, 196 patients','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7673525/'],
nvbro:['Great cardiac vein and the triangle of Brocq and Mouchet, 40 hearts','https://pmc.ncbi.nlm.nih.gov/articles/PMC10319476'],
nvretro:['Retroaortic left innominate vein, echo series','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2840759/'],
nvitad:['Internal thoracic artery in 50 cadavers','https://pmc.ncbi.nlm.nih.gov/articles/PMC4583587'],
nvlca:['Lateral costal artery, 973 thoracoscopic operations, Sci Rep 2022','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9217911/'],
nvarc:['Aortic arch variants, 23,882 arches, J Vasc Surg 2018','https://www.jvascsurg.org/article/S0741-5214(17)31788-3/fulltext'],
nvjtc:['Arch variants in thoracic aortic disease, JTCVS 2015','https://www.sciencedirect.com/science/article/pii/S002252231500152X'],
nvarsa:['Aberrant right subclavian artery, Medicine 2024','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11309723/'],
nvbov:['Bovine arch in 615 patients on CT or MR','https://pmc.ncbi.nlm.nih.gov/articles/PMC7670536'],
nvlash:['Lipomatous septum, report with CT and TOE frequencies','https://pmc.ncbi.nlm.nih.gov/articles/PMC10328124'],
nvlasc:['Lipomatous hypertrophy of the interatrial septum','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5935415/'],
nvepi:['Epicardial fat and the right ventricle, 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11384033'],
nvaxis:['Anatomical axis of the left ventricle, 94 healthy adults, MRI','https://lup.lub.lu.se/search/files/2798178/624973.pdf'],
nvsigf:['Discrete upper septal thickening, Framingham','https://pmc.ncbi.nlm.nih.gov/articles/PMC2657181'],
nvsigr:['Sigmoid septum in older people, review','https://pmc.ncbi.nlm.nih.gov/articles/PMC6127866'],
nvdext:['Coronary surgery in situs inversus, report and review','https://pmc.ncbi.nlm.nih.gov/articles/PMC7752276'],
nvbrm:['Myocardial bridges, meta-analysis (Hostiuc 2018)','https://onlinelibrary.wiley.com/doi/10.1111/1556-4029.13665']});
{const BD=['ribs','ccar','ster','dia','spine'],RVw=['rvin','rvap','rvout'];
tours.push(
{n:'Coronary vein patterns',d:'Missing lateral veins, crossings and valves',g:'var',s:[
 s_('One large middle vein','It drains the inferolateral wall as well. No lateral vein joins the sinus.','nvmcd',[...VEN,...ATR,'nvmcd','cs','gcv'],[.35,-1,-.2],['nvmcd','cs']),
 s_('The usual lateral veins','For comparison. The posterior vein is seen in 97% on CT and the marginal in 83%.','lmv',[...VEN,...ATR,'mcv','pvlv','lmv','cs','gcv'],[.75,-.7,-.5],['lmv','pvlv'],{hot:['pvlv']}),
 s_('Great vein on top','It crosses in front of the anterior descending and the circumflex.','nvgxs',[...VEN,'lab','nvgxs','lm','lad','cx','d1','gcv','pt','aao'],[1,.5,.65],['nvgxs','ladp'],{ghost:['pt']}),
 s_('Great vein beneath','The same crossing, but under both arteries.','nvgxd',[...VEN,'lab','nvgxd','lm','lad','cx','d1','gcv','pt','aao'],[1,.5,.65],['nvgxd','ladp'],{ghost:['pt',...VEN]}),
 s_('Valve of Vieussens','Two thin cusps where the great vein becomes the sinus. It stops wires.','nvvie',['cs','gcv','nvvie','marsh','cx','lab'],[.6,-.4,-1],['nvvie'],{ghost:['cs','gcv','lab']})]},
{n:'Brachiocephalic and thymic veins',d:'A vein behind the aorta, a single thymic trunk',g:'var',s:[
 {n:'Behind the aorta',t:'From the front. Nothing crosses the arch branches where the left brachiocephalic vein should be.',sel:'nvrlb',show:['nvrlb','aao','arch','bca','lcca','lsa','rcca','rsa','svc','rbcv','pt','rpa','lpa','tr'],hide:[],ghost:['aao','pt'],dir:[.25,.2,1],focus:['arch','nvrlb']},
 {n:'Its bed',t:'From above and behind. It passes under the arch and over the right pulmonary artery.',sel:'nvrlb',show:['nvrlb','aao','arch','svc','rbcv','pt','rpa','lpa','tr','rmb','lmb'],hide:[],ghost:['tr'],dir:[-.35,.55,-1],focus:['nvrlb']},
 {n:'Single thymic vein',t:'The vein of Keynes, short and wide, into the lower border of the brachiocephalic vein.',sel:'nvkey',show:['nvkey','thy','lbcv','rbcv','svc','aao','arch','bca','lcca','lsa'],hide:['thyv'],ghost:['thy'],dir:[.1,-.1,1],focus:['nvkey','lbcv']}]},
{n:'Internal thoracic artery patterns',d:'What can steal from a graft',g:'var',s:[
 {n:'Shared stem',t:'The left artery leaves the subclavian with a branch to the scapula. A quarter of left sides.',sel:'nvitc',show:['nvitc','lsa','arch','lcca','vert','sca','lbcv','clav','aao'],hide:[],ghost:['clav','sca','lbcv'],dir:[.35,.2,1],focus:['lsa','lcca']},
 {n:'Lateral costal branch',t:'From the left, through the ribs. A second artery on the inner face of the ribs, lateral to the first. One in five.',sel:'nvitl',show:['nvitl','ima','itv','ribs','ccar','ster','lsa'],hide:[],ghost:['ribs','ccar','ster'],dir:[.75,.15,1],focus:['nvitl']},
 {n:'Three branches at the end',t:'Superior epigastric, musculophrenic and a branch to the diaphragm.',sel:'nvitt',show:['nvitt','ribs','ccar','ster','tth'],hide:[],ghost:['ribs','ccar','ster','tth'],dir:[.25,.05,1],focus:['nvitt']}]},
{n:'Arch branches: more patterns',d:'Shared mouth, carotid trunk, extra vertebral',g:'var',s:[
 {n:'Shared origin',t:'One wide mouth for innominate and left carotid. 14% overall, 27% in African series.',sel:'nvbo1',show:['nvbo1','aao','arch','dta','rcca','rsa','lsa','tr','pt'],hide:[],dir:[.1,.3,1],focus:['nvbo1','arch']},
 {n:'Common carotid trunk',t:'Both carotids on one stem. The right subclavian leaves last, behind the oesophagus. 0.3%.',sel:'nvbic',show:['nvbic','vars','aao','arch','dta','lsa','tr','eso','pt'],hide:[],dir:[.05,.3,1],focus:['nvbic','arch']},
 {n:'Shared origin and left vertebral',t:'Two variants in one arch. 0.4%.',sel:'nvblv',hot:['vbov','vlva'],show:['vbov','vlva','aao','arch','dta','bca','rcca','rsa','lsa','tr'],hide:[],dir:[.7,.3,.8],focus:['arch','vbov']}]},
{n:'Fat, age and position',d:'The same heart in different bodies',g:'var',s:[
 {n:'Lipomatous septum',t:'From the right atrium. Fat bulges above and below the fossa and spares its floor.',sel:'nvlip',plain:1,show:['nvlip','ias','fossa','limbus','svcj','ivcj','cs','annt','stl'],hide:[],ghost:['ias'],dir:'tricuspid',focus:['nvlip']},
 {n:'A dumb-bell in section',t:'Cut through both cavae. The floor of the fossa is the thin waist.',sel:'nvlip',plain:1,show:['nvlip','ias','fossa','limbus','rab','lab','svcj','ivcj','svc','ivc','rpa'],hide:[],cut:'bic',focus:['nvlip','ias']},
 {n:'Heavy epicardial fat',t:'The right ventricle and both grooves are buried. Find arteries by position.',sel:'nvfat',plain:1,show:[...VEN,...ATR,'raa','laa','aao','pt','svc','nvfat','lad','rca','d1','om'],hide:[],dir:[.25,.1,1],focus:['nvfat']},
 {n:'Vertical heart',t:'With a low body mass index the apex hangs near the midline.',sel:'nvver',plain:1,show:['nvver',...BD,'arch','svc'],hide:[],ghost:BD,dir:[0,0,1],focus:['nvver','ster']},
 {n:'Horizontal heart',t:'On a high diaphragm the apex lies far to the left.',sel:'nvhor',plain:1,show:['nvhor',...BD,'arch','svc'],hide:[],ghost:BD,dir:[0,0,1],focus:['nvhor','ster']},
 {n:'Sigmoid septum',t:'The basal septum bulges under the right leaflet and narrows the outflow. Seen mostly after 70.',sel:'nvsig',plain:1,show:['nvsig','lv1','lv4','lv5','lv6','lv7','lv9','lv10','lv11','lv12','lv13','lv14','lv15','lv16','lv17','mv','av','aao','lab','rvin','rvap','rvout'],hide:['chm'],cut:'lax',focus:['nvsig','av','aml']}]},
{n:'Mirror-image heart',d:'Dextrocardia with situs inversus',g:'var',s:[
 {n:'Apex to the right',t:'Heart, vessels and organs are all reversed. The heart itself is usually normal.',sel:'nvdex',plain:1,show:['nvdex',...BD],hide:[],ghost:BD,dir:[0,.05,1],focus:['nvdex','ster']},
 {n:'Right arch',t:'Mirror-image branches. The anterior descending faces the right chest.',sel:'nvdxa',plain:1,show:['nvdex','tr'],hide:[],dir:[-.25,.15,1],focus:['nvdxa']},
 {n:'Cavae on the left',t:'The right atrium is cannulated on the patient’s left.',sel:'nvdxv',plain:1,show:['nvdex'],hide:[],dir:[.8,.15,1],focus:['nvdex']},
 {n:'Pulmonary trunk to the right',t:'It crosses in front of the aorta from the other side.',sel:'nvdxp',plain:1,show:['nvdex'],hide:[],dir:[-.7,.35,1],focus:['nvdxp','nvdxa']}]});}
}
// ---- module nx
{Object.assign(WEB,{"nxhel": ["Fibre angles through the wall, sheep, and earlier measurements", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2822837/"], "nxshe": ["Sheetlets and fibre direction, review, 2022", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273275/"], "nxmod": ["Fibre spirals and twist, nested layers or one band, 2017", "https://escholarship.org/uc/item/0wr881h8"], "nxarm": ["Ganglia of the human heart, 1997", "https://doi.org/10.1002/(sici)1097-0185(199702)247:2%3C289::aid-ar15%3E3.0.co;2-l"], "nxgps": ["Names and sites of the ganglia, review, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8302792/"], "nxhan": ["Imaging the nerves of the heart, review, 2017", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5680093/"], "nxavn": ["Vagal nerves of the atrioventricular node, case and comment", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9968891/"], "nxzan": ["Nerve supply of the heart and its asymmetry, review, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8481575/"], "nxkaw": ["Origin, course and distribution of the human cardiac nerves, 2005", "https://link.springer.com/article/10.1007/s00429-005-0462-1"], "nxrad": ["Cardiac plexus, Radiopaedia", "https://radiopaedia.org/articles/cardiac-plexus"], "nxtxg": ["Nerves in human hearts before and after transplantation, 1990", "https://scilit.com/publications/e0af64d68966ba4f51b36be4e0934b1c"]});
tours.push(
{n:"Muscle fibres of the left ventricle",d:"Peel the wall and watch it twist",g:'tour',h:"General",s:[{n:"The wall",t:"Start with the whole left ventricle. Its surface shows no layers.",sel:"lv",show:["lv2", "lv3", "lv4", "lv5", "lv6", "lv7", "lv8", "lv9", "lv10", "lv11", "lv12", "lv13", "lv14", "lv15", "lv16", "lv17"],dir:[0.31, 0.77, 0.56],focus:["lv2", "lv3", "lv4", "lv5", "lv6", "lv7", "lv8", "lv9", "lv10", "lv11", "lv12", "lv13", "lv14", "lv15", "lv16", "lv17"],plain:1},{n:"Outer spiral",t:"The apex points down. The first fibres run steeply down to it, falling to the right as you look at them, and end in a whorl.",sel:"nxf1",show:["nxf1"],dir:[0.31, 0.77, 0.56],focus:["nxf1"],plain:1},{n:"Middle ring",t:"Halfway through, they run round the ventricle like hoops.",sel:"nxf2",show:["nxf2"],dir:[0.31, 0.77, 0.56],focus:["nxf1"],plain:1},{n:"Inner spiral",t:"Near the cavity they run steeply again, but the other way: they fall to the left.",sel:"nxf3",show:["nxf3"],dir:[0.31, 0.77, 0.56],focus:["nxf1"],plain:1},{n:"A steady turn",t:"One block of the front wall, outer face toward you. There are no sheets to peel, only a gradual turn of about 120°.",sel:"nxfw",show:["nxfw"],dir:[0.31, 0.77, 0.56],focus:["nxfw"],plain:1},{n:"Crossed spirals",t:"Inner and outer fibres cross. When both shorten, the wall must thicken inward.",sel:"nxf3",show:["nxf1", "nxf3"],ghost:["nxf1"],dir:[0.31, 0.77, 0.56],focus:["nxf1"],plain:1},{n:"The twist",t:"Seen from the apex at the end of systole. The outer spiral has the longer lever, so the apex turns its way: anticlockwise from here. Press Play to see it.",sel:"nxf1",show:["nxf1"],dir:[0.43, -0.45, 0.78],focus:["nxf1"],plain:1,beat:0.32},{n:"After an infarct",t:"Blue marks a scar at the front and apex. It breaks the spiral, and a round ventricle lays the fibres flatter. A change of 5 to 10° already weakens the twist. Restoring the cone shape aims to steepen them again.",sel:"lv17",show:["nxf1", "lv13", "lv7", "lv14", "lv17"],dir:[0.6, 0.2, 0.9],focus:["nxf1"],hot:["lv13", "lv7", "lv14"]}]},
{n:"Nerves and ganglia of the heart",d:"From the plexus to the fat pads",g:'tour',h:"Rhythm",s:[{n:"Two plexuses",t:"Nerves from both sides meet in two places: the superficial plexus under the arch, and the deep plexus in front of the carina.",sel:"nxpd",show:["nxps", "nxpd", "nxnr", "nxnl", "tr", "rmb", "lmb", "arch", "aao", "svc", "rpa", "lpa", "pt", "la_", "vag"],ghost:["aao", "svc", "arch", "pt"],dir:[-0.1, 0.3, 1],focus:["nxpd", "nxps", "arch"],hot:["nxps"]},{n:"Right-sided nerves",t:"Between the cava and the aorta, to the sinus node and the right atrium.",sel:"nxnr",show:["nxnr", "nxpd", "nxg1", "san", "tr", "arch", "aao", "svc", "rab", "raa", "lab", "rpa"],ghost:["aao", "svc", "rpa"],dir:[-0.8, 0.35, 0.7],focus:["nxnr", "nxg1"]},{n:"Left-sided nerves",t:"In front of and behind the arch, to the pulmonary trunk, the left coronary artery and the ligament of Marshall.",sel:"nxnl",show:["nxnl", "nxps", "tr", "lmb", "arch", "aao", "pt", "lpa", "rpa", "lab", "laa", "lm", "lad", "cx", "marsh"],ghost:["arch", "pt", "lpa", "aao"],dir:[0.75, 0.35, 0.8],focus:["nxnl", "nxps"],hot:["nxps"]},{n:"Ganglia on the atria",t:"Five groups in the fat, mostly at the back, near the veins and the groove.",sel:"nxg2",show:["nxg1", "nxg2", "nxg3", "nxg4", "nxg5", "lab", "rab", "laa", "raa", "rspv", "ripv", "lspv", "lipv", "svc", "ivc", "cs"],dir:[-0.15, 0.35, -1],focus:["lab", "rab", "laa", "nxg5", "rspv"],hot:["nxg1", "nxg3", "nxg4", "nxg5"]},{n:"Toward the sinus node",t:"The vagus slows the sinus node through cells here and beside the right pulmonary veins. Yellow marks the node.",sel:"nxg1",show:["nxg1", "san", "rab", "raa", "lab", "svc", "ivc", "rspv", "ripv"],dir:[-0.8, 0.75, 0.1],focus:["nxg1", "san", "rspv"]},{n:"Toward the atrioventricular node",t:"The group between the inferior cava and the left atrium. Most of the proof is from dogs.",sel:"nxg4",show:["nxg4", "lab", "rab", "cs", "ivc", "rspv", "ripv", "lspv", "lipv"],dir:[-0.25, -0.25, -1],focus:["nxg4", "cs", "ripv"]},{n:"In the groove between the atria",t:"Opening this groove for the mitral valve goes straight through ganglia.",sel:"nxg3",show:["nxg3", "nxg4", "lab", "rab", "rspv", "ripv", "svc", "ivc"],dir:[-1, 0.1, -0.45],focus:["nxg3", "rspv", "ripv"]},{n:"Ganglia and ablation lines",t:"Lines round the pulmonary veins cross most of these groups. That may add to the effect, but the ganglia are not a proven target of their own.",sel:"nxg5",show:["nxg2", "nxg3", "nxg4", "nxg5", "lab", "laa", "rspv", "ripv", "lspv", "lipv", "marsh"],dir:[0.45, 0.3, -1],focus:["lab", "nxg5", "rspv", "lspv"],hot:["nxg2", "nxg3", "nxg4"]},{n:"Ganglia at the base of the ventricles",t:"Round the aortic root and at the start of the main coronary branches.",sel:"nxv1",show:["nxv1", "nxv2", "nxv3", "nxv4", "nxv5", "heart", "aao", "pt"],ghost:["pt", "raa", "laa"],dir:[0.1, 0.35, 1],focus:["nxv1", "nxv4", "nxv5"],hot:["nxv2", "nxv3", "nxv4", "nxv5"],hide:["efat"]},{n:"After transplantation",t:"The outside nerves are cut. The resting rate is faster, atropine does nothing, and angina may be absent. Nerve cells on the heart survive, and some outside nerves grow back late.",sel:"nxgp",show:["nxgp", "heart", "aao", "pt", "svc"],dir:[-0.8, 0.45, 0.55],focus:["heart"],hide:["efat"]}]});
}
// ---- module th
{Object.assign(WEB,{thrul:['Right upper lobe branching, 3D CT, 263 patients, 2015','https://pmc.ncbi.nlm.nih.gov/articles/PMC4454828/'],thrll:['Right middle and lower lobe branching, 3D CT, 270 patients, 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5437148/'],
thling:['Lingular bronchi and vessels, 3D CT, 540 patients, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10157644/'],thling2:['Lingular artery, 3D CT, 166 patients, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8411136'],thlul:['Left upper division branching, 3D CT, 540 patients, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10244553'],
thlll:['Subsegmental arteries, 100 CTs, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10040796/'],ths78:['Right S7+8 segmentectomy, J Vis Surg','https://jovs.amegroups.org/article/view/20212/html'],ths8:['S8 segmentectomy, J Vis Surg','https://jovs.amegroups.org/article/view/21331/html'],
ths9:['S9 and S10 through the pulmonary ligament, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10111718/'],thls3:['Left S3 segmentectomy, J Vis Surg','https://jovs.amegroups.org/article/view/20299/html'],
thpvm:['Pulmonary vein ostia, meta-analysis, 73 studies','https://heart.cm.uj.edu.pl/documents/104468614/0/Variations+in+human+pulmonary+vein+ostia+morphology++A+systematic+review+with.pdf/eda6debc-ae80-4d8c-af3b-81ec58179736'],thpvc:['Pulmonary veins, cadaver series, 2016','https://peerj.com/articles/1579/']});
const Tno=new Set(['rs7a','rs7v','rs8v']),Tbr=L=>L.flatMap(k=>[k+'a',k+'b',k+'v']).filter(k=>!Tno.has(k));
const TR1=['rs1','rs2','rs3'],TR2=['rs6','rs7','rs8','rs9','rs10'],TL1=['ls1','ls2','ls3','ls4','ls5'],TL2=['ls6','ls78','ls9','ls10'];
const ThR=['rspv','ripv','ta','rpa','rpai','rmb','rulb','bi','rllb','tr','svc','azy'],ThL=['lspv','lipv','lpa','lpai','pt','arch','dta','la_','lmb','lulb','lllb','tr'];
// segmentectomy: lobe segments, target segments, steps [name,text,sel,cut,dir,extra], plane id, closing step
function sg(n,d,seg,T,steps,pl,end){const R=seg[0][0]=='r',base=[...(R?ThR:ThL),...Tbr(seg)],gone=[],F=Tbr(T),S=steps.map(([name,t,sel,cut,dir,o])=>{const h=[...gone];gone.push(...cut);return{n:name,t,sel,hot:cut,show:[...base,...T,...((o&&o.add)||[])],hide:h,ghost:T,dir:dir||(R?RA_:LA_),focus:(o&&o.focus)||[...F,...((o&&o.add)||[])]}});
 const rest=seg.filter(k=>!T.includes(k));S.push({n:end[0],t:end[1],sel:pl,show:[...base,...rest,pl],hide:[...gone,...Tbr(seg)],ghost:end[3]||[],dir:end[2]||(R?RA_:LA_),focus:[pl,...rest]});return{n,d,g:'op',s:S}}
tours.push(
 sg('Right S1 segmentectomy','Apical segment, from the front',TR1,['rs1'],[
  ['Apical vein','The highest branch of the superior vein. It crosses in front of the truncus anterior. Show the central vein and the middle lobe vein before dividing it.','rs1v',['rs1v'],[-.75,.35,1]],
  ['Apical artery','Follow the truncus into the lung until it splits. The upper branches go to S1 and the lower one to S3. A recurrent branch may leave here for S2.','rs1a',['rs1a'],[-.75,.4,1]],
  ['Apical bronchus','The most vertical of the three. Its artery runs just to the medial side, so it is safer to clear behind the bronchus once that is divided.','rs1b',['rs1b'],[-.8,.55,.6]]],
  'thp1',['Intersegmental plane','A V with its point behind the bronchial stump. First between S1 and S3, then between S1 and S2.',[-.75,1.2,.35]]),
 sg('Right S2 segmentectomy','Posterior segment, through the fissure and from behind',TR1,['rs2'],[
  ['Ascending artery','Open the back of the oblique fissure on to the interlobar artery. The ascending branch climbs in front of the upper lobe bronchus. Look at A6 first, since the two can share a stem.','rs2a',[],[-1,.1,-.35],{add:['rs6a']}],
  ['Posterior bronchus','From behind, B2 runs straight back toward you, B1 goes up, and B3 lies lower and a few millimetres deeper.','rs2b',['rs2b'],[-.75,.25,-1]],
  ['Recurrent artery','A branch of the apical artery passes just behind B2 to reach the segment. It is easily torn when the bronchus is encircled.','rs2a',['rs2a'],[-.7,.6,-1]],
  ['Posterior vein','Lies in front of the divided bronchus, a tributary of the central vein. Take only the branches from S2.','rs2v',['rs2v'],[-1,.25,-.5]]],
  'thp2',['Intersegmental plane','From the stump toward the apex, along the spine. S1 and S3 are aerated on the near side of the line.',[-.9,.45,-1]]),
 sg('Right S3 segmentectomy','Anterior segment, front to back',TR1,['rs3'],[
  ['Anterior vein','Open the horizontal fissure first, from its junction with the oblique fissure toward the angle between upper and middle lobe veins. V3 is the lowest upper lobe branch, just above the middle lobe vein.','rs3v',['rs3v'],[-.7,0,1],{add:['rs4v','rs5v']}],
  ['Anterior artery','Behind the vein, from the lower part of the truncus.','rs3a',['rs3a'],[-.7,.1,1]],
  ['Anterior bronchus','Directly behind the artery, under segmental nodes. A small artery to S1 can lie behind it.','rs3b',['rs3b'],[-.7,.1,1]]],
  'thp3',['Two planes','Against S1 above and S2 behind. The VATS atlas calls this straightforward. Master Techniques notes it is often avoided because of its exposure and planes.',[-.7,.1,1]]),
 sg('Right S1+2 segmentectomy','Apical and posterior together, mostly from behind',TR1,['rs1','rs2'],[
  ['Truncus shown, not cut','Clear node 10R between the main bronchus and the azygos arch. Expose the truncus out to the origins of A1 and A3 before dividing anything.','ta',[],[-.7,.5,1],{add:['n10']}],
  ['Ascending artery','Staple the back of the fissure, then divide A2.','rs2a',['rs2a'],[-1,.15,-.4]],
  ['Bronchi B1 and B2','Pull the lobe forward and up. One stapler if they share a trunk, two if not. B3 is the lowest and deepest.','rs2b',['rs1b','rs2b'],[-.8,.4,-1]],
  ['Apical artery','Free now that the bronchi are gone. Leave A3.','rs1a',['rs1a'],[-.85,.6,.4]],
  ['Veins, last','V1 at the hilum. V2 on the plane, once it is clear what it drains.','rs1v',['rs1v','rs2v'],[-.85,.4,.8]]],
  'thp12',['Plane against S3','One sheet. Only the anterior segment is left, on its own artery, vein and bronchus.',[-.8,.5,-.75]]),
 sg('Right S7+8 segmentectomy','Anterior and medial basal, through the fissure',TR2,['rs7','rs8'],[
  ['Basal arteries in the fissure','Name every branch before cutting. A8 is the front one. A8 and A9 can share a stem, and a middle lobe artery can come from A8.','rs8a',['rs8a'],[-1,.1,.35],{add:['rs4a','rs5a']}],
  ['Bronchus','Draw the A9+10 stem back to see B8. The vein runs behind it. B7 leaves the inner side and usually passes in front of the inferior vein.','rs8b',['rs8b','rs7b'],[-1,.05,.55]],
  ['Vein','No need to touch the inferior vein itself. Lift the stump and divide the front branch of V8 inside the lung. The back branch also drains S9.','rs9v',[],[-1,-.05,.55],{focus:['rs9v','ripv']}]],
  'thp78',['Intersegmental plane','S8 is a cone, so stretch the lung flat in the stapler. S9 and S10 lie behind, S6 above.',[-1,.05,.6]]),
 sg('Right S9 segmentectomy','Lateral basal, through the ligament',TR2,['rs9'],[
  ['Lateral basal vein','Divide the ligament up to the inferior vein and follow it outward. V9 is taken and V8 is kept as a guide.','rs9v',['rs9v'],[-1,-.15,-.75],{add:['iplg'],focus:['rs9v','ripv']}],
  ['Lateral basal bronchus','Open the septum between the segments until the bronchi show. B9 and B10 usually share a stem, so find where they part.','rs9b',['rs9b'],[-1,-.05,-.7]],
  ['Lateral basal artery','Beside the bronchus and reached after it.','rs9a',['rs9a'],[-1,-.05,-.7]]],
  'thp9',['Three faces','V8 marks the front, the lower branches of V6 mark the top, and S10 is behind.',[-1,-.5,.1]]),
 sg('Right basal segmentectomy','S7 to S10, keeping S6',TR2,['rs7','rs8','rs9','rs10'],[
  ['Find A6 and keep it','Open the fissure. The superior segment artery leaves backward, opposite the middle lobe artery. The basal trunk starts below it.','rs6a',[],[-1,.1,.2],{add:['rs4a','rs5a']}],
  ['Basal artery','Encircle the trunk below A6. Taking the small medial basal branch first stops it tearing.','rs8a',['rs8a','rs9a','rs10a'],[-1,.05,.3]],
  ['Basal bronchus','Behind the artery. Staple beyond the opening of B6 and keep the vein clear of the jaws.','rs8b',['rs7b','rs8b','rs9b','rs10b'],[-1,.05,.3]],
  ['Basal veins','All the branches below V6.','rs10v',['rs9v','rs10v'],[-.8,-.1,-1]]],
  'thpb',['Under S6','The plane is developed from below. S6 stays on its own artery, bronchus and vein.',[-1,-.35,-.2]]),
 sg('Left S1+2 segmentectomy','Apicoposterior segment',TL1,['ls1','ls2'],[
  ['Apicoposterior vein','The top branch of the superior vein, in front of the artery. The phrenic nerve is just medial.','ls1v',['ls1v'],[.9,.3,1],{add:['phr']}],
  ['Arteries over the top','Pull the lung down and out and work from above the aortopulmonary window. The recurrent nerve is under the arch, so stay on the artery.','ls1a',['ls1a'],[.75,.9,.25],{add:['rln']}],
  ['Posterior arteries','Around the back of the artery, at or just above the fissure. They number one to several.','ls2a',['ls2a'],[1,.25,-.7]],
  ['Bronchus','B1+2 is the back branch of the upper division. B3 runs forward and stays.','ls1b',['ls1b','ls2b'],[1,.35,-.45]]],
  'thl12',['Plane against S3','V1+2 lies in it. The posterior branches that enter S1+2 are divided on the plane.',[.85,.75,-.35]]),
 sg('Left S3 segmentectomy','Anterior segment between two veins',TL1,['ls3'],[
  ['Veins first','A3 and B3 lie between two veins. V1+2 is above and V3b, against the lingula, is below. Both are kept. V3c drains the segment and is divided.','ls3v',['ls3v'],[.75,.15,1],{add:['ls1v','ls4v']}],
  ['Anterior artery','Usually from the front of the main artery behind the vein. A lingular artery may share its stem, so trace it out before clipping.','ls3a',['ls3a'],[.8,.2,1]],
  ['Anterior bronchus','Reached from the front, between the apicoposterior and lingular branches.','ls3b',['ls3b'],[.8,.15,1]]],
  'thl3',['Two planes','Upper face against S1+2, lower face against the lingula.',[.8,.1,1]]),
 sg('Lingulectomy','S4 and S5, front to back',TL1,['ls4','ls5'],[
  ['Lingular vein','The lowest tributary of the superior vein. Check that none of it goes to the inferior vein.','ls4v',['ls4v','ls5v'],[.9,0,1],{add:['ls3v']}],
  ['Lingular arteries','Open the front of the fissure on the artery. Nodes lie between the two lobar bronchi. The lingular branches leave the front of the artery. The superior segment artery leaves the back.','ls4a',['ls4a','ls5a'],[1,.05,.3],{add:['ls6a']}],
  ['Lingular bronchus','Deep to the divided arteries, the outermost branch of the upper lobe bronchus. A node marks the angle with the upper division.','ls4b',['ls4b','ls5b'],[1,0,.6]]],
  'thl45',['Plane against the upper division','From the notch on the front edge back to the hilum. Look for one more lingular artery before the last firing.',[.8,-.8,.6]]),
 sg('Left S6 segmentectomy','Superior segment of the left lower lobe',TL2,['ls6'],[
  ['Superior segment artery','In the fissure, at the back of the artery and level with or above the lingular branch. Two or three branches in over a quarter.','ls6a',['ls6a'],[1,.15,-.35],{add:['ls4a']}],
  ['Superior segment vein','The top branch of the inferior vein, seen from behind. Keep the stapler off the main vein.','ls6v',['ls6v'],[.85,0,-1]],
  ['Superior segment bronchus','Points straight back. Lifting the artery stump brings it up. From behind the order is vein, bronchus, artery.','ls6b',['ls6b'],[.95,.1,-.9]]],
  'thl6',['Intersegmental plane','The basal segments stay fixed at the vein and the bronchus.',[1,.55,-.75]]),
 sg('Left basal segmentectomy','S7+8, S9 and S10, keeping S6',TL2,['ls78','ls9','ls10'],[
  ['Basal vein','Divide the ligament. Separate the common basal vein from V6 and divide it.','ls10v',['ls78v','ls9v','ls10v'],[.9,-.15,-1],{add:['ls6v']}],
  ['Basal artery','In the fissure, below both the lingular branches and A6.','ls9a',['ls78a','ls9a','ls10a'],[1,.05,.1],{add:['ls4a','ls6a']}],
  ['Basal bronchus','Under the artery. Nodes in the angle with B6 are cleared upward with the specimen.','ls9b',['ls78b','ls9b','ls10b'],[1,.05,.1]]],
  'thl6',['Under S6','A small wedge remains on its own pedicle and can be fixed to the upper lobe.',[.75,-1.1,-.15]])
);
const thv=(n,t,sel,show,dir,focus,o={})=>({n,t,sel,show:[...show,sel],dir,focus,...o});
tours.push({n:'Segmental branch variants',d:'Crossing arteries, veins and extra bronchi',g:'var',s:[
  thv('Ascending artery from A6','Two lobes on one stem. Cut A6 at its root and the upper lobe loses its posterior artery.','thva2',[...ThR,'rs6a','rs8a','rs1a','rs3a','rs2b','rs6b'],[-1,.15,-.45],['thva2','rs6a'],{hide:['rs2a','rs1b','rs3b','rs1v','rs2v','rs3v','rs6v','rs7b','rs8b','svc','rspv','ripv']}),
  thv('Vein behind the bronchus','The posterior vein comes down behind the bronchus intermedius to the inferior vein, across the approach to station 7.','thvv2',[...ThR,'rs2b','rs2a','rs6b','lab','n7'],[-.75,.1,-1],['thvv2','bi','ripv'],{hide:['svc'],ghost:['lab']}),
  thv('Middle lobe vein to the inferior vein','Seen from the front and below. Dividing the inferior vein at its root would block the middle lobe.','thvmv',[...ThR,'rs4b','rs5b','rs4a','rs5a','lab'],[-.85,-.25,1],['thvmv','ripv','bi'],{hide:['rs4v','rs5v','svc'],ghost:['lab']}),
  thv('Subsuperior bronchus','An extra opening between B6 and B10, in about one right lung in five.','thvsb',[...ThR,'thvsa','rs6b','rs6a','rs10b','rs10a','rs9b'],[-.7,.05,-1],['thvsb','thvsa','rs6b'],{hide:['svc','ripv']}),
  thv('Subsuperior artery','Its own artery, from the basal trunk or A10. Easily taken for part of A6.','thvsa',[...ThR,'thvsb','rs6b','rs6a','rs10b','rs10a','rs9b'],[-1,.1,-.6],['thvsb','thvsa','rs6a'],{hide:['svc','ripv']}),
  thv('Accessory cardiac bronchus','A stub from the medial wall of the bronchus intermedius that points at station 7.','thvcb',[...ThR,'lmb','n7','eso'],[.35,.15,1],['thvcb','bi','rulb'],{hide:['svc','rspv','ripv','rpa','rpai','ta','azy'],ghost:['n7','eso']}),
  thv('Mediastinal lingular artery','In front of the bronchus and behind the vein, from the first part of the left artery.','thvml',[...ThL,'ls3a','ls1a','ls4b','ls5b','ls3b','lab','laa'],[.8,.15,1],['thvml','lulb','lpa'],{hide:['ls4a','ls5a'],ghost:['lspv','lab','laa']}),
  thv('Fold of the azygos lobe','Lung on the inner side of this fold is the azygos lobe. It is lined on both faces.','thvap',['svc','rbcv','tr','rmb','rulb','thvav','aao','arch','bca','spine'],[-1,.35,.3],['thvap','thvav'],{}),
  thv('Azygos lobe','The arch has cut into the apex and hangs on a fold of pleura.','thvav',['svc','rbcv','tr','rmb','rulb','thvap','rul','rs1b','rs2b','rs3b','aao','arch','bca'],[-1,.3,.45],['thvap'],{hide:['rs1a','rs1v','rs2a','rs2v','rs3a','rs3v'],ghost:['rul']})]});
const AIR=['tr','rmb','lmb','rulb','bi','rllb','lulb','lllb'],HV=['aao','arch','dta','bca','lcca','lsa','pt','rpa','lpa','svc','rbcv','lbcv','azy'],HW=['rab','raa','svcj','ivcj','lab','laa','rvin','rvap','rvout','lv1','lv4','lv5','lv6','lv7','lv12'];
const Rb=['rpai','ta','rulb','bi','rllb','rspv','ripv'],Lb=['lpai','lulb','lllb','lspv','lipv'],RL=['rul','rml','rll'],LL=['lul','lll'];
const st=(n,t,sel,show,dir,focus,o={})=>({n,t,sel,show:[...new Set([...show,sel])],dir,focus,...o});
const PNR=['tr','rmb','lmb','rpa','aao','arch','svc','azy','rbcv','bca','phr','vag','eso','ivc','peri',...Rb],PNL=['tr','rmb','lmb','lpa','pt','aao','arch','dta','la_','rln','vag','phr','lsa','lcca','eso','peri',...Lb];
tours.push(
 {n:'Right pneumonectomy',d:'Artery, veins, bronchus, cover',g:'op',s:[
  st('Main artery','Lift the azygos arch up and the superior vein down. The right artery comes from behind the SVC and gives the truncus early, so dissect well in toward the SVC.','rpa',PNR,[-1,.2,.75],['rpa','ta','rpai'],{hot:['ta'],ghost:['svc']}),
  st('Superior vein','In front of and below the artery. The phrenic nerve is just in front of it.','rspv',PNR,[-1,.05,.7],['rspv','ripv','rpai'],{hide:['ta','rpai']}),
  st('Inferior vein','Reached from below through the ligament. Clear both front and back.','ripv',[...PNR,'iplg'],[-.85,-.05,-1],['ripv','bi'],{hide:['ta','rpai','rspv']}),
  st('Main bronchus','Turn the azygos arch up and the oesophagus back. The vagus sends branches to the bronchus, with bronchial arteries under them. Follow it in until the left main bronchus can be felt.','rmb',PNR,[-.8,.15,-1],['rmb','rulb'],{hide:['ta','rpai','rspv','ripv']}),
  st('Stump','Closed flush with the carina. It lies bare beside the oesophagus, so many surgeons cover it.','thstr',PNR,[-1,.2,-.6],['thstr','azy','rpa'],{hide:['ta','rpai','rspv','ripv','rmb','rulb','bi','rllb'],focus:['thstr','lmb']})]},
 {n:'Left pneumonectomy',d:'Under the arch',g:'op',s:[
  st('Main artery','Runs up and back over the main bronchus. The ligament and recurrent nerve are at its upper edge. Roll it off the superior vein in front.','lpa',PNL,[1,.25,.6],['lpa','la_','lpai'],{hot:['la_','rln']}),
  st('Superior vein','The most forward structure. Make sure it is not a common trunk with the inferior vein.','lspv',PNL,[1,.05,.7],['lspv','lipv'],{hide:['lpai']}),
  st('Inferior vein','At the top of the ligament, against the oesophagus and descending aorta.','lipv',[...PNL,'iplg'],[1,-.05,-.55],['lipv','lllb'],{hide:['lspv','lpai']}),
  st('Main bronchus','Draw it out from under the arch and clear the nodes down to the carina. It is close to all three vessels.','lmb',PNL,[.9,.3,-.6],['lmb','lulb'],{hide:['lspv','lipv','lpai'],ghost:['arch','dta']}),
  st('Stump','Divided at the carina, deep to the arch.','thstl',PNL,[.8,.35,-.65],['thstl'],{hide:['lmb','lulb','lllb','lspv','lipv','lpai'],ghost:['arch','dta'],focus:['thstl','rmb','la_']})]},
 {n:'Intrapericardial control',d:'Where to open the sac on each side',g:'op',s:[
  st('Right side','Between the phrenic nerve and the hilum. It exposes the veins entering the atrium and the artery behind the SVC.','thpcr',['peri','phr','rspv','ripv','rpa','rpai','ta','svc','rbcv','azy','rmb','rulb','bi','tr','aao','arch',...HW],[-1,.1,.35],['thpcr','rspv','ta'],{ghost:['peri']}),
  st('Between SVC and aorta','Aorta to the left, SVC to the right, and the right artery across the gap near its origin.','thacw',['peri',...ALLH],[-.1,.3,1],['thacw','rpa','svc'],{ghost:['peri','aao'],hide:HH}),
  st('Left side','In front of the phrenic nerve and up on to the artery. The artery is short here, so the pulmonary trunk is close to the stapler.','thpcl',['peri','phr','lspv','lipv','lpa','lpai','pt','la_','rln','vag','arch','aao','dta','lulb','lllb','lmb',...HW,'aao','lv11','lv13','lv16','lv17','lv10'],[1,.2,.75],['thpcl','lpa','lspv'],{ghost:['peri']}),
  st('Herniation of the heart','Through an open right pericardium the heart can turn into the empty space, twisting the cavae. On the left, dividing one vein outside the pericardium keeps the heart anchored.','theppp',[...ALLH,'phr'],[-.8,.2,.8],['theppp','rvout'],{hide:HH})]},
 {n:'Extrapleural pneumonectomy',d:'Right side, lung and pleura as one block',g:'op',s:[
  st('Extrapleural plane','Through the bed of the fifth or sixth rib, outside the parietal pleura. Free the sac up to the apex, then down to the diaphragm.','pleu',['ribs','ster','ccar','spine','rsa','scv2','svc','rbcv','azy','ima','dia'],[-1,.15,.7],['pleu'],{ghost:['ribs','ster','ccar'],hot:[]}),
  st('Apex and mediastinum','The subclavian vessels cross the dome. The internal thoracic vessels, SVC, azygos vein and oesophagus come away from the inner side one after another.','azy',['pleu','rsa','bca','scv2','svc','rbcv','ima','eso','vag','phr','tr','spine','dta','tdu'],[-1,.3,.15],['azy','rsa','svc'],{hide:['pleu'],hot:['svc','rsa','ima']}),
  st('Diaphragm','Cut or stripped from the peritoneum beneath. Leave a rim of crus on the oesophagus and stay off the IVC.','dia',['ivc','eso','hooe','hocv','spine','dta','rab','ivcj','peri'],[-.6,.9,.45],['dia'],{hot:['hocv','hooe']}),
  st('Vessels inside the pericardium','Pericardium opened from the front, then up to the SVC and back to the IVC. On the right all vessels are taken inside it. On the left the artery is taken outside.','rpa',['rmb','rulb','bi','tr',...ALLH,'rpai','ta'],[-1,.15,.5],['rpai','rspv','ripv','ta'],{hot:['rspv','ripv'],ghost:['svc'],hide:HH}),
  st('Diaphragm patch','Fixed low, at the level of the old attachment. The lower chest would otherwise fill with liver.','thepd',['ribs','spine','eso','ccar','ster',...ALLH],[-1,.45,.6],['thepd'],{ghost:['ribs','ccar','ster'],hide:HH}),
  st('Pericardial patch','Loose enough for the heart to fill, tight enough to hold it.','theppp',['thepd',...ALLH,'spine','eso'],[-1,.25,.7],['theppp'],{hide:HH})]},
 {n:'Sleeve right upper lobectomy',d:'Main bronchus to bronchus intermedius',g:'op',s:[
  st('What comes out','Upper lobe bronchus with a ring of main bronchus and bronchus intermedius. The interlobar artery crosses in front.','rulb',['tr','rmb','lmb','bi','rllb','rs4b','rs5b','rs6b','rpa','rpai','azy','ripv','rs4a','rs5a','rs6a','ba'],[-.75,.15,-1],['rulb','bi','rmb'],{hot:['rmb','rulb']}),
  st('Blood supply','The bronchial artery runs beside the main bronchus near station 7. Free only as much bronchus as will be stitched.','ba',['tr','rmb','lmb','bi','rllb','n7','eso','dta','azy','vag','arch'],[-.5,.1,-1],['ba','rmb','bi'],{ghost:['eso','azy','dta'],hide:['rulb']}),
  st('Release','Divide the ligament, then cut the pericardium in a U below the inferior vein.','thurr',['peri','ripv','rspv','phr','bi','rllb','rpai','iplg','eso','dia'],[-1,-.15,-.15],['thurr','ripv'],{ghost:['iplg','peri','dia']}),
  st('Anastomosis','End to end, with the smaller end stretched at the back. The middle lobe and S6 openings are just below.','thslr',['tr','lmb','rllb','rs4b','rs5b','rs6b','rpa','rpai','azy','ripv'],[-.8,.15,-1],['thslr'],{hide:['rmb','bi','rulb']}),
  st('Behind the artery','From the front the right artery lies on the join. A flap goes between them.','thslr',['tr','lmb','rllb','rs4b','rs5b','rpa','rpai','svc','azy','aao','ripv'],[-.7,.25,1],['thslr','rpai'],{hide:['rmb','bi','rulb'],ghost:['svc','rpa','rpai']})]},
 {n:'Double sleeve left upper lobectomy',d:'Bronchus first, then artery',g:'op',s:[
  st('Room to work','Arch above, artery outside, recurrent nerve at the upper corner. The aorta gets in the way of the first stitches.','lmb',['tr','rmb','arch','dta','aao','pt','lpa','lpai','la_','rln','vag','lulb','lllb','ls6b','lipv'],[1,.25,.45],['lmb','lulb','lpa'],{hot:['arch','rln'],ghost:['lpa','lpai']}),
  st('Where to cut','Below, the limit is B6, about half a centimetre from the upper lobe opening.','ls6b',['tr','rmb','lmb','lulb','lllb','ls78b','ls9b','ls10b','dta','arch','lipv'],[.75,.15,-1],['lulb','lllb','ls6b'],{hot:['lulb'],ghost:['dta','arch']}),
  st('Bronchial join','Made first, while the artery is divided and out of the way.','thsll',['tr','rmb','ls6b','ls78b','ls9b','ls10b','lpa','arch','dta','lipv','rln'],[1,.15,.25],['thsll'],{hide:['lmb','lulb','lllb'],ghost:['lpa']}),
  st('Arterial join','Main artery to interlobar artery above A6.','thsla',['tr','rmb','thsll','ls6b','ls78b','ls9b','lpa','lpai','ls6a','ls9a','ls78a','arch','dta','pt','lipv'],[1,.2,.2],['thsla'],{hide:['lmb','lulb','lllb'],hot:['ls6a']})]},
 {n:'Covering a bronchial stump',d:'Intercostal, pericardial fat, serratus',g:'op',s:[
  st('The bare stump','Oesophagus behind and empty chest beside it.','thstr',['tr','lmb','eso','azy','svc','rpa','aao','arch','vag','spine','rbcv'],[-1,.25,-.1],['thstr','azy','svc'],{focus:['thstr','eso','svc']}),
  st('Intercostal muscle','Swung in from the back on its own vessels. They run along the upper border and are lost if the ribs are spread first.','thfli',['thstr','tr','lmb','eso','azy','svc','rpa','aao','arch','spine','ribs','rbcv'],[-1,.35,.25],['thfli','thstr'],{ghost:['ribs'],plain:1}),
  st('Its vessels','Posterior intercostal artery and vein, still joined at the spine. Nothing may kink them at the turn.','thflia',['thfli','thstr','tr','eso','azy','svc','rpa','spine','ica','dta'],[-1,.75,.2],['thfli'],{hide:['ima']}),
  st('Pericardial fat','Swung back from the front of the pericardium, outside the phrenic nerve.','thflp',['thstr','tr','lmb','eso','azy','svc','rpa','aao','peri','phr','ivc','rbcv'],[-1,.25,.3],['thflp','thstr'],{plain:1}),
  st('Serratus anterior','The bulkiest of the three. It enters through a window in the second or third rib.','thfls',['thstr','tr','lmb','eso','azy','svc','ribs','spine','rpa','rbcv','aao','arch'],[-.35,.45,1],['thfls','thstr'],{ghost:['ribs'],plain:1}),
  st('Its pedicle','The thoracodorsal branch runs on the muscle and passes through the same window.','thflsa',['thfls','thstr','tr','ribs','spine','tda','axa','scap'],[-1,.35,.6],['thfls'],{ghost:['ribs','scap'],hot:['tda']})]}
);
const NKT=['tr','lar','rln','tct','rcca','lcca','bca','rsa','lsa','arch','eso'];
tours.push(
 {n:'Trachea and larynx',d:'Relations, nerves and blood supply',s:[
  st('In front','Skin, strap muscles, thyroid isthmus over ring 2, inferior thyroid veins, then the brachiocephalic artery and left brachiocephalic vein lower down.','thgl',[...NKT,'aao','rbcv','lbcv','svc','ijv'],[.05,.1,1],['thgl','bca'],{}),
  st('Larynx','The cricoid is the only full ring. The membrane above it is the emergency way in.','thctm',['lar','tr'],[.45,.05,1],['lar'],{hide:['thgl']}),
  st('Hyoid','The larynx and trachea hang from it. Freeing its upper border lets them drop.','thhy',['lar','tr'],[.5,.15,1],['lar'],{hide:['thgl']}),
  st('Vocal ligaments','Seen from above. The subglottis lies between them and the lower edge of the cricoid.','thvc',['lar','tr'],[0,1,-.9],['thvc','lar'],{hide:['thgl','thhy'],focus:['thvc','thctm']}),
  st('Recurrent nerves','In the groove on each side. They enter the larynx by the lower horn of the thyroid cartilage.','rln',[...NKT,'vag'],[-.65,.1,-1],['lar','thgl'],{ghost:['eso','thgl'],hide:['thhy']}),
  st('Blood supply','From the sides only. The inferior thyroid artery feeds the upper part and bronchial arteries the lower.','thtba',['tr','tct','ba','lar','rmb','lmb','rsa','lsa','dta'],[.55,.1,1],['thtba'],{hide:['thgl','thhy'],hot:['tct','ba']})]},
 {n:'Tracheal resection',d:'Through the neck',g:'op',s:[
  st('Exposure','Collar incision, strap muscles apart, isthmus divided. A short upper sternal split helps for lower lesions. Dividing the brachiocephalic vein adds nothing.','thgl',[...NKT,'strap','ster','clav','rbcv','lbcv'],[.15,.15,1],['thgl','bca'],{ghost:['ster'],hide:['ijv']}),
  st('Segment','Free it all the way round close to the wall. The front plane can be opened down to the main bronchi without harm.','thtrx',NKT,[.4,.1,1],['thtrx','thgl'],{ghost:['thgl'],hot:[],hide:['bca']}),
  st('What lies behind and beside','Oesophagus behind and a nerve on each side. Do not clear the sides beyond the ends.','rln',[...NKT,'thtrx','thtba'],[-.8,.1,-1],['thtrx','thgl'],{ghost:['eso'],hot:['thtba'],hide:['ba']}),
  st('Suprahyoid release','Only if flexion is not enough.','thtrh',['lar','tr'],[.35,.25,1],['lar'],{hide:['thgl']}),
  st('Anastomosis','The brachiocephalic artery lies on it. Muscle or thyroid goes between.','thtra',[...NKT,'aao'],[.45,.15,1],['thtra','bca'],{ghost:['bca','thgl']}),
  st('Subglottic stricture','The cut slopes, so the front of the cricoid goes and the back plate with both nerves stays.','thltr',['lar','tr','rln'],[1,.05,.45],['thltr','thctm'],{hide:['thgl','thhy']})]},
 {n:'Carinal resection',d:'Three ways to rejoin the airway',g:'op',s:[
  st('What is around it','Right pulmonary artery in front, arch on the left, azygos on the right, oesophagus behind. Most are reached through the right fourth space.','rmb',['tr','lmb','rulb','bi','rpa','pt','lpa','arch','dta','aao','azy','svc','eso','n7','la_'],[-.45,.35,1],['rmb','lmb','rpa'],{ghost:['aao','svc','pt'],hot:['lmb','tr']}),
  st('Blood supply','Spare the bronchial arteries behind the left main bronchus. The right one is usually lost.','ba',['tr','rmb','lmb','rulb','bi','dta','arch','eso','n7'],[-.35,.2,-1],['ba','rmb','lmb'],{ghost:['eso','dta','arch']}),
  st('New carina','Both bronchi are sewn side to side, then to the trachea.','thcan',['rulb','bi','lulb','lllb','arch','dta','la_'],[-.05,.1,1],['thcan'],{ghost:['arch','dta'],plain:1}),
  st('End to end with a side join','The right lung is brought up and sewn into the side of the trachea. The left bronchus cannot move far under the arch.','thcae',['lulb','lllb','arch','dta','la_','bi'],[-.05,.1,1],['thcae'],{ghost:['arch','dta'],plain:1}),
  st('Right carinal pneumonectomy','Only the left lung is left. Watch the left recurrent nerve.','thcap',['lulb','lllb','arch','dta','la_','rln','rpa','eso','vag'],[-.6,.2,1],['thcap'],{ghost:['arch','rpa'],plain:1})]},
 {n:'Tracheostomy',d:'Level, layers and the artery below',g:'op',s:[
  st('Layers','Between the strap muscles in the midline. The isthmus is pushed up, down or divided.','thgl',['tr','lar','strap','ster','clav','rcca','lcca','ijv','bca'],[.1,.1,1],['thgl','thhy'],{ghost:['strap']}),
  st('Window','Count the rings from the cricoid. Between the second and fourth.','thtcw',['tr','lar','rln','rcca','lcca','bca','eso'],[.3,.1,1],['thtcw','thctm'],{hide:['thgl']}),
  st('Tube','Its tip and cuff lie at the level of the artery.','thtct',['tr','lar','bca','arch','aao','lcca','rcca','eso'],[1,.12,.3],['thtct','bca'],{ghost:['tr','lar','lcca'],hide:['thgl'],hot:[]}),
  st('Contact with the artery','The lower the opening, the closer the tube is to this patch.','thtif',['tr','lar','bca','arch','aao','lcca','rcca','lbcv','thtct'],[.5,.35,1],['thtif','thtcw'],{ghost:['bca','lbcv'],hide:['thgl']})]}
);
Object.assign(WEB,{thrib1:['Three exposures for rib fixation, J Thorac Dis 2019','https://jtd.amegroups.org/article/view/27921/html'],thrib2:['Stabilisation of rib fractures, technique review, 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7478329/']});
const INL=['ribs','spine','sca','rsa','rcca','bca','tct','axa','bplx','phr','stel','sym','scv2','ijv','rbcv','svc','tr'];
tours.push(
 {n:'Superior sulcus tumours',d:'Three compartments round the scalenes',g:'op',s:[
  st('Front compartment','In front of the anterior scalene, on the subclavian vein. The first intercostal nerve and rib go early.','thpaa',INL,[-.5,.3,1],['thpaa','rsa','ijv'],{ghost:['ribs'],focus:['thpaa','thpap']}),
  st('Middle compartment','Between the scalenes, against the subclavian artery and trunks. Phrenic nerve on the muscle in front.','thpam',INL,[-.7,.35,.9],['thpam','thpap'],{hide:['scv2','ijv','rbcv'],ghost:['ribs'],hot:['phr']}),
  st('Back compartment','On the neck of the first rib with T1, stellate ganglion and vertebra.','thpap',INL,[-.55,.3,1],['thpap','stel'],{hide:['scv2','ijv','rbcv','sca','bpu','rsa','rcca','bca','tct','axa','svc'],ghost:['ribs','thpap'],hot:['bplw','stel']}),
  st('Nerve roots','C8 above the rib, T1 below it. T1 alone can be lost with little effect. Losing both costs the hand.','bplw',[...INL,'thpap'],[-.6,.35,.9],['thpap','stel'],{hide:['scv2','ijv','rbcv','sca','rcca','bca','tct','svc','tr'],ghost:['rsa','axa','thpap']}),
  st('From behind','Muscles off the spine, ribs freed from the transverse processes, then the first rib drawn down to clear its upper surface.','thrb1',['ribs','spine','thpap','bplx','rsa','scv2','axa','axv','sca'],[-.55,.45,-1],['thrb1','thpap'],{hide:['thpaa']})]},
 {n:'Thoracic outlet and first rib',d:'Three narrow places, two ways in',g:'op',s:[
  st('Between the scalenes','Artery and three trunks between the anterior and middle scalenes. The rib is the base.','sca',INL,[-.7,.3,1],['thrb1'],{hide:['sym','scv2','ijv','rbcv'],hot:['bplx','rsa'],focus:['rsa','stel']}),
  st('Between clavicle and rib','Vein in front of the anterior scalene, close to the costoclavicular ligament.','thccl',[...INL,'clav','ster','ccar','subc','axv'],[-.25,-.15,1],['thccl','thrb1'],{ghost:['clav'],hot:['scv2']}),
  st('Under pectoralis minor','The bundle passes below the coracoid process, deep to the tendon.','axa',['ribs','clav','scap','axv','bplx','rsa','scv2','pec','thicb'],[-.75,.25,1],['rsa','thicb'],{ghost:['pec'],hot:['axv']}),
  st('Cervical rib','Lifts the artery and lower trunk. The band to the first rib does not show on a film.','thcrb',[...INL,'thcrf'],[-.75,.3,.9],['thcrb','thrb1'],{hide:['scv2','ijv','rbcv','stel','sym','phr'],ghost:['bpu','sca']}),
  st('Fibrous band','From the tip of a short cervical rib, or straight from C7, to the first rib.','thcrf',[...INL,'thcrb'],[-.9,.2,.8],['thcrf','thcrb'],{hide:['scv2','ijv','rbcv','stel','sym','phr'],ghost:['bpu','sca']}),
  st('Rib to be removed','From above, with the muscles that hold it. Order from the front: ligament, vein, anterior scalene, artery, lower trunk, middle scalene.','thrb1',[...INL,'thccl'],[-.35,1,.45],['thrb1'],{hide:['ijv','rbcv','stel','sym','rcca','bca','svc','tct','vert','tr'],ghost:['sca','bpu']}),
  st('From the armpit','Looking up from below. The intercostobrachial nerve crosses the way in, and the vessels lie above the rib.','thicb',['ribs','thrb1','rsa','scv2','axa','axv','bplw','sca','intc'],[-1,-.5,.35],['thrb1','thicb'],{ghost:['intc'],hot:['thrb1']})]},
 {n:'Chest incisions and drains',d:'Ports, triangle of safety, thoracotomies, clamshell',g:'op',s:[
  st('VATS ports','Front, camera, utility and back. The utility cut runs forward from latissimus dorsi.','thport',['ribs','ccar','ster','serr','lat','pec','scap','spine','trap','clav'],[-1,.05,.15],['thport'],{ghost:['scap']}),
  st('Triangle of safety','The thinnest part of the wall. Serratus and intercostals only.','thtri',['ribs','ccar','ster','serr','lat','pec','ltn','scap','lta','tda','clav'],[-1,.1,.35],['thtri'],{hot:['ltn'],focus:['thtri']}),
  st('Bundle under the rib','Vein, artery, nerve from above down in the groove. Enter over the top of the rib below.','icn',['thrbn','icv','ica','spine','sym'],[.35,-.35,1],['icn'],{hot:['icv','ica'],hide:['ima','lvc'],focus:['thrbn']}),
  st('Posterolateral thoracotomy','Latissimus, then serratus lifted forward, then the fifth space.','thplt',['ribs','ccar','serr','lat','trap','scap','spine','pec','esp'],[-1,.05,-.45],['thplt'],{}),
  st('Muscle-sparing thoracotomy','Between latissimus and pectoralis. Both are kept.','thmsp',['ribs','ccar','serr','lat','pec','scap','ltn','tda','ster'],[-1,.05,.3],['thmsp'],{hot:['ltn','tda']}),
  st('Clamshell','Fourth space on both sides and across the sternum. Internal thoracic arteries tied.','thclam',['ribs','ccar','ster','ima','itv','serr','clav','intc'],[0,.05,1],['thclam'],{hot:['ima'],focus:['thclam','ster']})]},
 {n:'Chest wall resection and rib plates',d:'Block, mesh and safe zones for metal',g:'op',s:[
  st('The block','Three ribs and the muscle between them, front edge first.','thcwb',['ribs','spine','intc','ster','ccar'],[-1,.05,-.35],['thcwb'],{ghost:['intc']}),
  st('At the spine','Free the rib neck from the transverse process. Nerve and dura are just inside.','icn',['ribs','spine','thcwb','sym','ica','icv','esp'],[-.7,.15,-1],['thcwb','spine'],{ghost:['esp'],hot:['thcwb'],focus:['thcwb']}),
  st('Mesh','Over the outside of the ribs, so the scapula glides.','thcwm',['ribs','spine','scap','ccar','ster'],[-1,.05,-.35],['thcwm','scap'],{hide:[],ghost:['scap'],focus:['thcwm']}),
  st('Rib plates','On the outer cortex, away from the bundle. Serratus is split along its fibres and the long thoracic nerve kept in view.','thrpl',['ribs','ccar','ltn','spine','ster','scap'],[1,.05,.25],['thrpl'],{hot:['ltn']})]},
 {n:'Thoracic sympathectomy',d:'Counting ribs from inside the chest',g:'op',s:[
  st('The chain','On the necks of the ribs, under the pleura. On the right the second ganglion is just above the azygos arch.','sym',['thrbn','spine','azy','svc','rbcv','icn','ica','rsa','stel','bplw'],[-.65,.25,1],['thsyc','thsy2','stel'],{ghost:['svc','rbcv'],hide:['ima']}),
  st('Count the ribs','The first is hidden by yellow fat over its neck. The second is the highest that is easily seen.','thrbn',['spine','sym','stel','rsa','azy'],[-.6,.2,1],['thrbn'],{ghost:['rsa']}),
  st('R2 for the face','Below the upper edge of the second rib. The stellate ganglion is just above.','thsy2',['thrbn','spine','sym','stel','icn','rsa','bplw','azy'],[-.5,.15,1],['thsy2','stel'],{hot:['stel'],ghost:['rsa']}),
  st('R3 and R4 for the hands','One cut on each rib isolates the third ganglion.','thsyc',['thrbn','spine','sym','stel','icn','azy'],[-.5,.15,1],['thsyc','thsy2'],{}),
  st('Nerve of Kuntz','Runs up beside the chain and past the cut. The pleura is scored outward along the rib to catch it.','thkz',['thrbn','spine','sym','stel','icn','thsy2','bplw'],[-.55,.15,1],['thkz','thsy2'],{})]}
);
const HRT=['peri','aao','arch','svc','rbcv','pt','azy'],GVR=['rpa','aao','arch','svc','azy','pt','tr','rmb','lmb','eso','dta','rspv','ripv'];
tours.push(
 {n:'Lung transplantation',d:'Right lung, three joins',g:'op',s:[
  st('Clamshell','Both fourth spaces and the sternum. Bilateral front openings without the sternum are an alternative.','thclam',['ribs','ccar','ster','ima','clav','intc','dia'],[.1,.1,1],['thclam','ster'],{}),
  st('Taking the old lung out','Staple the artery beyond its first branch and tie the veins far out. The phrenic nerve is just in front, so stay off its bed.','rpai',['peri','phr','vag','svc','azy','rpa','ta','rspv','ripv','rmb','rulb','bi','tr','aao','rbcv','eso'],[-1,.1,.45],['rpai','rspv','ripv'],{hot:['ta','rspv','ripv']}),
  st('Bronchus','The first join. Keep both ends short, because neither has its own artery now.','thltb',['tr','lmb','rmb','rulb','bi','azy','eso','rpa','aao','svc','arch'],[-.9,.3,.55],['thltb'],{ghost:['rpa','svc','aao']}),
  st('Atrial cuff','The two veins become one opening. The clamp lies behind the interatrial groove.','thltv',['lab','rab','svcj','ivcj','ias','rspv','ripv','svc','ivc','raa','rvin','rpa','phr'],[-1,.1,-.05],['thltv'],{ghost:['phr']}),
  st('Artery','Kept short on both sides, or it kinks. The join lies beyond the SVC.','thlta',['rpa','rpai','ta','svc','azy','aao','thltb','rmb','bi','rulb','rspv','ripv','lab','svcj','tr'],[-.95,.35,.6],['thlta','rmb'],{ghost:['svc']}),
  st('Donor side','The cut through the donor left atrium is shared between heart and lungs.','thltd',['lab','laa','lspv','lipv','rspv','ripv','cs','gcv','cx','om','lv1','lv4','lv5','lv6','lv10','lv11','lv12','aao','pt'],[1,.1,-.8],['thltd','lspv','lipv'],{})]},
 {n:'Reaching the mediastinal nodes',d:'Mediastinoscopy, mediastinotomy, EBUS, EUS',g:'op',s:[
  st('Mediastinoscope','Down the front of the trachea, under its fascia. The brachiocephalic artery and arch lie in front of the scope.','thmsc',['tr','rmb','lmb','aao','arch','bca','lcca','lsa','lbcv','rbcv','svc','rpa','pt','lar','ster'],[1,.1,.3],['thmsc','rmb'],{ghost:['ster','aao','arch','lcca','lsa','lbcv','pt']}),
  st('Stations it reaches','2 and 4 on both sides, and 7 through a second opening in the fascia.','n4',['tr','rmb','lmb','n2','n7','thmsc','bca','azy','svc','rpa','rln','arch'],[-.3,.15,1],['n4','n7','n2'],{ghost:['svc','rpa','arch','bca'],hot:['n2','n7'],focus:['n4','n7','n2']}),
  st('Right side hazards','Azygos arch where 4R ends, SVC beside it. The right pulmonary artery crosses in front of station 7.','rpa',['tr','rmb','lmb','n4','n7','thmsc','azy','svc','bca','rbcv'],[-.75,.3,.9],['azy','n4','n7'],{hot:['azy'],ghost:['svc'],focus:['n4','n7']}),
  st('Left side hazards','The recurrent nerve lies along the trachea among the 4L nodes. Diathermy, suction and the blades of the scope can all injure it.','rln',['tr','rmb','lmb','n4','arch','la_','lpa','thmsc','vag','eso'],[.75,.3,.9],['n4','la_'],{ghost:['arch','lpa']}),
  st('Left anterior mediastinotomy','For stations 5 and 6, which the scope in the neck cannot reach.','thmed',['ribs','ccar','ster','ima','itv','n5','n6','aao','arch','pt','lpa','phr','vag','rln','la_','svc','lbcv'],[.45,.15,1],['thmed','n5','n6'],{ghost:['ribs','ccar','ster'],hot:['n5','n6','ima']}),
  st('EBUS','Through the airway wall: 2, 4, 7 and the hilar nodes out to 12.','thebu',['tr','rmb','lmb','rulb','bi','lulb','n2','n4','n7','n10','n11','n12','rpa','eso'],[-.35,.1,1],['thebu','n7'],{ghost:['tr','rmb','lmb','rpa','eso','bi','rulb'],hot:['n7','n4'],focus:['n4','n7','rmb']}),
  st('EUS','Through the oesophagus: 2L, 4L, 7, 8 and 9.','theus',['eso','lab','dta','tr','rmb','lmb','n7','n8','n9','n4','arch','dia'],[-1,.05,-.25],['theus','n8'],{ghost:['eso','lab','dia'],hot:['n8','n7','n9'],focus:['n8','n7','n9']})]},
 {n:'Posterior and anterior mediastinal masses',d:'Nerve tumour, thoracic duct, thymoma',g:'op',s:[
  st('Nerve sheath tumour','Beside the spine on the rib heads. Open the pleura round it and take its intercostal vessels.','thntm',['thrbn','spine','sym','azy','icn','ica','eso','tr','ribs','svc'],[-1,.2,.8],['thntm'],{ghost:['ribs','svc'],hide:['ima','thrbn']}),
  st('Through the foramen','From behind, the narrow part runs beside the root into the canal. Traction here pulls on the cord.','thntf',['thntm','spine','ribs','sym','icn'],[-.45,.15,-1],['thntf','thntm'],{ghost:['spine','ribs']}),
  st('Thoracic duct','Tied with everything between aorta and azygos, just above the diaphragm, from the right.','thtdl',['azy','dta','eso','spine','dia','hoao','sym'],[-.35,.25,1],['thtdl','hooe'],{ghost:['eso'],hide:['dia'],hot:[]}),
  st('What is inside','The duct is one thin strand in that bundle. If it cannot be found, the whole bundle is taken.','thtdd',['azy','dta','spine','thtdl'],[-.2,.15,1],['thtdl'],{}),
  st('Thymoma','Against the phrenic nerve, SVC and pericardium. Left brachiocephalic vein along the top.','thmty',['thy','phr','svc','rbcv','lbcv','aao','arch','bca','peri','ima','thyv'],[-.55,.2,1],['thmty'],{ghost:['thy']})]}
);
const OEN=['eso','tr','lmb','rmb','arch','dta','azy','spine','lab','vag','aao'],GA=['thstm','thrge','thlge','thlga','thduo'],EP=['spine','azy','dta','tr','rmb','lmb','arch','vag'];
tours.push(
 {n:'Oesophagus: relations and weak points',d:'From the neck to the hiatus',s:[
  st('Upper third','Behind the trachea, with a recurrent nerve on each side. The left nerve is closer.','eso',['eso','tr','lar','thgl','rln','rcca','lcca','lsa','rsa','bca','arch','spine','tdu'],[.75,.2,-1],['thgl','thani'],{ghost:['thgl'],hot:['rln'],focus:['thgl','lsa']}),
  st('Middle third','Arch and left main bronchus cross its left side. The azygos arch crosses its right side.','eso',[...OEN,'rsa','lsa','bca','lcca','svc'],[-1,.25,-.4],['azy','lmb','arch'],{hot:['azy','lmb'],focus:['lmb','rmb','arch']}),
  st('Lower third','Left atrium in front. The aorta moves from its left side to behind it, near T8.','eso',['eso','lab','dta','oepx','vag','dia','hooe','ripv','lipv','azy'],[1,.1,.15],['lab','hooe'],{hot:['dta','vag'],ghost:['dia','lab']}),
  st('Arteries','Inferior thyroid above, bronchial and aortic branches in the chest, left gastric below. They join within the wall.','oea',['eso','tct','ba','oea','dta','thlga','thstm','tr','arch','rsa','lsa'],[-.45,.05,1],['oea','thlga','tct'],{ghost:['thstm','arch','dta','tr'],hot:['tct','ba','thlga']}),
  st('Where it tears','Cricopharyngeus, arch and left bronchus, and the lower left wall.','thper',['eso','lar','tr','lmb','rmb','arch','dta','dia','thstm'],[1,.05,-.55],['thper'],{ghost:['tr','arch','dta','dia','lmb','rmb']})]},
 {n:'Gastric tube',d:'Vessels to keep, vessels to divide',g:'op',s:[
  st('Stomach','Fundus at the top left, lesser curve on the right, pylorus fixed at the duodenum.','thstm',[...GA,'eso'],[-.05,.15,1],['thstm','thduo'],{plain:1}),
  st('What feeds the tube','Right gastroepiploic artery along the greater curve. The omentum comes off well outside it.','thrge',GA,[-.1,.15,1],['thstm','thduo'],{focus:['thstm']}),
  st('Short gastric vessels','Divided on the stomach side, with the left gastroepiploic.','thlge',GA,[.6,.35,.9],['thstm'],{ghost:['thstm']}),
  st('Left gastric artery','Divided at the coeliac trunk with its nodes. Look for a left hepatic branch first.','thlga',GA,[-.3,.45,1],['thlga','thstm'],{ghost:['thstm']}),
  st('Free the duodenum','Lifted off the vena cava and aorta from the right, so that the pylorus can reach the hiatus.','thduo',[...GA,'spine','ivc'],[-.35,.1,1],['thduo','thstm'],{ghost:['thstm']}),
  st('Make the tube','From the crow’s foot to the top of the fundus. The lesser curve and cardia go with the oesophagus.','thgcl',[...GA,'eso'],[-.15,.2,1],['thstm'],{hide:['thlga','thlge']}),
  st('What it lives on','The right gastroepiploic artery stops short of the tip. The last part is fed through the wall.','thgca',['thgci','thduo','hooe'],[.35,.1,1],['thgci'],{})]},
 {n:'Ivor Lewis oesophagectomy',d:'Right chest after the abdomen',g:'op',s:[
  st('Right chest','Divide the azygos arch and lift the oesophagus off the aorta, bronchi and pericardium. A large branch from the arch is tied.','azy',['eso','azy','dta','oea','oepx','vag','tr','rmb','lmb','peri','spine','svc','tdu','arch','bi'],[-1,.2,-.3],['rmb','oea','eso'],{hot:['eso','oea'],focus:['oea','rmb']}),
  st('Tube in place','Up the old bed to above the azygos arch. The thoracic duct lies underneath.','thgci',['thesu','thani','spine','dta','tr','rmb','lmb','arch','tdu','hooe'],[-1,.15,.15],['thgci'],{plain:1,ghost:[]}),
  st('Oesophagus that stays','Cut above the azygos arch. Its supply comes down from the inferior thyroid artery.','thesu',['spine','dta','tr','rmb','lmb','arch','vag','rln','tct','lar'],[-1,.15,-.3],['thesu'],{ghost:['tr']}),
  st('Anastomosis','High in the right chest.','thani',['thgci','thesu','spine','dta','tr','rmb','lmb','arch','vag','rln'],[-1,.25,-.35],['thani'],{plain:0})]},
 {n:'McKeown and transhiatal oesophagectomy',d:'Join in the neck',g:'op',s:[
  st('McKeown: chest first','The oesophagus is freed from hiatus to neck through the right chest, then the abdomen and neck are opened.','eso',[...EP,'eso','svc','tdu','hooe','rln','peri'],[-1,.15,-.35],['eso'],{ghost:['peri'],focus:['eso']}),
  st('Transhiatal: from below','A hand passes up through the hiatus, flat on the oesophagus. The heart is in front and is pushed forward.','hooe',['eso','dia','peri','dta','azy','vag','spine','oea'],[-.8,-.25,.45],['hooe','oea'],{ghost:['dia','peri'],hot:['eso','oea']}),
  st('The danger level','Carina, azygos arch and aortic arch crowd together. The back wall of the trachea and the azygos vein can tear out of sight.','azy',['eso','tr','rmb','lmb','azy','arch','dta','n7','oea','svc','ba'],[-.8,.35,-1],['rmb','lmb'],{hot:['tr','lmb','rmb']}),
  st('Neck','Left side, in front of sternomastoid. The recurrent nerve is in the groove.','thanc',['thesn','thgcm','tr','lar','thgl','rln','lcca','rcca','ijv','tct','arch'],[1,.15,.1],['thanc','thgl'],{ghost:['lcca','ijv','thgl'],hot:['rln']}),
  st('Stump in the neck','Kept short and not stripped.','thesn',['thgcm','thanc','lar','tr','thgl','tct','rln'],[1,.1,-.6],['thesn','thanc'],{ghost:['thgl']}),
  st('The long tube','From the pylorus to the neck on one artery.','thgcm',['thesn','thanc','spine','dta','tr','lar','rmb','lmb','arch','thduo','hooe'],[-.75,.1,.8],['thgcm'],{plain:1,ghost:['tr','arch']}),
  st('Its artery','The tip is now even further from the end of the vessel.','thgcb',['thgcm','thesn','thduo','hooe','tr','lar'],[.45,.1,1],['thgcm'],{ghost:['tr']})]},
 {n:'Hiatus and fundoplication',d:'Membrane, crura, wrap',g:'op',s:[
  st('Phrenoesophageal membrane','Cut all round to free the junction. Both vagal trunks lie inside.','thpem',['eso','vag','dia','hooe','thstm','dta','oepx'],[-.45,.45,1],['thpem'],{ghost:['dia'],hot:['vag'],focus:['thpem','thcrs']}),
  st('Close the crura','Behind the oesophagus, in front of the aorta. Seen from behind.','thcrs',['eso','vag','hooe','dta','dia'],[-.75,.75,-1],['thcrs','hooe'],{ghost:['eso','dta','dia']}),
  st('Wrap','The fundus passes behind and is joined in front, short and loose.','thwrp',['eso','thstm','vag','thwst','hooe'],[-.25,.3,1],['thwrp'],{plain:1}),
  st('Wrap stitches','Fundus to fundus, each with a small bite of oesophagus.','thwst',['eso','thstm','vag','thwrp','hooe'],[.35,.1,1],['thwst','thwrp'],{})]},
 {n:'Pharyngeal pouch',d:'Killian’s triangle from behind',g:'var',s:[
  st('Two sets of fibres','Oblique above, transverse below.','thzgc',['lar','eso','tr'],[-.25,.1,-1],['thzgc','thzgk'],{focus:['thzgc']}),
  st('Weak triangle','In the midline between them.','thzgk',['thzgc','lar','eso','tr'],[-.2,.1,-1],['thzgk'],{focus:['thzgk']}),
  st('Pouch','Hangs behind the oesophagus and often to the left. The recurrent nerve is in the groove in front.','thzgp',['thzgc','lar','eso','tr','rln','lcca','thgl'],[1,.1,-.7],['thzgp','thzgk'],{hot:['rln'],ghost:['lcca','thgl']})]},
 {n:'Diaphragm: plication and hernias',d:'Nerves above, organs below',g:'op',s:[
  st('Phrenic branches','Forward, outward and back from where the nerve enters.','phbr',['dia','phr','ivc','eso','dta','hocv','hooe'],[-.35,1,.35],['dia'],{hide:[]}),
  st('Safe cut','Two to three centimetres in from the ribs. Tie the inferior phrenic artery on the left.','diac',['dia','phbr','ivc','eso','dta'],[-.05,1,.35],['dia'],{hot:['phbr']}),
  st('Plication','Pleats sewn across the slack dome. Liver or spleen lies straight below the needle.','thplc',['dia','phr','ivc','eso','spine'],[-.7,.75,.75],['thplc'],{plain:1,hide:[]}),
  st('Morgagni','Beside the sternum, nearly always on the right. Fat or colon comes up in front of the heart.','thmor',['dia','peri','ster','ccar','sea','ivc'],[-.55,.55,1],['thmor'],{plain:1,ghost:['ster','ccar'],hot:['sea']}),
  st('What comes through','Omentum in front, inside a sac. It looks like a fat pad beside the heart.','thmof',['dia','peri','ster','ccar','thmor','ribs'],[-.8,.25,1],['thmof'],{plain:1,ghost:['ster','ccar','ribs']}),
  st('Bochdalek','At the back and side, mostly on the left.','thboc',['dia','spine','dta','eso','ribs'],[.75,.7,.9],['thboc'],{plain:1,ghost:['ribs'],focus:['thboc','hooe']}),
  st('Contents at the back','Fat, then stomach or bowel, behind and beside the lung.','thbof',['dia','spine','dta','eso','ribs','thboc'],[1,.35,-.3],['thbof','thboc'],{plain:1,ghost:['ribs']})]},
 {n:'Lung volume reduction and bullae',d:'What to staple and what expands',g:'op',s:[
  st('Target','A strip from the front of the lobe over the apex and down the back. About 20 to 30% of the lung is taken in all.','thlvt',['thlvr','rml','rll','tr'],[-1,.25,.45],['thlvt','thlvr'],{}),
  st('Staple line','Each firing begins in the angle of the last.','thlvs',['thlvr','rml','rll','tr'],[-1,.45,.4],['thlvs','thlvr'],{}),
  st('What stays','The lobe keeps all its bronchi and fills less of the chest.','thlvr',['rml','rll','tr','thlvs'],[-1,.2,.5],['thlvr'],{plain:1}),
  st('Apical bulla','Air under a thin wall, pressing the lobe down. In type I the rest of the lung is nearly normal.','thbul',['thbur','rml','rll','tr'],[-.8,.45,.8],['thbul'],{ghost:['thbul'],focus:['thbul','thbur']}),
  st('The lung beneath','It fills the space once the bulla is gone.','thbur',['rml','rll','tr'],[-.8,.45,.8],['thbur'],{plain:1})]},
 {n:'Decortication and chest drains',d:'The right plane, then two tubes',g:'op',s:[
  st('Peel','The window shows visceral pleura. The plane is between the two.','thpel',['rll','rul','rml','tr'],[-1,.0,.1],['thpel'],{plain:1}),
  st('Structures under thick pleura','Phrenic nerve in front of the hilum, azygos and oesophagus behind it, subclavian vessels at the apex.','phr',['azy','eso','svc','rsa','scv2','rbcv','peri','dia','spine','rpa','rpai','rspv','ripv','rmb','bi','rulb','tr','vag'],[-1,.15,.1],['rpai','azy'],{hot:['azy','eso','rsa'],focus:['rpai','svc','rsa']}),
  st('Apical drain','Over a rib in the triangle of safety, up to the apex.','thdra',['ribs','spine','rul','rml','rll','ster','ccar'],[-.75,.15,1],['thdra'],{ghost:['ribs','rul','rml','rll','ster','ccar'],focus:['thdra','thlvt']}),
  st('Basal drain','Back along the diaphragm to the deepest point.','thdrb',['ribs','spine','dia','thdra','rul','rml','rll'],[-.9,.2,-.7],['thdrb'],{ghost:['ribs','rul','rml','rll'],focus:['thpel']})]},
 {n:'Fissures and lung hernias',d:'Surfaces between lobes, gaps in the wall',g:'var',s:[
  st('Right oblique fissure','Upper and middle lobes removed to show it.','thfio',['rll','tr','rmb','rulb','bi','rpa','rpai'],[-1,.45,.8],['thfio'],{}),
  st('Horizontal fissure','Often fused. Upper lobe removed.','thfih',['rml','rll','tr','rmb','rulb','bi','rpa','rpai','rspv'],[-.7,1,.7],['thfih'],{}),
  st('Left oblique fissure','Upper lobe removed. The artery runs on it.','thfil',['lll','tr','lmb','lulb','lpa','lpai','lspv'],[1,.45,.8],['thfil'],{}),
  st('Lung hernia','Above the first rib, or beside the sternum.','thlhn',['ribs','ccar','ster','clav','rul','rml','rll','sca','rsa'],[-.65,.35,1],['thlhn'],{plain:1,ghost:['clav']})]}
);
}
// ---- module vr
{
}
const HS={"Root enlargement compared": "Aortic valve and root", "Y-incision, step by step": "Aortic valve and root", "Ross procedure": "Aortic valve and root", "Root replacement": "Aortic valve and root", "Coronary bypass": "Coronaries", "Mitral repair": "Mitral and tricuspid", "Atrial fibrillation surgery": "Rhythm", "Bypass set-up": "Access and bypass", "Right upper lobectomy": "Lung", "Right middle lobectomy": "Lung", "Right lower lobectomy": "Lung", "Left upper lobectomy": "Lung", "Left lower lobectomy": "Lung", "Right S6 segmentectomy": "Lung", "Edge-to-edge mitral repair": "Mitral and tricuspid", "Konno, step by step": "Aortic valve and root", "Left main from the right sinus: repair": "Coronaries", "Thymectomy from the left": "Mediastinum", "Nodes along the recurrent nerves": "Mediastinum", "Right S10 segmentectomy, from behind": "Lung", "Left upper division, from behind": "Lung", "Single-ventricle palliation": "Congenital", "Needle routes": "Access and bypass", "Atrial septal defects": "Congenital", "Ventricular septal defects": "Congenital", "Coronary anomalies": "Coronaries", "Left main from the right sinus": "Coronaries", "Arch and aorta": "Aorta", "Venous variants": "Congenital", "Airway, lung and outflow": "Airway", "Vascular rings and slings": "Congenital", "More aortic anomalies": "Aorta", "Transposition and common trunk": "Congenital", "Pulmonary venous anomalies": "Congenital", "Coronary circulation": "Coronaries", "Aortic root and fibrous skeleton": "Aortic valve and root", "Around the mitral annulus": "Mitral and tricuspid", "Conduction system": "Rhythm", "Mediastinal nodal stations": "Mediastinum", "Nerves at risk": "Mediastinum", "Heart borders on a chest film": "General", "CT levels": "General", "Thoracic inlet": "Chest wall and pleura", "Diaphragm and lower oesophagus": "Oesophagus and diaphragm", "Arrhythmia circuits": "Rhythm", "Aortic root in layers": "Aortic valve and root", "Pericardial reflections": "Access and bypass", "Valve-sparing root: David": "Aortic valve and root", "Valve-sparing root: Yacoub, and Cabrol": "Aortic valve and root", "Aortic valve replacement": "Aortic valve and root", "Transcatheter aortic valve: what CT measures": "Aortic valve and root", "Obstructive cardiomyopathy and septal myectomy": "Aortic valve and root", "Cardiomyopathy: other causes of obstruction": "Aortic valve and root", "Root abscess: where it goes": "Aortic valve and root", "Rebuilding the root and curtain": "Aortic valve and root", "Mitral prolapse: triangular resection": "Mitral and tricuspid", "Mitral prolapse: sliding repair": "Mitral and tricuspid", "Calcified annulus and replacement": "Mitral and tricuspid", "Rheumatic mitral valve": "Mitral and tricuspid", "Ways into the left atrium": "Mitral and tricuspid", "Tricuspid annuloplasty": "Mitral and tricuspid", "Tricuspid leaflet patch": "Mitral and tricuspid", "Cox-Maze IV, line by line": "Rhythm", "Internal thoracic artery harvest": "Coronaries", "Coronary grafts: configurations": "Coronaries", "Off-pump exposure": "Coronaries", "Coronary targets and endarterectomy": "Coronaries", "Radial artery harvest": "Coronaries", "Saphenous vein harvest": "Coronaries", "Limited access: hemisternotomy": "Access and bypass", "Limited access: between the ribs": "Access and bypass", "Thoracoabdominal aorta": "Aorta", "Aorta to the groin": "Aorta", "Aortic zones 0 to 4": "Aorta", "Aortic zones 5 to 11": "Aorta", "Aortic dissection, root to iliacs": "Aorta", "Dissection in cross-section": "Aorta", "Naming a dissection": "Aorta", "Dissected root and malperfusion": "Aorta", "Type A repair: hemiarch and root": "Aorta", "Total arch and elephant trunk": "Aorta", "Arterial inflow and brain perfusion": "Aorta", "Thoracoabdominal aneurysm, extents I to V": "Aorta", "Thoracoabdominal repair": "Aorta", "Thoracoabdominal repair: sewing back the branches": "Aorta", "Blood supply of the spinal cord": "Aorta", "Isthmus rupture, haematoma and ulcer": "Aorta", "Atrioventricular septal defect: one valve": "Congenital", "Atrioventricular septal defect: inside the ventricles": "Congenital", "Rastelli types": "Congenital", "Partial and intermediate forms": "Congenital", "Conduction in atrioventricular septal defect": "Congenital", "Repair of complete AVSD: two patches": "Congenital", "Repair of complete AVSD: modified single patch": "Congenital", "Double outlet right ventricle: inside": "Congenital", "Double outlet right ventricle: where the hole points": "Congenital", "Repair of double outlet right ventricle": "Congenital", "Corrected transposition: the chambers": "Congenital", "Corrected transposition: septum, node and bundle": "Congenital", "Corrected transposition: the systemic valve": "Congenital", "Corrected transposition: closing the hole": "Congenital", "Double switch": "Congenital", "Mustard atrial switch": "Congenital", "Senning atrial switch": "Congenital", "Hypoplastic left heart": "Congenital", "Norwood operation": "Congenital", "Norwood: shunt or conduit": "Congenital", "Hybrid first stage, then Glenn and Fontan": "Congenital", "Coronary patterns in transposition": "Congenital", "Intramural coronary in transposition": "Congenital", "Arterial switch, step by step": "Congenital", "Switch with a loop behind": "Congenital", "Ebstein malformation": "Congenital", "Carpentier types of Ebstein malformation": "Congenital", "Cone repair": "Congenital", "Tetralogy of Fallot": "Congenital", "Tetralogy repair": "Congenital", "Pulmonary atresia and unifocalisation": "Congenital", "Coarctation and duct repair": "Congenital", "Interrupted arch, types A to C": "Congenital", "Sling and circumflex arch repair": "Congenital", "Supravalvar aortic stenosis": "Congenital", "Subaortic, mitral, atrial and sinus lesions": "Congenital", "Funnel chest": "Chest wall and pleura", "Flail chest": "Chest wall and pleura", "Muscle and omental flaps": "Chest wall and pleura", "Extended thymectomy": "Mediastinum", "Heart tube to finished heart": "Congenital", "How the atria divide": "Congenital", "How the ventricles and valves divide": "Congenital", "How the outflow tract divides": "Congenital", "What becomes of the aortic arches": "Congenital", "How the pulmonary veins form": "Congenital", "Blood flow before and after birth": "Congenital", "Septal rupture after infarction": "Heart failure and emergencies", "Papillary muscle rupture": "Heart failure and emergencies", "Free wall rupture and aneurysms": "Heart failure and emergencies", "Inside a false aneurysm": "Heart failure and emergencies", "Infarct exclusion, anterior": "Heart failure and emergencies", "Infarct exclusion, inferior": "Heart failure and emergencies", "Apical amputation": "Heart failure and emergencies", "Surgical ventricular restoration": "Heart failure and emergencies", "Donor cardiectomy": "Heart failure and emergencies", "Transplantation, bicaval": "Heart failure and emergencies", "Transplantation: last joins and other methods": "Heart failure and emergencies", "Left ventricular assist device": "Heart failure and emergencies", "Assist devices: joins, driveline, right side": "Heart failure and emergencies", "Total artificial heart": "Heart failure and emergencies", "ECMO cannulae": "Heart failure and emergencies", "Balloon, axial pump and venting": "Heart failure and emergencies", "Acute pulmonary embolectomy": "Heart failure and emergencies", "Pulmonary endarterectomy": "Heart failure and emergencies", "Levels of chronic thromboembolic disease": "Heart failure and emergencies", "Redo sternotomy": "Heart failure and emergencies", "Pericardiectomy": "Heart failure and emergencies", "Pericardial window and drain": "Heart failure and emergencies", "Resuscitative thoracotomy": "Heart failure and emergencies", "Cardiac wound beside a coronary artery": "Heart failure and emergencies", "Left atrial myxoma": "Heart failure and emergencies", "Subsegments: right upper lobe": "Lung", "Subsegments: right middle lobe": "Lung", "Subsegments: right lower lobe": "Lung", "Subsegments: left upper lobe": "Lung", "Subsegments: left lower lobe": "Lung", "Where each lobe drains": "Mediastinum", "Mediastinal node dissection": "Mediastinum", "One heartbeat": "General", "Electrical activation": "Rhythm", "Coronary dominance": "Coronaries", "How the left coronary divides": "Coronaries", "Anterior descending: length and doubles": "Coronaries", "Small arteries that matter": "Coronaries", "Bicuspid, unicuspid, quadricuspid": "Aortic valve and root", "Bicuspid valve: angle and bundle": "Aortic valve and root", "Aortic shapes with a bicuspid valve": "Aorta", "Where the bundle lies": "Rhythm", "Membranous septum: short and long": "Aortic valve and root", "Shapes of the left appendage": "Rhythm", "Pulmonary vein patterns": "Lung", "Papillary muscles and cords": "Mitral and tricuspid", "Bands, false tendons and clefts": "Mitral and tricuspid", "Remnants in the right atrium": "Mitral and tricuspid", "Patent foramen and septal pouches": "Congenital", "Coronary vein patterns": "Coronaries", "Brachiocephalic and thymic veins": "Mediastinum", "Internal thoracic artery patterns": "Coronaries", "Arch branches: more patterns": "Aorta", "Fat, age and position": "General", "Mirror-image heart": "General", "Muscle fibres of the left ventricle": "General", "Nerves and ganglia of the heart": "Rhythm", "Right S1 segmentectomy": "Lung", "Right S2 segmentectomy": "Lung", "Right S3 segmentectomy": "Lung", "Right S1+2 segmentectomy": "Lung", "Right S7+8 segmentectomy": "Lung", "Right S9 segmentectomy": "Lung", "Right basal segmentectomy": "Lung", "Left S1+2 segmentectomy": "Lung", "Left S3 segmentectomy": "Lung", "Lingulectomy": "Lung", "Left S6 segmentectomy": "Lung", "Left basal segmentectomy": "Lung", "Segmental branch variants": "Lung", "Right pneumonectomy": "Lung", "Left pneumonectomy": "Lung", "Intrapericardial control": "Lung", "Extrapleural pneumonectomy": "Lung", "Sleeve right upper lobectomy": "Lung", "Double sleeve left upper lobectomy": "Lung", "Covering a bronchial stump": "Lung", "Trachea and larynx": "Airway", "Tracheal resection": "Airway", "Carinal resection": "Airway", "Tracheostomy": "Airway", "Superior sulcus tumours": "Chest wall and pleura", "Thoracic outlet and first rib": "Chest wall and pleura", "Chest incisions and drains": "Chest wall and pleura", "Chest wall resection and rib plates": "Chest wall and pleura", "Thoracic sympathectomy": "Chest wall and pleura", "Lung transplantation": "Lung", "Reaching the mediastinal nodes": "Mediastinum", "Posterior and anterior mediastinal masses": "Mediastinum", "Oesophagus: relations and weak points": "Oesophagus and diaphragm", "Gastric tube": "Oesophagus and diaphragm", "Ivor Lewis oesophagectomy": "Oesophagus and diaphragm", "McKeown and transhiatal oesophagectomy": "Oesophagus and diaphragm", "Hiatus and fundoplication": "Oesophagus and diaphragm", "Pharyngeal pouch": "Oesophagus and diaphragm", "Diaphragm: plication and hernias": "Oesophagus and diaphragm", "Lung volume reduction and bullae": "Lung", "Decortication and chest drains": "Chest wall and pleura", "Fissures and lung hernias": "Chest wall and pleura"};for(const t of tours)t.h=t.h||HS[t.n];for(const t of tours)t.g=t.g||'tour';

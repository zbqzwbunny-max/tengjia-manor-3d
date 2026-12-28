// Only the loopback server knows the private album. No filenames or paths in exported plans.
const shots56={
 roadcorner:[8755,8754,918,920,921,922],pondcorner:[918,919,920,921,922],channelview:[919,918,917,921],annexside:[2822,2823,2824,8755],
 reception:[908,913,911,915],ladiesWC:[805,806,804],publicWC:[800,799,798,801,802,803,804,805,806,807],privateWC:[789,790,791,792,793,794],
 iceRoom:[864,865,866],coldRoom:[870,868,867,876],washStation:[862,863,867,868,876],
 inside:[795,811,844,859,890,946,922],fishbridge:[917,918,919,920,921,922,923],
 bridgewalk:[922,915,916,917,923],arrivalhall:[906,907,908,909,910,911,912,913,914,915],
 ink4:[715,704,714],suite4door:[716,706,707,718],lounge1:[779,774,780],
 green71:[768,769,765],rafters71:[771,787,766,773],
 dining:[767,770,764,765,766,768,769,762,763,855,902,927,928],
 windowPiers:[772,771,773,904],
 sidehall:[904,903,905,906,907],privatelane:[717,718,719,720,721,722,723,724,725,726,727,753,754,755,756,760,924,925,926],
 hearth2:[758,759,757],hearth3:[744,743,747,749],landscape4:[711,705,708,716],
 private4:[715,716,704,705,706,707,708,709,710,711,712,713,714,718],
 private3:[742,743,744,745,746,747,748,749,750,751,752,728,729,730,731,732,733,734,735,736,737,738,739,740,741],
 private2:[758,757,759,756,760],
 gate1:[797,795,809],gate2:[796,901,826,761],gate3:[854,900,796,833,899,897,896],
 gate4:[856,895,854],gate5:[857,858,856],gateInside:[826,833,825,761],gateRow:[796,810,854,856],
 passageWest:[795,901,797,808],passageEast:[854,856,896,897,898,899],passageEnd:[857,858,859],
 corridor:[795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,854,856,896,897,898,899,900,901],
 hallSteel:[817,831,848],hallRoof:[817,812,814,815,945],hallSpan:[831,828,847,848],hallMain:[852,853,828,834],
 hallStep:[841,835,842,846,850],hallRed:[815,816,945],hallWall:[818,819,824,820],
 hallDivide:[944,821,843,848],hallTable:[822,829,832,844],hallBack:[843,844,845,848],
 banquet:[828,830,834,835,836,837,838,839,840,841,842,846,847,848,849,850,851,852,853,702,703,829,831,832,833],
 reversehall:[815,816,811,812,813,814,817,818,819,820,821,822,823,824,825,826,827,843,844,845,944,945],
 pantryview:[857,858,859,860,893,894,895],
 kitchen:[875,861,862,863,864,865,866,867,868,869,870,871,872,873,874,876,877,878,879,880,881,882],
 washprep:[867,868,872,873,874,883,884,885,886,887,888],
 serviceexit:[889,890,891,892,929,930],riverEave:[930,929,931,890],riverside:[891,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943],
 stageexit:[946,947,948,945,944],stageoutside:[947,946,948,949,950],
 woodbay:[773,771,772,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794],
 mainentry:[901,854,761,762,902,903,924,925,926,927,928]
}
function comparePhoto56(){
 if(location.protocol!=='http:'||!['localhost','127.0.0.1'].includes(location.hostname))return
 const button=document.createElement('button'),panel=document.createElement('aside')
 button.textContent='实景 P';button.type='button';button.id='compare56';button.setAttribute('aria-expanded','false')
 panel.id='ref56';panel.hidden=true
 panel.innerHTML='<select aria-label="实景照片分组"></select><img alt="当前区域实景"><div><button aria-label="上一张">‹</button><span></span><button aria-label="下一张">›</button><button aria-label="关闭实景">×</button></div>'
 $('head50').append(button);$('indoorTools50').append(panel)
 let cur=0,list=[],key=''
 const img=panel.querySelector('img'),label=panel.querySelector('span')
 // Resolve these five daylight shots from the loopback album only. Never execute album.js.
 let daylight63
 const daylightPhoto63=async n=>{
  if(!daylight63)daylight63=fetch('/album.js').then(res=>res.text()).then(text=>{
   const rows=JSON.parse(text.replace(/^window\.album=/,''))
   const result={}
   for(const [file,path] of rows){
    const id=path.match(/\/IMG_(875[45]|282[234])(?:\(1\))?\.jpg$/i)?.[1]
    if(id&&/^[a-f0-9]{64}\.jpg$/.test(file))result[id]='/photos/'+file
   }
   return result
  })
  return (await daylight63)[n]
 }
 // Preserve album browsing from the E drive without relying on the order of files.
 const choose=panel.querySelector('select')
 choose.add(new Option('跟随当前视角','auto'))
 for(const [id,[label]] of Object.entries(rooms50))if(shots56[id])choose.add(new Option(label,id))
 choose.add(new Option('全部本机相片','album'))
 let album64
 const all64=()=>album64??=fetch('/album.js').then(r=>r.text()).then(s=>
  JSON.parse(s.replace(/^window[.]album=/,'')).filter(([file])=>/^[a-f0-9]{64}[.]jpg$/.test(file)).map(([file])=>'/photos/'+file))
 let request63=0
 const show=async(open,delta=0)=>{
  const ticket=++request63
  panel.hidden=!open;button.setAttribute('aria-expanded',String(open))
  if(!open)return
  if(key!==room50){key=room50;cur=0;choose.value='auto'}
  const id=choose.value==='auto'?key:choose.value
  list=id==='album'?await all64().catch(()=>[]):shots56[id]||[]
  if(ticket!==request63)return
  if(id==='album'&&!list.length){img.hidden=true;label.textContent='未连接本机相册';return}
  if(!list.length){show(false);return}
  cur=(cur+delta+list.length)%list.length
  const n=String(list[cur]).padStart(4,'0')
  label.textContent=(id==='gate4'?'邻段参考 ':'实景 ')+n+' · '+(cur+1)+' / '+list.length
  img.hidden=false
  img.onerror=()=>{img.hidden=true;label.textContent='未连接本机相册'}
  if(id==='album'){
   label.textContent='本机相片 · '+(cur+1)+' / '+list.length
   img.src=list[cur];return
  }
  if(Number(n)>950){
   img.hidden=true
   const src=await daylightPhoto63(n).catch(()=>null)
   if(ticket!==request63)return
   if(!src){img.onerror();return}
   img.hidden=false;img.src=src
  }else img.src='/reference56/'+n+'.jpg'
 }
 const [prev,next,close]=panel.querySelectorAll('button')
 choose.onchange=()=>{cur=0;show(true)}
 button.onclick=()=>show(panel.hidden)
 prev.onclick=()=>show(true,-1);next.onclick=()=>show(true,1);close.onclick=()=>show(false)
 $('select50').addEventListener('change',()=>show(!panel.hidden))
 const watch=new MutationObserver(()=>{if(!room50)show(false);else if(room50!==key&&!panel.hidden)show(true)})
 watch.observe($('note50'),{childList:true})
 $('home50').addEventListener('click',()=>show(false))
 addEventListener('keydown',e=>{
  if(!room50||motionBlocked()||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return
  if(e.code==='KeyP')show(panel.hidden)
  else if(!panel.hidden&&['BracketLeft','BracketRight'].includes(e.code))show(true,e.code==='BracketLeft'?-1:1)
  else return
  e.preventDefault()
 })
}

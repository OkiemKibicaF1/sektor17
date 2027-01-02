let capture=null,recordTarget=null,soundStream=null
function finishVideo(){
 if(!capture)return
 if(capture.state!=='inactive')capture.stop()
}
function startVideo(oneLap=false){
 if(capture){finishVideo();return}
 try{
 if(!window.MediaRecorder||!ac||!HTMLCanvasElement.prototype.captureStream)throw Error('capture')
 let surface=document.createElement('canvas'),scale=min(1,1920/$('view').width,1080/$('view').height)
 surface.width=2*floor($('view').width*scale/2);surface.height=2*floor($('view').height*scale/2)
 let ctx=surface.getContext('2d',{alpha:false})
 const stream=surface.captureStream(60)
 if(!soundStream){soundStream=ac.createMediaStreamDestination();ac.outputBus.connect(soundStream)}
 stream.addTrack(soundStream.stream.getAudioTracks()[0].clone())
 let type=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))
 if(!type)throw Error('webm')
 const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:15000000,audioBitsPerSecond:192000}),chunks=[]
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{
  stream.getTracks().forEach(x=>x.stop())
  if(chunks.length){
   const url=URL.createObjectURL(new Blob(chunks,{type:'video/webm'})),a=document.createElement('a')
   a.href=url;a.download='Sektor17-'+place+'-'+Date.now()+'.webm';a.click();setTimeout(()=>URL.revokeObjectURL(url),120000)
  }
  capture=recordTarget=null;$('rec').hidden=true
 }
 rec.onerror=()=>{finishVideo();say('Błąd zapisu wideo')}
 rec.start(1000)
 capture=rec;recordTarget={ctx,surface,oneLap};$('rec').hidden=false
 }catch(e){say('Nagrywanie niedostępne • użyj Win + Alt + R',4);console.warn(e)}
}
function drawVideo(){
 if(!recordTarget||capture.state!=='recording')return
 let {ctx,surface,oneLap}=recordTarget
 for(let id of ['view','hud'])ctx.drawImage($(id),0,0,surface.width,surface.height)
 if(oneLap&&car.lap>=2&&car.time>2.1){recordTarget.oneLap=false;let r=capture;setTimeout(()=>{if(capture===r)finishVideo()},350)}
}

const stages=["Learn","Apply","Compare","Reflect"];
function stageFor(step){
 if(step==="Study overview")return 0;
 if(step.startsWith("Independent"))return 2;
 if(step.startsWith("Receipt")||step==="Lesson 1 complete")return 3;
 if(step==="Reflection"||step==="Complete")return 4;
 return 1;
}
function renderProgress(step){
 const current=stageFor(step);const nav=heard("progress");
 nav.innerHTML='<span>'+ (current?'Stage '+current+' of 4 · '+stages[current-1]:'Your four-stage study')+'</span><ol>'+
 stages.map((name,i)=>'<li'+(i+1===current?' aria-current="step"':'')+'>'+ (i+1)+'. '+name+'</li>').join('')+'</ol>';
}

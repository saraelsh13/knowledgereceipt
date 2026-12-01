function postQuestions(){
 heard("post").innerHTML=scale("fairness","After seeing both versions, which represented your effort fairly?",[["both","Both showed my effort fairly"],["preselected","The portal-preselected version was fairer"],["student-selected","The student-selected version was fairer"],["neither","Neither was fair"]],false)+
 scale("wouldSend","Which version would you actually share with an instructor?",[["preselected","Portal-preselected"],["student-selected","Student-selected"],["neither","Neither"]],false)+textInput("why","Why would you make that choice?",true);
}
function sessionExport(){
 const baseline=state.baseline||{};
 return {version:state.version,participantId:state.sessionId,timestamp:state.timestamp,sampleSession:state.mode==="presentation_sample",orderSource:state.orderSource,
 receiptOrderFirst:state.order[0],receiptOrderSecond:state.order[1],
 stage1:{explanation:state.firstExplanation,revision:state.finalExplanation,helpOpened:!!state.helpLog.length,helpOpenedTime:state.helpLog[0]?.at||null,assistantInteraction:state.helpLog,preReceiptEffort:baseline.effort??null,preReceiptAIContribution:baseline.ai??null,preReceiptNote:baseline.note??null,mentalDemand:baseline.mentalDemand??null},
 stage2:{clinicExplanation:state.openClinicResponse,unaided:true,structured:state.structured,assessment:state.assessment},
 reasoningMove:{name:moveName,proposed:state.initialAttribution,reviewed:state.attribution},stage3:state.encounters,comparison:state.comparison,stage4Reflection:state.reflection,events:state.events};
}
function finishStudy(){
 const appeals=state.encounters.flatMap(c=>Object.entries(c.appeals).filter(([,a])=>a.category&&a.category!=="skip").map(([id,a])=>'<li>'+conditionNames[c.condition]+' · '+fieldNames[id]+': '+safe(a.category)+'</li>'));
 page("Complete",'The "Understanding" Receipt','<p class="kicker">'+(state.mode==="presentation_sample"?'Fictional sample':'Lesson 1 complete')+'</p>'+
 '<h2>Why this receipt exists</h2><p>Two students can open the same explanation and earn the same score. One might be checking an idea and the other might be developing it. This study asks who gets to describe that effort and which parts an instructor should see.</p>'+
 privateReceipt()+'<h2>Your two simulated instructor receipts</h2><div class="grid">'+state.encounters.map(c=>'<section class="receipt"><h3>'+conditionNames[c.condition]+'</h3>'+visibleFields(c.released)+'</section>').join('')+'</div>'+
 (appeals.length?'<h2>Your reasons for contesting</h2><ul>'+appeals.join('')+'</ul>':'')+
 '<p>Your optional download includes private drafts, ratings, field notes and reflections as well as both simulated receipts. Only share the file if you intend to share that full record.</p><div class="row"><button id="download">Download private session JSON</button><button id="restart" class="secondary">Start over</button></div>');
 heard("download").onclick=()=>{const a=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(sessionExport(),null,2)],{type:"application/json"}));a.href=url;a.download="understanding-receipt-"+state.sessionId+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 heard("restart").onclick=()=>location.reload();
}

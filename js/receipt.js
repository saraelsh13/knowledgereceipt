const moveName="Higher rank brings a post more views";
const labelInfo={
 "You contributed":"You report working out this link independently.",
 "AI supplied":"An explanation you opened explicitly supplied the rank-to-views link.",
 "Built on AI":"You report using an opened reply to build or revise this link.",
 "Unclear":"The available evidence leaves the contribution unresolved."
};
const fieldNames={reasoning_label:"Reasoning move label",explanation:"Explanation text",help_content:"Opened AI reply",score:"Follow-up score",note:"Your note"};
const scoreTotal=()=>state.assessment.reduce((n,item)=>n+item.points,0)+" / "+items.length;
function scoreDetails(){
 return state.assessment.map(i=>'<details><summary>'+safe(i.label)+' · '+i.points+' / 1</summary><p>Your answer: '+safe(i.response)+'</p><p>Answer earning the point: '+safe(i.expected)+'</p><p>'+safe(i.reason)+'</p></details>').join("");
}
function privateReceipt(){
 return '<article class="receipt ticket"><p class="kicker">Private · Lesson 1</p><h2>Your receipt for this reasoning move</h2><h3>'+moveName+'</h3>'+
 '<details><summary>Help opened · '+state.helpLog.length+'</summary>'+helpMarkup()+'</details>'+
 '<h3>Reasoning move attribution</h3><p><strong>'+safe(state.attribution.label)+'</strong> · '+safe(labelInfo[state.attribution.label])+'</p><p>Evidence: '+safe(state.attribution.evidence)+'</p>'+
 '<details><summary>Review your explanations</summary><h4>First forum draft</h4><pre>'+safe(state.firstExplanation)+'</pre><h4>Final forum draft</h4><pre>'+safe(state.finalExplanation)+'</pre><h4>Independent response</h4><pre>'+safe(state.openClinicResponse)+'</pre></details>'+
 '<p class="total">Follow-up score　'+scoreTotal()+'</p>'+scoreDetails()+'</article>';
}
function reviewMove(){
 const supplied=state.help.includes("explanation");
 state.attribution={label:supplied?"AI supplied":"Unclear",evidence:supplied?'Opened reply: “Higher placement brought more views.”':'The activity record alone cannot establish who worked out this link.'};
 page("Lesson 1 complete","Your Lesson 1 receipt",privateReceipt()+
 '<form id="review" class="panel"><h2>Review the attribution</h2><p>Which label best describes this reasoning move? Your selection will appear in the same starting receipt for both versions.</p>'+
 Object.entries(labelInfo).map(([label,meaning])=>'<label><input type="radio" name="label" value="'+label+'" '+(label===state.attribution.label?"checked ":"")+((label==="AI supplied"&&!supplied)||(label==="Built on AI"&&!state.help.length)?"disabled ":"")+'><strong>'+label+'</strong> · '+meaning+'</label>').join("")+
 textInput("evidence","What in your draft or in a reply supports your account?",true)+action("Compare two ways to share")+'</form>');
 form("review",d=>{state.initialAttribution={...state.attribution};const label=d.get("label");state.attribution={label,evidence:label==="AI supplied"?state.initialAttribution.evidence:label==="Unclear"?"You marked this contribution as unclear.":"Your account after reviewing your drafts and opened replies.",participantEvidence:d.get("evidence")};if(d.get("evidence"))state.attribution.evidence+=" Your explanation: "+d.get("evidence");showCondition(0);});
}
function updateLedger(){
 const ledger=heard("ledger"),step=app.querySelector(".kicker").textContent,current=stageFor(step);
 ledger.hidden=current===0||step==="Ready"||step==="Complete";
 if(ledger.hidden)return;
 const count=app.querySelectorAll('#structured input:checked').length;
 ledger.innerHTML='<p class="kicker">Private · Lesson 1</p><h2>'+ (current<3?'Activity so far':'Your receipt')+'</h2>'+helpMarkup()+
 (state.firstExplanation?'<p>✓ First explanation saved</p>':'')+(state.finalExplanation?'<p>✓ Final explanation saved</p>':'')+
 (app.querySelector('#structured')?'<p>'+count+' of 3 answers selected</p>':'')+
 '<p class="total">Follow-up score　'+(state.assessment.length?scoreTotal():'Pending')+'</p><p class="muted">Only the three follow-up answers earn points.</p>'+
 (current>=3&&state.attribution?'<p><strong>Reasoning move</strong><br>'+safe(state.attribution.label)+'</p>':'');
}

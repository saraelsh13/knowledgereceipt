const conditionNames={preselected:"Portal-preselected","student-selected":"Student-selected"};
function originalFields(){
 const values={reasoning_label:state.attribution.label,explanation:state.finalExplanation,score:scoreTotal(),note:""};
 if(state.helpLog.length)values.help_content=state.helpLog.map(h=>h.reply).join("\n\n");
 return values;
}
function snapshot(draft){
 return Object.fromEntries(Object.entries(draft).filter(([,f])=>f.checked&&f.value.trim()).map(([id,f])=>[id,{value:f.value,note:f.note,flag:f.flag}]));
}
function visibleFields(fields){
 return Object.entries(fields).map(([id,f])=>'<div class="line"><strong>'+fieldNames[id]+'</strong><p>'+safe(f.value)+'</p>'+
 (f.note?'<p>Field note: '+safe(f.note)+'</p>':'')+(f.flag?'<p><strong>Contested</strong> · '+safe(f.flag.reason)+(f.flag.detail?' · '+safe(f.flag.detail):'')+'</p>':'')+'</div>').join('')||'<p>No fields visible.</p>';
}
function showCondition(index){
 const condition=state.order[index],preset=condition==="preselected";
 const draft=Object.fromEntries(Object.entries(originalFields()).map(([id,value])=>[id,{checked:preset,value,note:"",flag:null}]));
 const initial=structuredClone(draft);
 page("Receipt comparison","Version "+(index+1)+" of 2 · "+conditionNames[condition],
 '<p>'+(preset?'The portal recommends these fields and has selected them for you.':'The portal starts with every field unselected. Choose what you want to show.')+
 ' Both versions let you edit, add a note, contest a field, or keep everything private.</p><details><summary>Review your private receipt</summary>'+privateReceipt()+'</details>'+
 '<section class="receipt"><h2>Your sharing choices</h2><p>Check the fields to include. A blank note has no content to share. A field note or contest flag follows its field only if you share it.</p><div id="fields"></div></section>'+
 '<section class="panel"><h2>What the instructor could see</h2><p class="muted">Private preview. Your choice applies only to a simulated instructor.</p><div id="preview"></div></section>'+
 '<div class="row"><button id="share">Share with instructor</button><button class="secondary" id="private">Keep private</button></div><dialog id="field-dialog" aria-labelledby="dialog-title"></dialog>');
 function draw(){
  heard("fields").innerHTML=Object.entries(draft).map(([id,f])=>'<div class="line"><label><input data-field="'+id+'" type="checkbox" '+(f.checked?'checked':'')+'> <strong>'+fieldNames[id]+'</strong></label><pre>'+safe(f.value||'No note written')+'</pre>'+
  (f.note?'<p>Field note: '+safe(f.note)+'</p>':'')+(f.flag?'<p>Contested · '+safe(f.flag.reason)+(f.flag.detail?' · '+safe(f.flag.detail):'')+'</p>':'')+
  ['Edit','Add note',f.flag?'Review contest':'Contest'].map(a=>'<button class="secondary small" data-id="'+id+'" data-action="'+a+'">'+a+'</button>').join(' ')+'</div>').join('');
  refreshPreview();
 }
 function refreshPreview(){heard("preview").innerHTML=visibleFields(snapshot(draft));heard("share").disabled=!Object.keys(snapshot(draft)).length;}
 heard("fields").onchange=e=>{const id=e.target.dataset.field;if(!id)return;draft[id].checked=e.target.checked;log("field_selected",{condition,id,checked:e.target.checked});refreshPreview();};
 heard("fields").onclick=e=>{const {id,action}=e.target.dataset;if(id&&action)editField(id,action,draft[id],condition,()=>{draw();heard("fields").querySelector('[data-id="'+id+'"]').focus();});};
 log("condition_entered",{condition,position:index+1,initialFields:Object.keys(draft).filter(id=>draft[id].checked)});draw();
 function decide(authorized){
  const selected=Object.keys(draft).filter(k=>draft[k].checked),released=authorized?snapshot(draft):{};
  const record={condition,position:index+1,initial,draft:structuredClone(draft),fieldsSelected:selected,fieldsShared:Object.keys(released),fieldsContested:Object.keys(draft).filter(k=>draft[k].flag),authorized,released,appeals:{}};
  state.encounters.push(record);log("choice_saved",{condition,authorized,selected,released:Object.keys(released)});
  page("Receipt comparison","Your choice is saved",'<section class="receipt"><h2>'+conditionNames[condition]+' · Simulated instructor view</h2>'+visibleFields(released)+'</section><button id="next">'+(index?'Reflect on both receipts':'Try the second version')+'</button>');
  heard("next").onclick=()=>index?reflect():showCondition(1);
 }
 heard("share").onclick=()=>decide(true);heard("private").onclick=()=>decide(false);
}

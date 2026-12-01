function editField(id,action,field,condition,onSave){
 const dialog=heard("field-dialog"),isFlag=action==="Contest"||action==="Review contest",isEdit=action==="Edit";
 const reasons=["I did the reasoning the receipt attributes to AI","AI contributed more than this shows","The portal should not decide this","Showing this would be unfair","Other"];
 let body;
 if(isFlag){
  body='<label for="reason">Why do you contest this field?</label><select id="reason" name="reason">'+reasons.map(s=>'<option '+(field.flag?.reason===s?'selected':'')+'>'+s+'</option>').join('')+'</select>'+textInput("detail","Explain in your own words",true);
 }else if(isEdit&&id==="reasoning_label"){
  body='<label for="edit-value">Your label</label><select id="edit-value" name="value">'+Object.keys(labelInfo).map(s=>'<option '+(s===field.value?'selected':'')+'>'+s+'</option>').join('')+'</select>';
 }else{
  body=textInput("value",isEdit?'Your version of '+fieldNames[id].toLowerCase():'What should someone know about this field?',true);
 }
 dialog.innerHTML='<h2 id="dialog-title">'+(isFlag?'Contest':action)+' · '+fieldNames[id]+'</h2><form>'+body+
 '<p class="muted">Changes apply to this version. Your original private record stays available.</p><div class="row"><button>Save</button><button type="button" id="cancel" class="secondary">Cancel</button>'+
 (isFlag&&field.flag?'<button type="button" id="clear" class="secondary">Withdraw contest</button>':'')+'</div></form>';
 if(isFlag)heard("detail").value=field.flag?.detail||"";
 else if(heard("value"))heard("value").value=isEdit?field.value:field.note;
 heard("cancel").onclick=()=>dialog.close();
 function save(change){log("field_changed",{condition,id,action:change,field:structuredClone(field)});dialog.close();onSave();}
 if(heard("clear"))heard("clear").onclick=()=>{field.flag=null;save("withdraw_contest");};
 dialog.querySelector("form").onsubmit=e=>{
  e.preventDefault();const d=new FormData(e.currentTarget);
  if(isFlag){const detail=d.get("detail").trim();if(d.get("reason")==="Other"&&!detail){heard("detail").setCustomValidity("Describe your other reason.");heard("detail").reportValidity();heard("detail").oninput=()=>heard("detail").setCustomValidity("");return;}field.flag={reason:d.get("reason"),detail};}
  else if(isEdit)field.value=d.get("value").trim();
  else field.note=d.get("value").trim();
  save(isFlag?'contest':isEdit?'edit':'note');
 };
 dialog.showModal();
}

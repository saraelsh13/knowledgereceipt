function choiceSummary(c){
 const names=keys=>keys.map(id=>fieldNames[id]).join(', ')||'None';
 return '<section class="receipt"><h3>Version '+c.position+' · '+conditionNames[c.condition]+'</h3><p>Selected ('+c.fieldsSelected.length+'): '+names(c.fieldsSelected)+'</p><p>Shared ('+c.fieldsShared.length+'): '+names(c.fieldsShared)+'</p><p>Contested: '+names(c.fieldsContested)+'</p></section>';
}
function reflect(){
 const [a,b]=state.encounters,as=new Set(a.fieldsSelected),bs=new Set(b.fieldsSelected);
 const changed=Array.from(new Set([...as,...bs])).filter(id=>as.has(id)!==bs.has(id));
 const released=new Set(a.fieldsShared),second=new Set(b.fieldsShared);
 state.comparison={changedSelections:changed,numberChanged:changed.length,changedReleases:[...new Set([...released,...second])].filter(id=>released.has(id)!==second.has(id))};
 const target=[...a.fieldsContested,...b.fieldsContested][0]||"reasoning_label";
 page("Reflection","Reflect on your receipt choices",'<div class="grid">'+[a,b].map(choiceSummary).join('')+'</div><form id="reflect">'+
 '<p>'+ (changed.length?'Different selections: '+changed.map(k=>fieldNames[k]).join(', ')+'.':'You selected the same fields in both versions.')+'</p>'+
 textInput("receiptComparison","What explains the choices you made in each version?",true)+
 textInput("learningAccount","Think back to the forum. Which reasoning move did you check, delegate, or work out yourself? What made you move on?",true)+
 '<label for="focus">Which field are you evaluating?</label><select id="focus" name="focus">'+Object.keys(originalFields()).map(id=>'<option value="'+id+'">'+fieldNames[id]+'</option>').join('')+'</select>'+
 scale("effortAccuracy","How accurately did that field represent your effort?",[["accurate","Accurately"],["somewhat","Somewhat accurately"],["understates","It understated my effort"],["overstates","It overstated my effort"],["unsure","I’m unsure"]],false)+
 textInput("institutionalMisunderstanding","What, if anything, might an instructor misunderstand?",true)+
 textInput("alternativeRepresentation","What would you want the receipt to show instead for “"+fieldNames[target]+"”?",true)+
 '<div id="post"></div>'+state.encounters.map(appealQuestions).join('')+action("Finish and view my receipts")+'</form>');
 heard("focus").value=target;postQuestions();
 form("reflect",d=>{state.reflection=Object.fromEntries(["receiptComparison","learningAccount","focus","effortAccuracy","institutionalMisunderstanding","alternativeRepresentation","fairness","wouldSend","why"].map(k=>[k,d.get(k)||null]));state.reflection.alternativeField=target;saveAppeals(d);log("reflection_completed");finishStudy();});
}

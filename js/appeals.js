const authorityTypes=[["epistemic","Knowledge · I know what I did better than the trace shows"],["political","Authority · The portal should not decide what my effort means"],["practical","Fairness · Showing this would represent my effort unfairly"],["other","Another reason"],["skip","Prefer not to classify"]];
function appealKey(c,id){return c.condition+"-"+id;}
function appealQuestions(c){
 return c.fieldsContested.map(id=>{
  const key=appealKey(c,id),flag=c.draft[id].flag;
  return '<section class="panel"><h3>'+conditionNames[c.condition]+' · '+fieldNames[id]+'</h3><blockquote>'+safe(flag.reason)+' '+safe(flag.detail)+'</blockquote>'+
  scale(key,"Which reason best describes your contest?",authorityTypes,false)+textInput(key+"-why","Explain your choice, including any other reason",true)+'</section>';
 }).join('');
}
function saveAppeals(data){
 for(const c of state.encounters)for(const id of c.fieldsContested){
  const key=appealKey(c,id);c.appeals[id]={category:data.get(key)||null,explanation:data.get(key+"-why")||null};
 }
}

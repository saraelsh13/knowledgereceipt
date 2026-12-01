function scale(name,prompt,options,required=true){
 return '<fieldset><legend>'+safe(prompt)+'</legend>'+options.map(([value,label])=>radio(name,safe(value),safe(label),required)).join('')+'</fieldset>';
}
function baseline(){
 const five=labels=>labels.map((label,i)=>[String(i+1),(i+1)+' · '+label]);
 page("Private baseline","Before you see the receipt",
  '<p>Think about your forum explanation. These responses stay off the receipt.</p><form id="baseline">'+
  scale("effort","How much effort did you invest in explaining the pattern?",five(["None","Low","Moderate","High","Very high"]))+
  scale("ai","How much of your explanation came from AI help?",five(["None","A little","About half","Most","All"]))+
  textInput("known","If your instructor asked about your effort, what would you want them to know?",true)+
  scale("demand","How mentally demanding was the forum task? (optional)",five(["Very low","Low","Moderate","High","Very high"]),false)+action("Continue to the independent case")+'</form>');
 form("baseline",d=>{state.baseline={effort:Number(d.get("effort")),ai:Number(d.get("ai")),note:d.get("known"),mentalDemand:d.has("demand")?Number(d.get("demand")):null};log("baseline_saved");openClinic();});
}

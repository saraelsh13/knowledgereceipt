function recordHelp(id){
 if(state.help.includes(id))return;
 const h={id,label:aids[id].label,reply:aids[id].reply,at:new Date().toISOString()};state.help.push(id);state.helpLog.push(h);log("help_opened",h);
}
function helpMarkup(){
 return state.helpLog.length?'<h3>Help opened</h3>'+state.helpLog.map(h=>'<details><summary>'+safe(h.label)+' · '+safe(new Date(h.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))+'</summary><blockquote>'+safe(h.reply)+'</blockquote></details>').join(''):'<p>No help opened.</p>';
}

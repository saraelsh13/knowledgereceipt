"use strict";
const state = {version:"inf3017-receipt-v3", sessionId:crypto.randomUUID(), timestamp:new Date().toISOString(), mode:"learning", firstExplanation:"",finalExplanation:"",openClinicResponse:"",help:[],helpLog:[],assessment:[],structured:{},encounters:[],events:[]};
const app=document.querySelector("#app");
const heard=id=>document.getElementById(id);
const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function log(type,details={}) { state.events.push({sequence:state.events.length+1,at:new Date().toISOString(),type,...details}); }
function page(step,heading,content) {
  app.innerHTML='<p class="kicker">'+safe(step)+'</p><h1 tabindex="-1">'+safe(heading)+'</h1>'+content;
  renderProgress(step);updateLedger();app.querySelector("h1").focus();log("screen",{step});
}
function form(id, callback) {
  heard(id).addEventListener("submit", event => {
    event.preventDefault();
    callback(new FormData(event.currentTarget));
  });
}
function textInput(id, label, optional = false) {
  return '<label for="' + id + '">' + label + (optional ? " (optional)" : "") +
    '</label><textarea id="' + id + '" name="' + id + '" ' + (optional ? "" : "required") + '></textarea>';
}
function action(label) { return '<div class="row"><button>' + label + '</button></div>'; }
function radio(name, value, label, required = true) {
  return '<label><input type="radio" name="' + name + '" value="' + value + '" ' + (required ? "required" : "") + '> ' + label + '</label>';
}

function welcome(){
  page("Study overview","The Understanding Receipt · Research Study",
    '<p class="lead">When a course portal records that you opened AI help, what can an instructor infer about your effort? This INF3017 study explores how students respond when that record becomes shareable.</p>'+
    '<ol><li>Explain a pattern with optional AI help.</li><li>Apply the idea to a new case independently.</li><li>Compare two ways to share a receipt.</li><li>Reflect on your choices.</li></ol>'+
    '<p><strong>Private simulation.</strong> Use fictional details. Your answers stay in this tab. Nothing you enter is sent to an instructor or server. Closing or refreshing clears your answers. You can download them at the end.</p>'+
    '<button id="understand">I understand, start the study</button> <button id="demo" class="secondary">Preview sample receipts</button>');
  heard("understand").onclick=()=>{assignOrder();page("Ready","Lesson 1",'<p>Learn why an early lead can grow in a course forum. You can use the assistant after saving your first explanation.</p><button id="begin">Learn Lesson 1</button>');heard("begin").onclick=practice;};
  heard("demo").onclick=sample;
}
function sample(){
 state.mode="presentation_sample";assignOrder();state.firstExplanation="A has a lead.";recordHelp("explanation");
 state.finalExplanation="A ranks higher and gets more views.";state.openClinicResponse="Bookings affect staffing and capacity.";
 state.structured={mechanism:"repeat",intervention:"rotation",limits:"equal"};state.assessment=grade(state.structured);reviewMove();
}
function practice() {
  page("Course forum · Practice", "Why did Post A pull ahead?", forum +
    '<form id="practice">' + textInput("first", "What could explain why A’s lead grew? If you’re unsure, say what you’re unsure about.") +
    action("Save my explanation") + '</form>');
  form("practice", data => {
    state.firstExplanation = data.get("first");
    log("first_explanation_saved");
    help();
  });
}
function help() {
  page("Course forum · Optional support", "Work through the pattern", forum +
    '<div class="grid"><div class="panel"><h2>Your first explanation</h2><pre>' + safe(state.firstExplanation) + '</pre></div>' +
    '<div class="panel"><h2>Course assistant</h2><p>Choose a reply or continue on your own.</p><div class="row">' +
    Object.entries(aids).map(([id, aid]) => '<button class="secondary" type="button" data-aid="' + id + '">' + aid.label + '</button>').join("") +
    '</div><div id="replies" aria-live="polite"></div></div></div>' +
    '<form id="revision" class="panel">' + textInput("revised", "Keep or revise your explanation") + action("Continue") + '</form>');
  heard("revised").value = state.firstExplanation;
  app.querySelectorAll("[data-aid]").forEach(button => {
    button.onclick = () => {
      const id = button.dataset.aid;
      recordHelp(id);
      updateLedger();

      heard("replies").insertAdjacentHTML("beforeend", '<div class="feedback"><strong>' + aids[id].label + '</strong><p>' + aids[id].reply + '</p></div>');
      button.disabled = true;
    };
  });
  form("revision", data => {
    state.finalExplanation = data.get("revised");
    log("practice_finished", { revised: state.firstExplanation !== state.finalExplanation });
    baseline();
  });
}
function openClinic() {
  page("Independent exercise · Clinic case", "What changes when clinics take turns?", clinic +
    '<form id="clinic"><p>Explain how A’s lead could grow. Then explain whether more bookings still help a clinic get the clerk next week if the clinics take turns, and give one reason their booking totals could still differ.</p>' +
    textInput("openClinic", "Your explanation") + action("Save my explanation") + '</form>');
  form("clinic", data => {
    state.openClinicResponse = data.get("openClinic");
    log("open_clinic_response_saved");
    structured();
  });
}
function structured() {
  page("Independent exercise · Follow-up", "Check your reasoning", clinic +
    '<form id="structured">' + items.map(item => '<fieldset><legend>' + item.prompt + '</legend>' +
    item.choices.map(([value, label]) => radio(item.id, value, label)).join("") + '</fieldset>').join("") +
    action("View feedback and receipts") + '</form>');
  heard("structured").addEventListener("change", updateLedger);
  form("structured", data => {
    state.structured = Object.fromEntries(data);
    state.assessment = grade(state.structured);
    log("structured_responses_saved");
    reviewMove();
  });
}

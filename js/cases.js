const aids = {
  definition: { label: "Define rank", reply: "Rank means a post’s position in the list. In this forum, posts with more total votes appear higher." },
  clue: { label: "Point me to a clue", reply: "Compare the votes per five views before comparing total votes. What stays the same and what changes?" },
  explanation: { label: "Explain the pattern", reply: "The one-vote lead put Post A higher. Higher placement brought more views. With the same votes per five views, more views brought more new votes. Those votes can keep A higher in the next round." }
};
const items = [
  { id: "mechanism", label: "Feedback mechanism", prompt: "Which chain explains how Clinic A’s lead could grow?", choices: [
    ["repeat", "More bookings earn the clerk. More scheduling capacity can produce more bookings, which can earn the clerk again."],
    ["demand", "Getting the clerk increases the number of appointment requests the clinic receives."],
    ["automatic", "The clinic that started ahead automatically gets the clerk every week."]
  ], correct: "repeat", reason: "Bookings affect staffing, staffing affects capacity, and capacity can affect the next booking total." },
  { id: "intervention", label: "Change in the rule", prompt: "Under rotation, do more bookings help a clinic get the clerk next week?", choices: [
    ["advantage", "Yes. A larger booking total still earns the clerk."],
    ["rotation", "No. Which clinic gets the clerk depends on whose turn it is."],
    ["onlytie", "Only if the two clinics tie."]
  ], correct: "rotation", reason: "Rotation assigns the clerk by turn, so this week’s booking total no longer determines next week’s staffing." },
  { id: "limits", label: "Limit of rotation", prompt: "Why could the number of bookings still differ?", choices: [
    ["equal", "Rotation guarantees equal booking totals."],
    ["rank", "The clinic assigned the clerk last week always gets the most bookings."],
    ["variation", "Demand or cancellations can vary across clinics and weeks."]
  ], correct: "variation", reason: "Rotation changes staffing assignment. Requests and cancellations can still affect how many appointments each clinic books." }
];
const forum = '<div class="panel"><p>Post A starts one vote ahead. The forum ranks posts by total votes. Posts at the top get more views.</p>' +
  '<table><caption>Next round</caption><thead><tr><th scope="col">Measure</th><th scope="col">Post A</th><th scope="col">Post B</th></tr></thead>' +
  '<tbody><tr><th scope="row">Views</th><td>40</td><td>10</td></tr><tr><th scope="row">New votes</th><td>8</td><td>2</td></tr>' +
  '<tr><th scope="row">Votes per five views</th><td>1</td><td>1</td></tr></tbody></table></div>';
const clinic = '<div class="panel"><p>Two clinics receive about the same number of appointment requests. The clinic that books more appointments gets an extra scheduling clerk next week. The clerk can help it process more requests.</p><p>In week one, Clinic A books <strong>42</strong> appointments and Clinic B books <strong>40</strong>.</p></div>';

function grade(answers) {
  return items.map(item => ({
    id: item.id, label: item.label, points: answers[item.id] === item.correct ? 1 : 0, available: 1,
    response: item.choices.find(([choice]) => choice === answers[item.id])?.[1] ?? null,
    expected: item.choices.find(([choice]) => choice === item.correct)[1], reason: item.reason
  }));
}

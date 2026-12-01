function assignOrder(){
 const setting=new URLSearchParams(location.search).get("order");
 const first=["preselected","student-selected"].includes(setting)?setting:crypto.getRandomValues(new Uint8Array(1))[0]%2?"preselected":"student-selected";
 state.order=[first,first==="preselected"?"student-selected":"preselected"];
 state.orderSource=first===setting?"facilitator_assignment":"random";
 try{sessionStorage.setItem("receiptOrder",JSON.stringify(state.order));sessionStorage.setItem("firstCondition",state.order[0]);sessionStorage.setItem("secondCondition",state.order[1]);}catch{/* The in-memory order still works in privacy mode. */}
 log("order_assigned",{order:state.order,source:state.orderSource});
}

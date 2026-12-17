export const POLICY={perPaymentLimit:5,dailyLimit:10,approvalAbove:2};
export function checkPolicy({destination,amount,allowlist=[],spentToday=0,approved=false}){
 const reasons=[];
 if(!allowlist.includes(destination))reasons.push("destination not in allowlist");
 if(!(amount>0))reasons.push("amount must be positive");
 if(amount>POLICY.perPaymentLimit)reasons.push("per-payment limit exceeded");
 if(spentToday+amount>POLICY.dailyLimit)reasons.push("daily limit exceeded");
 if(amount>POLICY.approvalAbove&&!approved)reasons.push("human approval required");
 return{allowed:reasons.length===0,reasons};
}
export function placeholderRequest(profileFields=[]){
 // Private data never enters agent code: only {{profile.*}} markers,
 // substituted inside Terminal 3 enclave on outbound calls.
 return Object.fromEntries(profileFields.map(f=>[f,`{{profile.${f}}}`]));
}

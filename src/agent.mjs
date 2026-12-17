import{checkPolicy,placeholderRequest}from"./policy.mjs";
import{audit}from"./audit.mjs";
export async function evaluatePayment(input,{kvGetFn}={}){
 let allowlist=input.allowlist??[];
 if(kvGetFn){const raw=await kvGetFn("allowlist");if(raw)allowlist=JSON.parse(raw);}
 const verdict=checkPolicy({...input,allowlist});
 const outbound={payee_name:"{{profile.full_name}}",payee_email:"{{profile.email}}",destination:input.destination,amount:input.amount};
 audit({type:"payment_evaluated",destination:input.destination,amount:input.amount,allowed:verdict.allowed,reasons:verdict.reasons});
 return{...verdict,outbound,placeholder:placeholderRequest(["full_name","email"])};
}

import{connect,ensureKv,kvSet,kvGet}from"./src/t3.mjs";
import{evaluatePayment}from"./src/agent.mjs";
const key=process.env.T3N_API_KEY;
if(!key){console.error("Set T3N_API_KEY (claim at https://www.terminal3.io/claim-page with work email)");process.exit(2);}
const{t3n,tenant,tenantDid}=await connect(key,process.env.T3N_ENV||"sandbox");
console.log("tenantDid:",tenantDid);
console.log("me:",await tenant.tenant.me());
await ensureKv(tenant);
const allow=(process.env.PAYGUARD_ALLOWLIST||"").split(",").filter(Boolean);
await kvSet(tenant,"allowlist",allow);
console.log("allowlist in KV:",await kvGet(tenant,"allowlist"));
console.log("delegation:",await t3n.getMemberDelegation().catch(e=>String(e.message||e)));
console.log(await evaluatePayment({destination:allow[0]||"none",amount:1},{kvGetFn:k=>kvGet(tenant,k)}));

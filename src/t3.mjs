import{T3nClient,TenantClient,loadWasmComponent,createEthAuthInput,eth_get_address,metamask_sign,setEnvironment,getNodeUrl,resolveTrustAnchor,fanOutGrant,readOnlyScopes}from"@terminal3/t3n-sdk";
export async function connect(apiKey,env="sandbox"){
 setEnvironment(env);
 const address=eth_get_address(apiKey);
 const t3n=new T3nClient({trustAnchor:await resolveTrustAnchor(env),wasmComponent:await loadWasmComponent(),handlers:{EthSign:metamask_sign(address,undefined,apiKey)}});
 await t3n.handshake();
 const did=await t3n.authenticate(createEthAuthInput(address));
 const tenantDid=did.value??String(did);
 const tenant=new TenantClient({t3n,baseUrl:getNodeUrl(),tenantDid});
 return{t3n,tenant,tenantDid,address};
}
export async function ensureKv(tenant){
 try{await tenant.maps.create({tail:"payguard",visibility:"private",writers:{only:[]},readers:{only:[]}});}catch(e){/* exists */}
}
export async function kvSet(tenant,k,v){return tenant.maps.entrySet("payguard",k,typeof v==="string"?v:JSON.stringify(v));}
export async function kvGet(tenant,k){return tenant.maps.entryGet("payguard",k);}
export function delegationGrants(agentDid){
 return fanOutGrant({grantee:agentDid,contract_id:"tee:payguard/contracts",scopes:readOnlyScopes(["payguard/policy","payguard/allowlist"]),allowed_hosts:[]},["check-policy"]);
}
export async function delegate(t3n,agentDid){return t3n.updateMemberDelegation(delegationGrants(agentDid));}

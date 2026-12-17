import{appendFileSync}from"node:fs";
export function audit(event,path=new URL("../audit-log.jsonl",import.meta.url).pathname){
 const{secret,privateKey,apiKey,...safe}=event;
 appendFileSync(path,JSON.stringify({ts:new Date().toISOString(),...safe})+"\n");
}

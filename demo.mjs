import{evaluatePayment}from"./src/agent.mjs";
const allowlist=["GC6OQVDXQTQYBUOKLXS4MBTAAM5GLIMRVYFIES5ZNP3JLDWDHVPWWNMT"];
console.log("1 XLM allowlisted:",await evaluatePayment({destination:allowlist[0],amount:1,allowlist}));
console.log("50 XLM blocked:",await evaluatePayment({destination:allowlist[0],amount:50,allowlist}));
console.log("non-allowlist blocked:",await evaluatePayment({destination:"GXXX",amount:1,allowlist}));

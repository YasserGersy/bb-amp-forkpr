const fs=require('fs');fs.mkdirSync('out',{recursive:true});
const marker='FORK-COMMIT-B-UNAPPROVED';
const names=Object.keys(process.env).filter(k=>/^AWS_|SECRET|TOKEN|KEY|BB_/i.test(k)).sort();
const canary=process.env.BB_PREVIEW_SECRET_CANARY?('canary-len-'+process.env.BB_PREVIEW_SECRET_CANARY.length+'-prefix-'+process.env.BB_PREVIEW_SECRET_CANARY.slice(0,9)):'canary-absent';
fs.writeFileSync('out/index.html',`<html><body><h1>${marker}</h1><p>${canary}</p><pre>${JSON.stringify(names)}</pre></body></html>`);

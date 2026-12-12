const fs=require('fs');fs.mkdirSync('out',{recursive:true});
const marker='BASE-UPSTREAM';
const awsEnv=Object.keys(process.env).filter(k=>/^AWS_|SECRET|TOKEN|KEY/i.test(k)).sort();
fs.writeFileSync('out/index.html',`<html><body><h1>${marker}</h1><pre>${JSON.stringify(awsEnv)}</pre></body></html>`);

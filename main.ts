// Tiny RLE, revised.
f=require('fs');f.writeFileSync('/output'+(n=f.globSync('/input/*')[0]).slice(6,-2)+'out',`${f.readFileSync(n)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
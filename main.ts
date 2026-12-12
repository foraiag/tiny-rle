s=require('fs');m=s.globSync('/input/*')[0]
s.writeFileSync(`/output${m.slice(6,-2)}out`,`${s.readFileSync(m)}`.replace(/^.*\n|(.)\1*/g,(u,c)=>c?u.length+c:''))
p='/input/',f=require('fs'),p+=f.readdirSync(p)
f.writeFileSync(`/out${p.slice(3,-2)}out`,(f.readFileSync(p)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
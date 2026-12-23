import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=R(i)[0],r=F(i+'/'+f,'utf8').split('\n')
r.pop()
let k=s=>(s.split('\t')[1]||'').replace(/\d+/g,d=>d.replace(/^0+/,'').padStart(99,0))
r.sort((a,b)=>k(a)>k(b)||-(k(a)<k(b)))
W(o+'/'+f.replace(/\.in$/,'.out'),r.join('\n')+'\n')

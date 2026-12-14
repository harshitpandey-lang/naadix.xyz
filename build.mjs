import {mkdirSync,copyFileSync,readdirSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const file of readdirSync('public')) copyFileSync('public/'+file,'dist/'+file)

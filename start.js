require('./server.js')();const {spawn}=require('child_process');
console.log('Creating temporary public link (first run may take a moment)...');
const t=spawn('npx',['-y','localtunnel','--port',process.env.PORT||3000],{stdio:'inherit',shell:true});
process.on('SIGINT',()=>{t.kill();process.exit()});

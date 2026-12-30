// 每 15 分鐘由 GitHub Actions 執行：開啟期限已到的案件，把 /pNNNN/index.html 換成「已過期」頁（加密檔從網站移除）。
const fs=require('fs');
const X=JSON.parse(fs.readFileSync('expiry.json','utf8')),now=Date.now();let n=0;
for(const [code,e] of Object.entries(X)){
  if(e.state==='expired'||!(e.expires<=now))continue;
  fs.mkdirSync(code,{recursive:true});fs.copyFileSync('.github/expired.html',code+'/index.html');
  e.state='expired';n++;console.log('expired',code);
}
if(n){fs.writeFileSync('expiry.json',JSON.stringify(X,null,1)+'\n');fs.writeFileSync('.expired-changed','');}

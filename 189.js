// 电信流量查询 (Quantumult X)
// 凭证已保存时只需定时任务；凭证失效时取消 189.conf 里获取凭证规则的注释，打开小程序查一次
const KEY="ct189_req";
if(typeof $request!=="undefined"){
  const h=$request.headers;
  const m=h.appMethod||h.AppMethod||h.appmethod||"";
  if(m.includes("packageInfo")||m.includes("ratable")){
    delete h["Content-Length"];
    $prefs.setValueForKey(JSON.stringify({url:$request.url,method:"POST",headers:h,body:$request.body}),KEY);
    $notify("电信流量","","查询凭证已保存");
  }
  $done({});
}else{
  const saved=$prefs.valueForKey(KEY);
  if(!saved){$notify("电信流量","","请先打开小程序查一次流量");$done();}
  else{$task.fetch(JSON.parse(saved)).then(res=>{
    const o=JSON.parse(res.body).data.object;
    const flow=o.data.find(x=>x.commType==="1");
    const gb=k=>(k/1048576).toFixed(2)+" GB";
    const lines=flow.planList.map(p=>(p.usageType==="2"?"定向":"通用")+"剩余 "+gb(p.unusedAmount)+" / "+gb(p.totalAmount));
    $notify("电信流量",o.date,lines.join("\n"));
  }).catch(()=>$notify("电信流量","","查询失败，请重新打开小程序")).finally(()=>$done());}
}

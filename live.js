// Keep the prerendered page if the content service is unavailable.
(async()=>{
 const host='https://tools.zhuu.top', $=s=>document.querySelector(s);
 const r=await fetch(host+'/studio/api?public=1',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(8000)});
 if(!r.ok)return;
 const data=await r.json(),p=data.profile;
 const add=(parent,tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text||'';if(cls)el.className=cls;parent.append(el);return el};
 function image(url){
 if(/^\/images\/[\w.-]+$/.test(url))return url;
 if(typeof url==='string'&&url.startsWith(host+'/studio/media/')&&/^[a-f0-9]{32}\.webp$/.test(url.split('/').pop()))return url;
 return '';
 }
 const links=document.querySelectorAll('.links a');
 if(/^https:\/\/github\.com\/[\w-]+\/?$/.test(p.github))links[0].href=p.github;
 links[1].href='mailto:'+p.email;
 if(image(p.redbook))links[2].href=image(p.redbook);
 if(image(p.wechat))links[3].href=image(p.wechat);
 $('.bottom').textContent='© '+new Date().getFullYear()+' '+p.name;
 const topic=location.pathname.split('/').pop().replace(/\.html$/,'');
 if($('article')){
 const t=data[topic];if(!t)return;
 document.title=t.title+' · '+p.name+' · zhuu';$('article h1').textContent=t.title;
 const content=$('.banner').nextElementSibling;
 content.replaceChildren();
 for(const para of t.body.split(/\n\s*\n/)){add(content,'p',para).style.whiteSpace='pre-line'}
 if(topic==='digitals'){
 document.querySelectorAll('article .row').forEach(el=>el.remove());
 for(const d of p.devices){const row=add($('article'),'div','','row');add(row,'strong',d.brand);row.append(document.createTextNode(d.models))}
 }
 return
 }
 if(!$('.intro'))return;
 document.title=p.name+' · zhuu';
 $('.intro span').textContent=p.name;
 $('.intro p').textContent=p.status.replace(/。$/,'')+'。\n'+p.interests;
 $('#about p').textContent=p.bio;
 if(image(p.portrait)){$('.portrait img').src=image(p.portrait);$('.portrait img').alt=p.name;$('.portrait a').href=image(p.portrait)}
 for(const id of ['digitals','travel','architecture']){
 const a=$('.cards .'+id);a.querySelector('h3').firstChild.textContent=data[id].title;a.querySelector('p').textContent=data[id].summary
 }
 if(data.posts.length){
 const section=document.createElement('section');section.id='posts';$('#about').before(section);add(section,'h2','随笔');
 add($('nav'),'a','随笔').href='#posts';
 for(const item of data.posts){
 const detail=add(section,'details');detail.id='note-'+item.id;
 const summary=add(detail,'summary','','row');summary.style.cursor='pointer';add(summary,'time',item.date);add(summary,'strong',item.title);add(summary,'span','＋');
 if(image(item.cover)){const img=add(detail,'img');img.src=image(item.cover);img.loading='lazy';img.style.maxWidth='100%'}
 const body=add(detail,'p',item.body);body.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;line-height:2;padding:20px 0'
 }
 }
})().catch(()=>console.info('正在显示静态版本'));

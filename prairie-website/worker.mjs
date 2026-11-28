async function onRequestPost({request,env}) {
 const reply=(message,status=200)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
 if (!env.RESEND_API_KEY || !env.QUOTE_FROM) return reply('Online submission is temporarily unavailable. Please call 780-217-1839 or email us.',503);
 if (request.headers.get('origin') !== new URL(request.url).origin) return reply('Invalid origin.',403);
 if (Number(request.headers.get('content-length'))> 11000000) return reply('Photos must total under 10 MB.',413);
 try {
 const d=await request.formData();
 if(d.get('website')) return reply('Unable to submit.',400);
 const fields=['name','phone','email','address','city','type','preferred_date','source','message'];
 const values=Object.fromEntries(fields.map(k=>[k,String(d.get(k)||'').trim()]));
 if(fields.some(k=>values[k].length>4000)||fields.slice(0,5).some(k=>!values[k])||!/^\S+@\S+\.\S+$/.test(values.email)) return reply('Please check your contact details.',400);
 const services=d.getAll('service'); if(!services.length||services.some(s=>!['Window Cleaning','Gutter Cleaning','Exterior Washing'].includes(s))) return reply('Select at least one valid service.',400);
 const files=d.getAll('photos').filter(f=>typeof f!=='string'&&f.size); if(files.length>5||files.reduce((n,f)=>n+f.size,0)>10000000||files.some(f=>!['image/jpeg','image/png','image/webp','image/heic','image/heif'].includes(f.type))) return reply('Use up to five JPG, PNG, WebP or HEIC photos totaling under 10 MB.',400);
 const attachments=await Promise.all(files.map(async f=>{const bytes=new Uint8Array(await f.arrayBuffer());let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));return {filename:f.name.replace(/[^a-zA-Z0-9._-]/g,'_'),content:btoa(str)};}));
 const r=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.QUOTE_FROM,to:['prairieservicesyeg@gmail.com'],reply_to:values.email,subject:'Website quote request: '+services.join(', '),text:Object.entries(values).map(([k,v])=>`${k}: ${v}`).join('\n')+'\nServices: '+services.join(', '),attachments})});
 if(!r.ok) { console.error('Resend rejected quote',r.status); return reply('Unable to send your request. Please try again or contact us directly.',502); }
 return reply('Thank you! Your quote request has been submitted.');
 }catch{return reply('Unable to submit your request. Please try again or contact us directly.',400);}
}

export default { async fetch(request, env) { const url = new URL(request.url); if (url.pathname === '/api/quote') { if(request.method !== 'POST') return Response.json({message:'Use POST to submit a quote.'},{status:405,headers:{Allow:'POST'}}); return onRequestPost({request,env}); } if(url.pathname.startsWith('/api/')) return new Response('Not found',{status:404}); if(url.pathname==='/index.html') return Response.redirect(new URL('/'+url.search,url),301); if(url.pathname==='/') { url.pathname='/index.html'; return env.ASSETS.fetch(new Request(url,request)); } return env.ASSETS.fetch(request); }};

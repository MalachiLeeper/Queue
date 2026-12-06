// Optional Cloudflare Worker proxy: keeps your TMDB key server-side.
// Set the secret with: wrangler secret put TMDB_KEY. Then paste the worker URL in Queue > Profile > Secure proxy URL.
export default{async fetch(req,env){const u=new URL(req.url),t=new URL('https://api.themoviedb.org/3'+u.pathname);
u.searchParams.forEach((v,k)=>t.searchParams.set(k,v));t.searchParams.set('api_key',env.TMDB_KEY);
const r=await fetch(t);return new Response(r.body,{status:r.status,headers:{'content-type':'application/json','access-control-allow-origin':'*'}})}}

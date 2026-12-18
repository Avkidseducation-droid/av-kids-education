const DEFAULTS = {
  siteName: 'AV Kids Education',
  tagline: 'Fun to Watch, Easy to Learn!',
  welcomeMessage: 'Welcome to AV Kids Education',
  heroText: 'One website for playful learning, accessibility, and owner-controlled content.',
  islEnabled: true,
  voiceEnabled: true,
  adsEnabled: false,
  appearance: 'light',
  videoUrl: '',
  worksheetsUrl: 'worksheets.html',
  featuredLesson: 'A — Apple',
  updatedAt: null
};

function json(data, status=200) {
  return new Response(JSON.stringify(data), {status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
}

export async function onRequestGet({env}) {
  try {
    if (env.AV_CONFIG) {
      const raw = await env.AV_CONFIG.get('site-config');
      if (raw) return json({...DEFAULTS, ...JSON.parse(raw)});
    }
  } catch (e) {}
  return json(DEFAULTS);
}

export async function onRequestPut({request, env}) {
  const auth = request.headers.get('Authorization') || '';
  const expected = env.ADMIN_TOKEN || '';
  if (!expected || auth !== `Bearer ${expected}`) return json({ok:false,error:'Unauthorized'},401);
  if (!env.AV_CONFIG) return json({ok:false,error:'AV_CONFIG KV binding is missing'},500);
  try {
    const body = await request.json();
    const allowed = ['siteName','tagline','welcomeMessage','heroText','islEnabled','voiceEnabled','adsEnabled','appearance','videoUrl','worksheetsUrl','featuredLesson'];
    const currentRaw = await env.AV_CONFIG.get('site-config');
    const current = currentRaw ? {...DEFAULTS,...JSON.parse(currentRaw)} : {...DEFAULTS};
    for (const key of allowed) if (key in body) current[key] = body[key];
    current.updatedAt = new Date().toISOString();
    await env.AV_CONFIG.put('site-config', JSON.stringify(current));
    return json({ok:true,config:current});
  } catch (e) { return json({ok:false,error:'Invalid JSON'},400); }
}

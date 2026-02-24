module.exports=[95833,e=>e.a(async(i,t)=>{try{var d=e.i(89171),a=e.i(63021),n=e.i(15270),s=i([n]);[n]=s.then?(await s)():s;let l=/^[0-9.]+$/,c=/^[0-9a-fA-F:.-]+$/,p={speed10:"10 Mbps",speed100:"100 Mbps",speed1000:"1 Gbps",speed2500:"2.5 Gbps",speed5000:"5 Gbps",speed10000:"10 Gbps",speed12000:"12 Gbps",speed20000:"20 Gbps",speed25000:"25 Gbps",speed40000:"40 Gbps",speed48000:"48 Gbps",speed50000:"50 Gbps",speed100000:"100 Gbps",speed200000:"200 Gbps",speed400000:"400 Gbps",other:"auto"};async function r(e){let i=e.nextUrl.searchParams.get("q")?.trim()||"",t=Number(e.nextUrl.searchParams.get("limit")||50),s=Number.isFinite(t)?Math.min(Math.max(t,1),200):50;if(!i)return d.NextResponse.json([]);let r=l.test(i),o=c.test(i)&&/[a-fA-F0-9]{2}/.test(i),_=[];if(r){let e=`${i}%`;_=await n.prisma.$queryRaw(a.Prisma.sql`
      SELECT
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.arp_list al
      JOIN switchmap.mac_list ml
        ON ml.mac_hex = al.mac
       AND ml.link_device_id = al.link_device_id
      JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE al.ip LIKE ${e}
      LIMIT ${s}
    `)}else if(o){let e=`${i.toLowerCase().replace(/[^0-9a-f]/g,"")}%`;if(!e||e.length<2)return d.NextResponse.json([]);_=await n.prisma.$queryRaw(a.Prisma.sql`
      SELECT
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.mac_list ml
      JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.arp_list al
        ON al.mac = ml.mac_hex
       AND al.link_device_id = ml.link_device_id
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE replace(replace(lower(ml.mac_hex), ':', ''), '-', '') LIKE ${e}
      LIMIT ${s}
    `)}else{var m;let e,t,d=`%${i}%`,r=await n.prisma.$queryRaw(a.Prisma.sql`
      SELECT DISTINCT ON (d.id, il.index_interface)
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.dns_list dl
      LEFT JOIN switchmap.arp_list al
        ON al.ip = dl.ip
      LEFT JOIN switchmap.mac_list ml
        ON ml.mac_hex = al.mac
       AND ml.link_device_id = al.link_device_id
      LEFT JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = ml.link_device_id
       AND lmi."mac-address-gr" = ml.mac_gr
      LEFT JOIN switchmap.interface_list il
        ON il.link_device_id = lmi.link_device_id
       AND il.index_interface = lmi."interface-index"
      LEFT JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_description idesc
        ON idesc.link_device_id = il.link_device_id
       AND idesc.index_int = il.index_interface
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      WHERE (dl.dns ILIKE ${d} OR dl.dnsshort ILIKE ${d})
        AND d.id IS NOT NULL
      ORDER BY d.id, il.index_interface, al.unixtime DESC NULLS LAST
      LIMIT ${s}
    `),l=await n.prisma.$queryRaw(a.Prisma.sql`
      SELECT DISTINCT ON (d.id, il.index_interface)
        d.id AS device_id,
        d.name AS device_name,
        d.ip AS device_ip,
        il.name AS port_name,
        idesc.description AS port_description,
        al.ip AS ip_address,
        dl.dns AS dns_name,
        ml.mac_hex AS mac_address,
        hs.syntax AS speed_syntax
      FROM switchmap.interface_description idesc
      JOIN switchmap.interface_list il
        ON il.link_device_id = idesc.link_device_id
       AND il.index_interface = idesc.index_int
      JOIN switchmap.device d
        ON d.id = il.link_device_id
      LEFT JOIN switchmap.interface_speed ispeed
        ON ispeed.link_device_id = il.link_device_id
       AND ispeed.index_int = il.index_interface
      LEFT JOIN switchmap.hwethernetspeedset hs
        ON hs.id = ispeed.speed
      LEFT JOIN switchmap.link_mac_int lmi
        ON lmi.link_device_id = il.link_device_id
       AND lmi."interface-index" = il.index_interface
      LEFT JOIN switchmap.mac_list ml
        ON ml.link_device_id = il.link_device_id
       AND ml.mac_gr = lmi."mac-address-gr"
      LEFT JOIN switchmap.arp_list al
        ON al.mac = ml.mac_hex
       AND al.link_device_id = il.link_device_id
      LEFT JOIN switchmap.dns_list dl
        ON dl.ip = al.ip
      WHERE idesc.description ILIKE ${d}
         OR il.name ILIKE ${d}
      ORDER BY d.id, il.index_interface, al.unixtime DESC NULLS LAST
      LIMIT ${s}
    `);m=[...r,...l],e=new Set,t=[],m.forEach(i=>{let d=[i.device_id?.toString()||"device",i.port_name||"port",i.mac_address||i.ip_address||i.dns_name||"na"].join(":");e.has(d)||(e.add(d),t.push(i))}),_=t}let h=_.map(e=>{var i;let t=e.mac_address||e.ip_address?"Active":"Inactive";return{id:[e.device_id?.toString()||"device",e.port_name||"port",e.mac_address||e.ip_address||e.dns_name||"na"].join(":"),deviceId:e.device_id?.toString()||"",deviceName:e.device_name||"Unknown",deviceIp:e.device_ip||"",port:e.port_name||"-",vlan:1,status:t,speed:(i=e.speed_syntax)?p[i]||i:"auto",duplex:"auto",portLabel:e.port_description||void 0,cdpLldp:void 0,macAddress:e.mac_address||void 0,nicManufacturer:void 0,ipAddress:e.ip_address||void 0,dnsName:e.dns_name||void 0}});return d.NextResponse.json(h)}e.s(["GET",()=>r,"dynamic",0,"force-dynamic","runtime",0,"nodejs"]),t()}catch(e){t(e)}},!1),8831,e=>e.a(async(i,t)=>{try{var d=e.i(47909),a=e.i(74017),n=e.i(96250),s=e.i(59756),r=e.i(61916),l=e.i(74677),c=e.i(69741),p=e.i(16795),o=e.i(87718),_=e.i(95169),m=e.i(47587),h=e.i(66012),u=e.i(70101),v=e.i(26937),N=e.i(10372),O=e.i(93695);e.i(52474);var A=e.i(220),E=e.i(95833),w=i([E]);[E]=w.then?(await w)():w;let R=new d.AppRouteRouteModule({definition:{kind:a.RouteKind.APP_ROUTE,page:"/api/ports/search/route",pathname:"/api/ports/search",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/app/api/ports/search/route.ts",nextConfigOutput:"standalone",userland:E}),{workAsyncStorage:I,workUnitAsyncStorage:S,serverHooks:T}=R;function x(){return(0,n.patchFetch)({workAsyncStorage:I,workUnitAsyncStorage:S})}async function f(e,i,t){R.isDev&&(0,s.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let d="/api/ports/search/route";d=d.replace(/\/index$/,"")||"/";let n=await R.prepare(e,i,{srcPage:d,multiZoneDraftMode:!1});if(!n)return i.statusCode=400,i.end("Bad Request"),null==t.waitUntil||t.waitUntil.call(t,Promise.resolve()),null;let{buildId:E,params:w,nextConfig:x,parsedUrl:f,isDraftMode:I,prerenderManifest:S,routerServerContext:T,isOnDemandRevalidate:k,revalidateOnlyGenerated:L,resolvedPathname:g,clientReferenceManifest:y,serverActionsManifest:C}=n,D=(0,c.normalizeAppPath)(d),b=!!(S.dynamicRoutes[D]||S.routes[g]),F=async()=>((null==T?void 0:T.render404)?await T.render404(e,i,f,!1):i.end("This page could not be found"),null);if(b&&!I){let e=!!S.routes[g],i=S.dynamicRoutes[D];if(i&&!1===i.fallback&&!e){if(x.experimental.adapterPath)return await F();throw new O.NoFallbackError}}let J=null;!b||R.isDev||I||(J=g,J="/index"===J?"/":J);let P=!0===R.isDev||!b,$=b&&!P;C&&y&&(0,l.setManifestsSingleton)({page:d,clientReferenceManifest:y,serverActionsManifest:C});let M=e.method||"GET",q=(0,r.getTracer)(),U=q.getActiveScopeSpan(),H={params:w,prerenderManifest:S,renderOpts:{experimental:{authInterrupts:!!x.experimental.authInterrupts},cacheComponents:!!x.cacheComponents,supportsDynamicResponse:P,incrementalCache:(0,s.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:x.cacheLife,waitUntil:t.waitUntil,onClose:e=>{i.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(i,t,d,a)=>R.onRequestError(e,i,d,a,T)},sharedContext:{buildId:E}},G=new p.NodeNextRequest(e),K=new p.NodeNextResponse(i),j=o.NextRequestAdapter.fromNodeNextRequest(G,(0,o.signalFromNodeResponse)(i));try{let n=async e=>R.handle(j,H).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":i.statusCode,"next.rsc":!1});let t=q.getRootSpanAttributes();if(!t)return;if(t.get("next.span_type")!==_.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${t.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let a=t.get("next.route");if(a){let i=`${M} ${a}`;e.setAttributes({"next.route":a,"http.route":a,"next.span_name":i}),e.updateName(i)}else e.updateName(`${M} ${d}`)}),l=!!(0,s.getRequestMeta)(e,"minimalMode"),c=async s=>{var r,c;let p=async({previousCacheEntry:a})=>{try{if(!l&&k&&L&&!a)return i.statusCode=404,i.setHeader("x-nextjs-cache","REVALIDATED"),i.end("This page could not be found"),null;let d=await n(s);e.fetchMetrics=H.renderOpts.fetchMetrics;let r=H.renderOpts.pendingWaitUntil;r&&t.waitUntil&&(t.waitUntil(r),r=void 0);let c=H.renderOpts.collectedTags;if(!b)return await (0,h.sendResponse)(G,K,d,H.renderOpts.pendingWaitUntil),null;{let e=await d.blob(),i=(0,u.toNodeOutgoingHttpHeaders)(d.headers);c&&(i[N.NEXT_CACHE_TAGS_HEADER]=c),!i["content-type"]&&e.type&&(i["content-type"]=e.type);let t=void 0!==H.renderOpts.collectedRevalidate&&!(H.renderOpts.collectedRevalidate>=N.INFINITE_CACHE)&&H.renderOpts.collectedRevalidate,a=void 0===H.renderOpts.collectedExpire||H.renderOpts.collectedExpire>=N.INFINITE_CACHE?void 0:H.renderOpts.collectedExpire;return{value:{kind:A.CachedRouteKind.APP_ROUTE,status:d.status,body:Buffer.from(await e.arrayBuffer()),headers:i},cacheControl:{revalidate:t,expire:a}}}}catch(i){throw(null==a?void 0:a.isStale)&&await R.onRequestError(e,i,{routerKind:"App Router",routePath:d,routeType:"route",revalidateReason:(0,m.getRevalidateReason)({isStaticGeneration:$,isOnDemandRevalidate:k})},!1,T),i}},o=await R.handleResponse({req:e,nextConfig:x,cacheKey:J,routeKind:a.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:S,isRoutePPREnabled:!1,isOnDemandRevalidate:k,revalidateOnlyGenerated:L,responseGenerator:p,waitUntil:t.waitUntil,isMinimalMode:l});if(!b)return null;if((null==o||null==(r=o.value)?void 0:r.kind)!==A.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==o||null==(c=o.value)?void 0:c.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});l||i.setHeader("x-nextjs-cache",k?"REVALIDATED":o.isMiss?"MISS":o.isStale?"STALE":"HIT"),I&&i.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let _=(0,u.fromNodeOutgoingHttpHeaders)(o.value.headers);return l&&b||_.delete(N.NEXT_CACHE_TAGS_HEADER),!o.cacheControl||i.getHeader("Cache-Control")||_.get("Cache-Control")||_.set("Cache-Control",(0,v.getCacheControlHeader)(o.cacheControl)),await (0,h.sendResponse)(G,K,new Response(o.value.body,{headers:_,status:o.value.status||200})),null};U?await c(U):await q.withPropagatedContext(e.headers,()=>q.trace(_.BaseServerSpan.handleRequest,{spanName:`${M} ${d}`,kind:r.SpanKind.SERVER,attributes:{"http.method":M,"http.target":e.url}},c))}catch(i){if(i instanceof O.NoFallbackError||await R.onRequestError(e,i,{routerKind:"App Router",routePath:D,routeType:"route",revalidateReason:(0,m.getRevalidateReason)({isStaticGeneration:$,isOnDemandRevalidate:k})},!1,T),b)throw i;return await (0,h.sendResponse)(G,K,new Response(null,{status:500})),null}}e.s(["handler",()=>f,"patchFetch",()=>x,"routeModule",()=>R,"serverHooks",()=>T,"workAsyncStorage",()=>I,"workUnitAsyncStorage",()=>S]),t()}catch(e){t(e)}},!1)];

//# sourceMappingURL=_091ba7ee._.js.map
<script>
import {sketch} from '$lib/utils/sketch.js';
const ink='#e8f3ff', red='#ffc38e';
 const seedFor=s=>Array.from(s).reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),7)%2147483646+1;
 const share=d=>Math.round(100*d.universal/(d.universal+d.targeted));
 const fmt=v=>v==null?'Not reported':`£${v.toLocaleString('en-GB')}`; const fy=y=>`${String(y).slice(0,4)}/${String(y).slice(4)}`;
export let england;
 const lx=i=>65+i/9*480, ly=v=>335-v/260000000*280;
 const path=k=>england.map((d,i)=>`${i?'L':'M'}${lx(i)},${ly(d[k])}`).join(' ');

</script>
 <h2>England · youth service expenditure</h2><svg viewBox="0 0 600 390" aria-label="England universal and targeted expenditure over time"><g use:sketch={{kind:"path",args:["M65 55V335H545"],options:{stroke:ink}}}></g>{#each [0,50,100,150,200,250] as v}<path d={`M65 ${ly(v*1000000)}H545`} stroke="#ffffff20"/><text x="55" y={ly(v*1000000)+4} text-anchor="end">{v}</text>{/each}<g use:sketch={{kind:'path',args:[path('universal')],options:{stroke:ink,strokeWidth:2.6,roughness:0.7}}}></g><g use:sketch={{kind:'path',args:[path('targeted')],options:{stroke:red,strokeWidth:2.6,roughness:0.7}}}></g>{#each england as d,i}<circle cx={lx(i)} cy={ly(d.universal)} r="4" fill="#e8f3ff"><title>{fy(d.year)}: {fmt(d.universal)}</title></circle><circle cx={lx(i)} cy={ly(d.targeted)} r="4" fill="#ffc38e"><title>{fy(d.year)}: {fmt(d.targeted)}</title></circle>{/each}<text x="65" y="355">2015/16</text><text x="545" y="355" text-anchor="end">2024/25</text><text x="65" y="35">£ million, nominal</text></svg><p><span class="blue">● Universal</span> &nbsp; <span class="gold">● Targeted</span></p><div class="big">{share(england[0])}% → {share(england[england.length-1])}%</div><small>Universal share of combined spending, 2015/16 to 2024/25.</small>

<script>
import {onDestroy} from "svelte";
import {sketch} from '$lib/utils/sketch.js';
const ink='#e8f3ff', red='#ffc38e';
 const seedFor=s=>Array.from(s).reduce((a,c)=>((a*31+c.charCodeAt(0))>>>0),7)%2147483646+1;
 const share=d=>Math.round(100*d.universal/(d.universal+d.targeted));
 const fmt=v=>v==null?'Not reported':`£${v.toLocaleString('en-GB')}`; const fy=y=>`${String(y).slice(0,4)}/${String(y).slice(4)}`;
export let boroughs; export let years; export let selected; let year=202425, timer;
$: rows=boroughs.filter(d=>d.year===year); $: current=rows.find(d=>d.name===selected);
 const x=v=>65+v/180*480, y=v=>335-v/180*280;
 function play(){if(timer){clearInterval(timer);timer=null;return;} year=years[0];timer=setInterval(()=>{let i=years.indexOf(year);if(i===years.length-1){clearInterval(timer);timer=null;}else year=years[i+1]},750)}
onDestroy(()=>clearInterval(timer));
</script>
 <h2>London boroughs · {fy(year)}</h2><svg viewBox="0 0 600 390" aria-label="Universal versus targeted expenditure scatterplot"><g use:sketch={{kind:"path",args:["M65 55V335H545"],options:{stroke:ink}}}></g>{#each [0,45,90,135,180] as v}<path d={`M65 ${y(v)}H545 M${x(v)} 55V335`} stroke="#ffffff20"/><text x="55" y={y(v)+4} text-anchor="end">{v}</text><text x={x(v)} y="354" text-anchor="middle">{v}</text>{/each}<g use:sketch={{kind:"path",args:["M65 335L545 55"],options:{stroke:"#ffc38e",strokeLineDash:[5,5],strokeWidth:1}}}></g><text x="300" y="215" text-anchor="middle" class="watermark">{fy(year)}</text>{#each rows.filter(d=>d.universal!=null&&d.targeted!=null) as d (d.code)}<g class="bubble-mark" role="button" tabindex="0" aria-label={d.name} on:click={()=>selected=d.name} on:keydown={e=>{if(e.key==='Enter'||e.key===' ')selected=d.name}} style={`transform:translate(${x(d.universal)}px,${y(d.targeted)}px)`}><g use:sketch={{kind:'circle',args:[0,0,2*Math.sqrt(Math.max(0,d.universalNet+d.targetedNet)/1000000)*5],seed:seedFor(d.name),options:{stroke:d.name===selected?red:ink,fill:d.name===selected?'#ffc38e':'#a4c9e7',strokeWidth:d.name===selected?2.5:1.2,fillStyle:'hachure'}}}></g><circle r={Math.max(8,Math.sqrt(Math.max(0,d.universalNet+d.targetedNet)/1000000)*5)} fill="transparent"/><title>{d.name}: universal {fmt(d.universal)}, targeted {fmt(d.targeted)}</title></g>{/each}<text x="305" y="382" text-anchor="middle">Universal spend (£ per capita)</text><text transform="translate(15 195) rotate(-90)" text-anchor="middle">Targeted spend (£ per capita)</text></svg>
 <div class="controls"><button on:click={play}>{timer?'Pause':'Play decade'}</button><input aria-label="Financial year" type="range" min="0" max={years.length-1} value={years.indexOf(year)} on:input={e=>year=years[+e.currentTarget.value]} /></div><p>{selected}: {fmt(current?.universal)} universal · {fmt(current?.targeted)} targeted</p><small>Bubble area represents positive nominal net spending; non-positive values use a small hit target; missing pairs omitted.</small>

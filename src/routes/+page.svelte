<script>
import {onMount} from 'svelte';
import TitlePage from '$lib/components/TitlePage.svelte';
import Clock from '$lib/components/Clock.svelte';
import StoryScene from '$lib/components/StoryScene.svelte';
import LondonMap from '$lib/components/LondonMap.svelte';
import GapminderChart from '$lib/components/GapminderChart.svelte';
import FundingChart from '$lib/components/FundingChart.svelte';
import {scenes} from '$lib/scenes.js';
import '$lib/notebook.css';
export let data;
let active=0, selected='Redbridge';
$: years=data.england.map(d=>d.year);
$: names=[...new Set(data.boroughs.map(d=>d.name))];
 onMount(
    ()=>{
        const observer=new IntersectionObserver(
            entries=>{
                for(const e of entries)
                if(e.isIntersecting)
                active=Number(e.target.dataset.index)},
            {rootMargin:'-42% 0px -42% 0px'});
            document.querySelectorAll('[data-index]').forEach(
                e=>observer.observe(e));
                return()=>{
                    observer.disconnect()
                }
            }
        );

</script>
<svelte:head><title>What happens after 3:15? — An after-school story</title></svelte:head>
<TitlePage/>
<div id="story">
    <Clock time={scenes[active][0]} index={active} total={scenes.length}/>
    <main>
        <div class="visual">
            <div class="panel">
                {#if scenes[active][3]==='map'}
                    <LondonMap boroughs={data.boroughs} bind:selected/>
                {:else if scenes[active][3]==='bubble'}
                    <GapminderChart boroughs={data.boroughs} {years} bind:selected/>
                {:else if scenes[active][3]==='line'}
                    <FundingChart england={data.england}/>
                {:else}
                    <img src={'/scenes/'+scenes[active][3]} alt={scenes[active][1]}/>
                {/if}
                {#if ['map','bubble','line'].includes(scenes[active][3])}
                <div class="source">Source: DfE Section 251 outturn CSV · lines 3.5.1 and 3.5.2 · nominal net current expenditure. Youth services are broader than after-school clubs.</div>{/if}
            </div>
        </div>
        <div class="story">
            {#each scenes as scene,index}
                <StoryScene {scene} {index} {names} bind:selected/>
            {/each}
        </div>
    </main>
</div>

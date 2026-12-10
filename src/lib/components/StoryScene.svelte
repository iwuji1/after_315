<script>
    export let scene; 
    export let index; 
    export let names; 
    export let selected;
</script>
<section data-index={index}>
    <div class="copy">
        <small>{scene[0]}</small
            ><h1>{scene[1]}</h1>
            <p>{scene[2]}</p>
            {#if index===0}
                <small>Cam is a fictional character.</small>
            {/if}
            {#if index===1||index===4}
            <label>Explore a borough 
                <select bind:value={selected}>
                    {#each names as n}
                    <option value={n}>
                        {n}
                    </option>{/each}
                </select>
            </label>
            {/if}
            {#if index===6}
            <blockquote>One pathway out of school can lead to many pathways in life.</blockquote>
            {/if}
        </div>
</section>
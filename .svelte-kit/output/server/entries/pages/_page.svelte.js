import { a0 as ssr_context, e as escape_html, a1 as bind_props, a2 as attr, a3 as ensure_array_like, a4 as attr_class, a5 as attr_style, a6 as head } from "../../chunks/index.js";
import "clsx";
import "roughjs/bundled/rough.esm.js";
function onDestroy(fn) {
  /** @type {SSRContext} */
  ssr_context.r.on_destroy(fn);
}
function TitlePage($$renderer) {
  $$renderer.push(`<section class="title-page svelte-1o2xae5" aria-labelledby="story-title"><div><small>CAM’S NOTEBOOK</small><h1 id="story-title" class="svelte-1o2xae5">What happens<br/><span class="svelte-1o2xae5">after 3:15?</span></h1><p class="svelte-1o2xae5">An after-school story</p><a href="#story" class="svelte-1o2xae5">Scroll to begin ↓</a></div></section>`);
}
function Clock($$renderer, $$props) {
  let time = $$props["time"];
  let index = $$props["index"];
  let total = $$props["total"];
  $$renderer.push(`<header><span>AFTER 3:15</span><span>${escape_html(time)} · ${escape_html(index + 1)} / ${escape_html(total)}</span></header>`);
  bind_props($$props, { time, index, total });
}
function StoryScene($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let scene = $$props["scene"];
    let index = $$props["index"];
    let names = $$props["names"];
    let selected = $$props["selected"];
    $$renderer2.push(`<section${attr("data-index", index)}><div class="copy"><small>${escape_html(scene[0])}</small><h1>${escape_html(scene[1])}</h1> <p>${escape_html(scene[2])}</p> `);
    if (index === 0) {
      $$renderer2.push(`<!--[0--><small>Cam is a fictional character.</small>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (index === 1 || index === 4) {
      $$renderer2.push(`<!--[0--><label>Explore a borough `);
      $$renderer2.select({ value: selected }, ($$renderer3) => {
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(names);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let n = each_array[$$index];
          $$renderer3.option({ value: n }, ($$renderer4) => {
            $$renderer4.push(`${escape_html(n)}`);
          });
        }
        $$renderer3.push(`<!--]-->`);
      });
      $$renderer2.push(`</label>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (index === 6) {
      $$renderer2.push(`<!--[0--><blockquote>One pathway out of school can lead to many pathways in life.</blockquote>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></section>`);
    bind_props($$props, { scene, index, names, selected });
  });
}
function LondonMap($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let latest, mapRow;
    const fmt = (v) => v == null ? "Not reported" : `£${v.toLocaleString("en-GB")}`;
    let boroughs = $$props["boroughs"];
    let selected = $$props["selected"];
    let layer = "universal";
    const tiles = [
      ["Hillingdon", 0, 2],
      ["Harrow", 1, 1],
      ["Barnet", 2, 0],
      ["Enfield", 3, 0],
      ["Haringey", 3, 1],
      ["Waltham Forest", 4, 1],
      ["Redbridge", 5, 1],
      ["Havering", 6, 1],
      ["Brent", 2, 1],
      ["Ealing", 1, 2],
      ["Hammersmith and Fulham", 2, 3],
      ["Kensington and Chelsea", 3, 3],
      ["Westminster", 3, 2],
      ["Camden", 2, 2],
      ["Islington", 4, 2],
      ["Hackney", 5, 2],
      ["Newham", 6, 2],
      ["Barking and Dagenham", 7, 2],
      ["Hounslow", 0, 3],
      ["Richmond upon Thames", 1, 4],
      ["Wandsworth", 3, 4],
      ["Lambeth", 4, 4],
      ["Southwark", 5, 3],
      ["Tower Hamlets", 6, 3],
      ["Greenwich", 7, 3],
      ["Bexley", 8, 3],
      ["Kingston upon Thames", 1, 5],
      ["Merton", 2, 5],
      ["Sutton", 3, 6],
      ["Croydon", 4, 6],
      ["Lewisham", 6, 4],
      ["Bromley", 7, 5]
    ];
    latest = boroughs.filter((d) => d.year === 202425);
    mapRow = latest.find((d) => d.name === selected);
    $$renderer2.push(`<h2>London · 2024/25</h2><div class="controls"><button${attr_class("", void 0, { "chosen": layer === "universal" })}>Universal</button><button${attr_class("", void 0, { "chosen": layer === "targeted" })}>Targeted</button></div> <svg viewBox="0 0 600 440" aria-label="Schematic London borough tile map"><defs><pattern id="missing" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0L6 6" stroke="#7895ad"></path></pattern></defs><!--[-->`);
    const each_array = ensure_array_like(tiles);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let [name, c, r] = each_array[$$index];
      const d = latest.find((a) => a.name === name);
      const v = d?.[layer];
      $$renderer2.push(`<g role="button" tabindex="0"${attr("aria-label", name)}><rect${attr("x", 15 + c * 64)}${attr("y", 12 + r * 60)} width="61" height="57" rx="4" fill="transparent" stroke="none"></rect><g></g><text${attr("x", 45 + c * 64)}${attr("y", 43 + r * 60)} text-anchor="middle" font-size="10" fill="#ffffff" style="paint-order:stroke;stroke:#082746;stroke-width:2px">${escape_html(name.split(" ").map((w) => w[0]).join(""))}${escape_html(name.split(" ").length === 1 ? name.slice(1, 5) : "")}</text><title>${escape_html(name)}: ${escape_html(fmt(v))}</title></g>`);
    }
    $$renderer2.push(`<!--]--></svg> <div class="legend"></div><small>£0 → £170 per capita (colour capped) · hatched = missing · schematic tile geography</small><p>${escape_html(selected)}: <strong>${escape_html(fmt(mapRow?.[layer]))}</strong> per capita</p>`);
    bind_props($$props, { boroughs, selected });
  });
}
function GapminderChart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let rows, current;
    const fmt = (v) => v == null ? "Not reported" : `£${v.toLocaleString("en-GB")}`;
    const fy = (y2) => `${String(y2).slice(0, 4)}/${String(y2).slice(4)}`;
    let boroughs = $$props["boroughs"];
    let years = $$props["years"];
    let selected = $$props["selected"];
    let year = 202425;
    let timer;
    const x = (v) => 65 + v / 180 * 480;
    const y = (v) => 335 - v / 180 * 280;
    onDestroy(() => clearInterval(timer));
    rows = boroughs.filter((d) => d.year === year);
    current = rows.find((d) => d.name === selected);
    $$renderer2.push(`<h2>London boroughs · ${escape_html(fy(year))}</h2><svg viewBox="0 0 600 390" aria-label="Universal versus targeted expenditure scatterplot"><g></g><!--[-->`);
    const each_array = ensure_array_like([0, 45, 90, 135, 180]);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let v = each_array[$$index];
      $$renderer2.push(`<path${attr("d", `M65 ${y(v)}H545 M${x(v)} 55V335`)} stroke="#ffffff20"></path><text x="55"${attr("y", y(v) + 4)} text-anchor="end">${escape_html(v)}</text><text${attr("x", x(v))} y="354" text-anchor="middle">${escape_html(v)}</text>`);
    }
    $$renderer2.push(`<!--]--><g></g><text x="300" y="215" text-anchor="middle" class="watermark">${escape_html(fy(year))}</text><!--[-->`);
    const each_array_1 = ensure_array_like(rows.filter((d) => d.universal != null && d.targeted != null));
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let d = each_array_1[$$index_1];
      $$renderer2.push(`<g class="bubble-mark" role="button" tabindex="0"${attr("aria-label", d.name)}${attr_style(`transform:translate(${x(d.universal)}px,${y(d.targeted)}px)`)}><g></g><circle${attr("r", Math.max(8, Math.sqrt(Math.max(0, d.universalNet + d.targetedNet) / 1e6) * 5))} fill="transparent"></circle><title>${escape_html(d.name)}: universal ${escape_html(fmt(d.universal))}, targeted ${escape_html(fmt(d.targeted))}</title></g>`);
    }
    $$renderer2.push(`<!--]--><text x="305" y="382" text-anchor="middle">Universal spend (£ per capita)</text><text transform="translate(15 195) rotate(-90)" text-anchor="middle">Targeted spend (£ per capita)</text></svg> <div class="controls"><button>${escape_html("Play decade")}</button><input aria-label="Financial year" type="range" min="0"${attr("max", years.length - 1)}${attr("value", years.indexOf(year))}/></div><p>${escape_html(selected)}: ${escape_html(fmt(current?.universal))} universal · ${escape_html(fmt(current?.targeted))} targeted</p><small>Bubble area represents positive nominal net spending; non-positive values use a small hit target; missing pairs omitted.</small>`);
    bind_props($$props, { boroughs, years, selected });
  });
}
function FundingChart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const share = (d) => Math.round(100 * d.universal / (d.universal + d.targeted));
    const fmt = (v) => v == null ? "Not reported" : `£${v.toLocaleString("en-GB")}`;
    const fy = (y) => `${String(y).slice(0, 4)}/${String(y).slice(4)}`;
    let england = $$props["england"];
    const lx = (i) => 65 + i / 9 * 480;
    const ly = (v) => 335 - v / 26e7 * 280;
    $$renderer2.push(`<h2>England · youth service expenditure</h2><svg viewBox="0 0 600 390" aria-label="England universal and targeted expenditure over time"><g></g><!--[-->`);
    const each_array = ensure_array_like([0, 50, 100, 150, 200, 250]);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let v = each_array[$$index];
      $$renderer2.push(`<path${attr("d", `M65 ${ly(v * 1e6)}H545`)} stroke="#ffffff20"></path><text x="55"${attr("y", ly(v * 1e6) + 4)} text-anchor="end">${escape_html(v)}</text>`);
    }
    $$renderer2.push(`<!--]--><g></g><g></g><!--[-->`);
    const each_array_1 = ensure_array_like(england);
    for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
      let d = each_array_1[i];
      $$renderer2.push(`<circle${attr("cx", lx(i))}${attr("cy", ly(d.universal))} r="4" fill="#e8f3ff"><title>${escape_html(fy(d.year))}: ${escape_html(fmt(d.universal))}</title></circle><circle${attr("cx", lx(i))}${attr("cy", ly(d.targeted))} r="4" fill="#ffc38e"><title>${escape_html(fy(d.year))}: ${escape_html(fmt(d.targeted))}</title></circle>`);
    }
    $$renderer2.push(`<!--]--><text x="65" y="355">2015/16</text><text x="545" y="355" text-anchor="end">2024/25</text><text x="65" y="35">£ million, nominal</text></svg><p><span class="blue">● Universal</span>   <span class="gold">● Targeted</span></p><div class="big">${escape_html(share(england[0]))}% → ${escape_html(share(england[england.length - 1]))}%</div><small>Universal share of combined spending, 2015/16 to 2024/25.</small>`);
    bind_props($$props, { england });
  });
}
const scenes = [
  [
    "3:15 PM",
    "Meet Cam.",
    "Cam is 14. He loves writing, but he does not yet know where that talent might take him.",
    "meet-cam.gif"
  ],
  [
    "3:20 PM",
    "Where you grow up matters.",
    "Cam lives in London. Public investment in open-access youth services varies across boroughs. Explore the map.",
    "map"
  ],
  [
    "3:30 PM",
    "Three possible paths.",
    "Home, time outside with friends, or the youth club — where he can work on his spoken-word verse.",
    "three-pathways.gif"
  ],
  [
    "4:00 PM",
    "It’s closed.",
    "In Cam’s fictional story, the club is closed today. What happens when opportunities like this are not reliably available?",
    "club-closed.png"
  ],
  [
    "THE BIGGER PICTURE",
    "How has funding changed?",
    "Follow London boroughs through a decade of spending. Above the diagonal, targeted spending exceeds universal spending.",
    "bubble"
  ],
  [
    "ENGLAND",
    "Open to everyone?",
    "Universal services have lost a share of reported youth spending. Targeted services matter too; the aim is to protect both.",
    "line"
  ],
  [
    "THE FUTURE",
    "More pathways, more possibilities.",
    "Guarantee sustained, ring-fenced funding for accessible after-school enrichment in every relevant English local authority, with additional support according to need.",
    "future-pathways.png"
  ]
];
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let years, names;
    let data = $$props["data"];
    let active = 0;
    let selected = "Redbridge";
    years = data.england.map((d) => d.year);
    names = [...new Set(data.boroughs.map((d) => d.name))];
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1uha8ag", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>What happens after 3:15? — An after-school story</title>`);
        });
      });
      TitlePage($$renderer3);
      $$renderer3.push(`<!----> <div id="story">`);
      Clock($$renderer3, { time: scenes[active][0], index: active, total: scenes.length });
      $$renderer3.push(`<!----> <main><div class="visual"><div class="panel">`);
      if (scenes[active][3] === "map") {
        $$renderer3.push("<!--[0-->");
        LondonMap($$renderer3, {
          boroughs: data.boroughs,
          get selected() {
            return selected;
          },
          set selected($$value) {
            selected = $$value;
            $$settled = false;
          }
        });
      } else if (scenes[active][3] === "bubble") {
        $$renderer3.push("<!--[1-->");
        GapminderChart($$renderer3, {
          boroughs: data.boroughs,
          years,
          get selected() {
            return selected;
          },
          set selected($$value) {
            selected = $$value;
            $$settled = false;
          }
        });
      } else if (scenes[active][3] === "line") {
        $$renderer3.push("<!--[2-->");
        FundingChart($$renderer3, { england: data.england });
      } else {
        $$renderer3.push(`<!--[-1--><img${attr("src", "/scenes/" + scenes[active][3])}${attr("alt", scenes[active][1])}/>`);
      }
      $$renderer3.push(`<!--]--> `);
      if (["map", "bubble", "line"].includes(scenes[active][3])) {
        $$renderer3.push(`<!--[0--><div class="source">Source: DfE Section 251 outturn CSV · lines 3.5.1 and 3.5.2 · nominal net current expenditure. Youth services are broader than after-school clubs.</div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--></div></div> <div class="story"><!--[-->`);
      const each_array = ensure_array_like(scenes);
      for (let index = 0, $$length = each_array.length; index < $$length; index++) {
        let scene = each_array[index];
        StoryScene($$renderer3, {
          scene,
          index,
          names,
          get selected() {
            return selected;
          },
          set selected($$value) {
            selected = $$value;
            $$settled = false;
          }
        });
      }
      $$renderer3.push(`<!--]--></div></main></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { data });
  });
}
export {
  _page as default
};

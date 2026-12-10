 import rough from 'roughjs/bundled/rough.esm.js';
 export function sketch(node, spec){
   const rc=rough.svg(node.ownerSVGElement);
   function draw(a){
     const opts={seed:a.seed||17,roughness:0.85,bowing:0.65,strokeWidth:1.4,fillStyle:'hachure',hachureGap:4,fillWeight:0.8,...a.options};
     const mark=a.kind==='rect'?rc.rectangle(...a.args,opts):a.kind==='circle'?rc.circle(...a.args,opts):rc.path(a.args[0],opts);
     mark.setAttribute('pointer-events','none'); node.replaceChildren(mark);
   }
   draw(spec); return {update:draw};
 }


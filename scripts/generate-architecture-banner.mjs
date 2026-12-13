// Regenerate the right-hand SVG layout from the panel bounds and layout constants.
// Run: node scripts/generate-architecture-banner.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
function regenerate(svg) {
  const panel = svg.match(/<rect id="architecture-panel" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="#202329"\/>/);
  if (!panel) throw Error("Architecture panel not found");
  const [px,py,pw,ph] = panel.slice(1).map(Number);
  const padding = 28, left = px+padding, right=px+pw-padding, width=right-left, center=left+width/2;
  const header=62, footer=74, rowHeights=[44,29,67,51], gaps=[39,19,35], colGap=18;
  const available=ph-header-footer;
  if(rowHeights.reduce((a,b)=>a+b,0)+gaps.reduce((a,b)=>a+b,0)!==available)throw Error("Vertical layout exceeds panel");
  let y=py+header;
  const rows=rowHeights.map((h,i)=>{const row={y,h};y+=h+(gaps[i]??0);return row;});
  const row=(i,count)=>{const w=(width-(count-1)*colGap)/count;return Array.from({length:count},(_,j)=>{const x=left+j*(w+colGap);return {x,y:rows[i].y,w,h:rows[i].h,cx:x+w/2,cy:rows[i].y+rows[i].h/2,bottom:rows[i].y+rows[i].h};});};
  const actors=row(0,2),[contracts]=row(1,1),[kernel]=row(2,1),domains=row(3,3);
  const all=[...actors,contracts,kernel,...domains];
  const n=v=>Number(v.toFixed(3));
  for(const group of [actors,[contracts],[kernel],domains]){
    if(Math.abs(group[0].x-left)>1e-8||Math.abs(group.at(-1).x+group.at(-1).w-right)>1e-8)throw Error("Row not aligned with content bounds");
    if(Math.abs((group[0].x+group.at(-1).x+group.at(-1).w)/2-center)>1e-8)throw Error("Row not centered");
  }
  const box=(b,accent=false)=>`<rect x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${n(b.h)}" rx="5"${accent?' stroke="#FF7547" stroke-width="1.5"':""}/>`;
  const text=(x,y,label,size,extra="")=>`<text x="${n(x)}" y="${n(y)}" font-size="${size}" ${extra}>${label}</text>`;
  const joinY=(actors[0].bottom+contracts.y)/2;
  const links=[
    ...actors.map((a,i)=>({d:`M${n(a.cx)} ${a.bottom} V${n(joinY)} H${n(contracts.cx)} V${contracts.y}`,delay:i*1.2})),
    {d:`M${n(contracts.cx)} ${contracts.bottom} V${kernel.y}`,delay:.65},
    ...domains.map((d,i)=>({d:`M${n(d.cx)} ${kernel.bottom} V${d.y}`,delay:1+i*.55}))
  ];
  if(domains.some(d=>d.cx<kernel.x||d.cx>kernel.x+kernel.w))throw Error("Domain connector misses kernel");
  const footerLine=domains[0].bottom+20;
  const markup=`<!-- BEGIN GENERATED ARCHITECTURE -->
  <g data-layout="computed">
    ${text(left,py+33,"01 / ARCHITECTURE",11,'fill="#F4F0E7" letter-spacing="1.7"')}
    <circle class="trace" cx="${right-31}" cy="${py+29}" r="4" fill="#FF7547"/>
    ${text(right,py+33,"IPC",10,'fill="#F4F0E7" text-anchor="end"')}
    <g fill="#202329" stroke="#89919D">
      ${all.map(b=>box(b,b===kernel)).join("\n      ")}
    </g>
    <g stroke="#89919D" stroke-opacity=".8" stroke-width="1.2" fill="none">
      ${links.map(l=>`<path d="${l.d}"/>`).join("\n      ")}
    </g>
    <g stroke="#FF7547" stroke-width="2.4" fill="none" stroke-linecap="round">
      ${links.map(l=>`<path class="signal" d="${l.d}" pathLength="100" style="animation-delay:-${n(l.delay)}s"/>`).join("\n      ")}
    </g>
    <g fill="#F4F0E7" text-anchor="middle" dominant-baseline="central">
      ${actors.map((a,i)=>text(a.cx,a.cy,["HUMAN DEVELOPER","AI CODING AGENT"][i],12)).join("\n      ")}
      ${text(contracts.cx,contracts.cy,"PUBLIC MESSAGE CONTRACTS",12,'letter-spacing="1"')}
      ${text(kernel.cx,kernel.cy-11,"ATELIER KERNEL",20,'font-weight="700" letter-spacing="1"')}
      ${text(kernel.cx,kernel.cy+13,"IPC / STORAGE / RECEIPTS / SUPERVISION",10.5,'opacity=".8"')}
      ${domains.map((d,i)=>text(d.cx,d.cy-8,`DOMAIN ${"ABC"[i]}`,12)).join("\n      ")}
      <g fill="#89919D">${domains.map((d,i)=>text(d.cx,d.cy+9,["own logic","own facts","own lifecycle"][i],10)).join("")}</g>
    </g>
    <g fill="#FF7547">${domains.map((d,i)=>`<circle class="activity" cx="${n(d.cx)}" cy="${kernel.bottom}" r="3" style="animation-delay:-${n(1+i*.55)}s"/>`).join("")}</g>
    <path d="M${left} ${footerLine}H${right}" stroke="#89919D" stroke-opacity=".5"/>
    <g fill="#F4F0E7" font-size="10" dominant-baseline="central">
      ${domains.map((d,i)=>{const x=d.x+4;return `<circle cx="${n(x)}" cy="${footerLine+21}" r="3" fill="#FF7547"/>${text(x+10,footerLine+21,["ISOLATE","TRUST THE SOURCE","REUSE"][i],10)}`;}).join("\n      ")}
    </g>
  </g>
  <!-- END GENERATED ARCHITECTURE -->`;
  if (!svg.includes("<!-- BEGIN GENERATED ARCHITECTURE -->")) throw Error("Missing generated section markers");
  return svg.replace(/<!-- BEGIN GENERATED ARCHITECTURE -->[\s\S]*?<!-- END GENERATED ARCHITECTURE -->/,markup);
}
const file = new URL('../assets/architecture-banner.svg', import.meta.url);
const original = readFileSync(file, 'utf8');
const generated = regenerate(original);
if (process.argv.includes('--check')) {
  if (original !== generated) { console.error('Banner layout is out of date'); process.exitCode = 1; }
} else { writeFileSync(file, generated); }

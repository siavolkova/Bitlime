import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{Ct as r,S as i,t as a,v as o}from"./ds-BkaUrFgc.js";import{a as s,i as c,r as l}from"./_helpers-CQjE-2S-.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{u=n(),a(),s(),d=t(),f={title:`Cards/Pair row`,component:o,args:{base:`BTC`,quote:`USDT`,volume:`1.24B`,price:`100,965.00`,change:.38,showChange:!0,risk:!1,icon:c(`BTC`)},argTypes:{icon:{control:!1},base:{control:`select`,options:[`BTC`,`ETH`,`SOL`,`CAT`,`TAO`,`PUMP`]}},parameters:{docs:{description:{component:`Market row. Coin, quote, volume, price and change are props; the change pill turns green or orange by sign and can be switched off.`}}},render:e=>d.jsx(o,{...e,icon:c(String(e.base))})},p={},m={render:()=>d.jsxs(`div`,{className:`divide-y divide-white/[.07] rounded-[24px] bg-surface px-4`,children:[d.jsx(o,{icon:c(`BTC`),base:`BTC`,volume:`1.24B`,price:`100,965.00`,change:.38}),d.jsx(o,{icon:c(`SOL`),base:`SOL`,volume:`198.73M`,price:`204.00`,change:-1.27}),d.jsx(o,{icon:c(`CAT`),base:`CAT`,volume:`249.85K`,price:`0.03512`,change:58.83,risk:!0}),d.jsx(o,{icon:c(`ETH`),base:`ETH`,volume:`612.40M`,price:`3,329.35`,change:.92,showChange:!1})]})},h={name:`Selectable pair`,parameters:{docs:{description:{story:`Starter pairs before sign-up: tap the row to add it to favorites. Selected rows get a lime outline and a lime check.`}}},render:()=>{let[e,t]=u.useState([`BTC`,`SOL`]),n=n=>t(e.includes(n)?e.filter(e=>e!==n):[...e,n]);return d.jsxs(l,{gap:`gap-2`,children:[d.jsx(i,{icon:c(`BTC`),base:`BTC`,price:`100,965.0`,change:.66,selected:e.includes(`BTC`),onToggle:()=>n(`BTC`)}),d.jsx(i,{icon:c(`SOL`),base:`SOL`,price:`208.081`,change:1.06,selected:e.includes(`SOL`),onToggle:()=>n(`SOL`)}),d.jsx(i,{icon:c(`0G`),base:`0G`,price:`3.842`,change:-.16,risk:!0,selected:e.includes(`0G`),onToggle:()=>n(`0G`)}),d.jsxs(r,{block:!0,className:`mt-3`,children:[`Add `,e.length,` to favorites`]})]})}},g=[`Playground`,`Variants`,`StarterPair`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="divide-y divide-white/[.07] rounded-[24px] bg-surface px-4">
      <PairRow icon={coin('BTC')} base="BTC" volume="1.24B" price="100,965.00" change={0.38} />
      <PairRow icon={coin('SOL')} base="SOL" volume="198.73M" price="204.00" change={-1.27} />
      <PairRow icon={coin('CAT')} base="CAT" volume="249.85K" price="0.03512" change={58.83} risk />
      <PairRow icon={coin('ETH')} base="ETH" volume="612.40M" price="3,329.35" change={0.92} showChange={false} />
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Selectable pair',
  parameters: { docs: { description: { story: 'Starter pairs before sign-up: tap the row to add it to favorites. Selected rows get a lime outline and a lime check.' } } },
  render: () => {
    const [sel, setSel] = useState<string[]>(['BTC', 'SOL'])
    const t = (s: string) => setSel(sel.includes(s) ? sel.filter((x) => x !== s) : [...sel, s])
    return (
      <Stack gap="gap-2">
        <SelectPairRow icon={coin('BTC')} base="BTC" price="100,965.0" change={0.66} selected={sel.includes('BTC')} onToggle={() => t('BTC')} />
        <SelectPairRow icon={coin('SOL')} base="SOL" price="208.081" change={1.06} selected={sel.includes('SOL')} onToggle={() => t('SOL')} />
        <SelectPairRow icon={coin('0G')} base="0G" price="3.842" change={-0.16} risk selected={sel.includes('0G')} onToggle={() => t('0G')} />
        <Button block className="mt-3">Add {sel.length} to favorites</Button>
      </Stack>
    )
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as Playground,h as StarterPair,m as Variants,g as __namedExportsOrder,f as default};
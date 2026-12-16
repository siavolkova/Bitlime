import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{Ct as n,d as r,t as i}from"./ds-BkaUrFgc.js";var a,o,s,c;function l(){return(l=e((()=>{i(),a=t(),o={title:`Overlays/Bottom sheet`},s={name:`Bottom sheet`,parameters:{docs:{description:{story:`Shown here without the dimmed screen behind it. Confirmation of an order or a conversion.`}}},render:()=>a.jsxs(`div`,{className:`rounded-t-[28px] bg-surface px-5 pt-3 pb-6`,children:[a.jsx(`div`,{className:`mx-auto mb-3 h-1 w-10 rounded-full bg-line`}),a.jsx(`div`,{className:`mb-4 text-[20px] font-semibold`,children:`Confirm order`}),a.jsx(r,{className:`!bg-elevated`,rows:[{k:`Pair`,v:`BTC/USDT`},{k:`Side`,v:`Buy`,tone:`lime`},{k:`Type`,v:`Limit`},{k:`Total`,v:`≈ 24.13 USDT`}]}),a.jsx(n,{block:!0,className:`mt-4`,children:`Confirm buy`})]})},c=[`ConfirmSheet`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Bottom sheet',
  parameters: { docs: { description: { story: 'Shown here without the dimmed screen behind it. Confirmation of an order or a conversion.' } } },
  render: () => (
    <div className="rounded-t-[28px] bg-surface px-5 pt-3 pb-6">
      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
      <div className="mb-4 text-[20px] font-semibold">Confirm order</div>
      <DetailRows className="!bg-elevated" rows={[{ k: 'Pair', v: 'BTC/USDT' }, { k: 'Side', v: 'Buy', tone: 'lime' }, { k: 'Type', v: 'Limit' }, { k: 'Total', v: '≈ 24.13 USDT' }]} />
      <Button block className="mt-4">Confirm buy</Button>
    </div>
  ),
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as ConfirmSheet,c as __namedExportsOrder,o as default};
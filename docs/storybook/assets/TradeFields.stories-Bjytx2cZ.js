import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{ot as n,t as r}from"./ds-BkaUrFgc.js";import{a as i,r as a}from"./_helpers-CQjE-2S-.js";var o,s,c,l;function u(){return(u=e((()=>{r(),i(),o=t(),s={title:`Inputs/Trade fields`},c={name:`Trade fields`,parameters:{docs:{description:{story:`Compact fields of the trade form: label inside, unit on the right. Focus is drawn when a tip points at the field.`}}},render:()=>o.jsx(`div`,{className:`w-[170px]`,children:o.jsxs(a,{gap:`gap-2`,children:[o.jsx(n,{label:`Purchase price (USDT)`,value:`100,952.49`,suffixButton:o.jsx(`span`,{className:`grid h-10 w-10 place-items-center rounded-[12px] bg-surface text-[11px] font-semibold`,children:`BBO`})}),o.jsx(n,{label:`Purchase price (USDT)`,value:`100,952.49`,state:`focus`}),o.jsx(n,{placeholder:`Quantity`,unit:`BTC`}),o.jsx(n,{placeholder:`Order volume`,unit:`USDT`})]})})},l=[`Trade`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Trade fields',
  parameters: { docs: { description: { story: 'Compact fields of the trade form: label inside, unit on the right. Focus is drawn when a tip points at the field.' } } },
  render: () => (
    <div className="w-[170px]">
      <Stack gap="gap-2">
        <TradeField label="Purchase price (USDT)" value="100,952.49" suffixButton={<span className="grid h-10 w-10 place-items-center rounded-[12px] bg-surface text-[11px] font-semibold">BBO</span>} />
        <TradeField label="Purchase price (USDT)" value="100,952.49" state="focus" />
        <TradeField placeholder="Quantity" unit="BTC" />
        <TradeField placeholder="Order volume" unit="USDT" />
      </Stack>
    </div>
  ),
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Trade,l as __namedExportsOrder,s as default};
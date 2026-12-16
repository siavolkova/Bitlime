import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{$ as r,Z as i,ct as a,t as o}from"./ds-BkaUrFgc.js";import{a as s,r as c,t as l}from"./_helpers-CQjE-2S-.js";var u,d,f,p,m;function h(){return(h=e((()=>{u=n(),o(),s(),d=t(),f={title:`Inputs/Amount`},p={name:`Amount`,parameters:{docs:{description:{story:`Big number with a unit, a side action and a hint line. Stake amount and P2P “I want to pay”. Percent chips go under it.`}}},render:()=>{let[e,t]=u.useState(`75%`);return d.jsxs(c,{children:[d.jsx(l,{used:`Stake SOL`,children:d.jsx(i,{label:`Amount`,value:`10`,unit:`SOL`,action:d.jsx(a,{tone:`lime`,children:`Max`}),hint:`Available 12.40 SOL · min 0.01 SOL`})}),d.jsx(r,{value:e,onChange:t}),d.jsx(l,{used:`P2P · I want to pay`,children:d.jsx(i,{label:`I want to pay`,value:`100`,action:d.jsx(a,{children:`EUR ▾`}),hint:`≈ 107.40 USDT at the best price`})}),d.jsx(l,{used:`Error`,children:d.jsx(i,{label:`Amount`,value:`0.001`,unit:`SOL`,error:`Minimum amount is 0.01 SOL`})})]})}},m=[`Amount`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Amount',
  parameters: { docs: { description: { story: 'Big number with a unit, a side action and a hint line. Stake amount and P2P “I want to pay”. Percent chips go under it.' } } },
  render: () => {
    const [p, setP] = useState('75%')
    return (
      <Stack>
        <Note used="Stake SOL"><AmountField label="Amount" value="10" unit="SOL" action={<Badge tone="lime">Max</Badge>} hint="Available 12.40 SOL · min 0.01 SOL" /></Note>
        <PercentChips value={p} onChange={setP} />
        <Note used="P2P · I want to pay"><AmountField label="I want to pay" value="100" action={<Badge>EUR ▾</Badge>} hint="≈ 107.40 USDT at the best price" /></Note>
        <Note used="Error"><AmountField label="Amount" value="0.001" unit="SOL" error="Minimum amount is 0.01 SOL" /></Note>
      </Stack>
    )
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as Amount,m as __namedExportsOrder,f as default};
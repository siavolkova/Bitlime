import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{W as r,t as i}from"./ds-BkaUrFgc.js";import{a,r as o,t as s}from"./_helpers-CQjE-2S-.js";var c,l,u,d,f;function p(){return(p=e((()=>{c=n(),i(),a(),l=t(),u={title:`Selection/Segmented`},d={name:`Segmented`,parameters:{docs:{description:{story:`**Light**: white active segment (Buy / Sell, Spot / Derivative). **Dark**: elevated active segment (Chart / Trade, My positions / Available).`}}},render:()=>{let[e,t]=c.useState(`buy`),[n,i]=c.useState(`trade`),[a,u]=c.useState(`spot`);return l.jsxs(o,{children:[l.jsx(s,{used:`Buy / Sell on the P2P screen`,children:l.jsx(r,{value:e,onChange:t,options:[{v:`buy`,label:`Buy`},{v:`sell`,label:`Sell`}]})}),l.jsx(s,{used:`Chart / Trade`,children:l.jsx(r,{tone:`dark`,value:n,onChange:i,options:[{v:`chart`,label:`Chart`},{v:`trade`,label:`Trade`}]})}),l.jsx(s,{used:`Spot / Derivative (small)`,children:l.jsx(`div`,{className:`w-[150px]`,children:l.jsx(r,{size:`sm`,tone:`dark`,value:a,onChange:u,options:[{v:`spot`,label:`Spot`},{v:`der`,label:`Derivative`}]})})})]})}},f=[`SegmentedStory`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Segmented',
  parameters: { docs: { description: { story: '**Light**: white active segment (Buy / Sell, Spot / Derivative). **Dark**: elevated active segment (Chart / Trade, My positions / Available).' } } },
  render: () => {
    const [a, setA] = useState('buy'), [b, setB] = useState('trade'), [c, setC] = useState('spot')
    return (
      <Stack>
        <Note used="Buy / Sell on the P2P screen"><Segmented value={a} onChange={setA} options={[{ v: 'buy', label: 'Buy' }, { v: 'sell', label: 'Sell' }]} /></Note>
        <Note used="Chart / Trade"><Segmented tone="dark" value={b} onChange={setB} options={[{ v: 'chart', label: 'Chart' }, { v: 'trade', label: 'Trade' }]} /></Note>
        <Note used="Spot / Derivative (small)"><div className="w-[150px]"><Segmented size="sm" tone="dark" value={c} onChange={setC} options={[{ v: 'spot', label: 'Spot' }, { v: 'der', label: 'Derivative' }]} /></div></Note>
      </Stack>
    )
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as SegmentedStory,f as __namedExportsOrder,u as default};
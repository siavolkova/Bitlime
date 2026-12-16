import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{at as n,nt as r,rt as i,t as a}from"./ds-BkaUrFgc.js";import{a as o,i as s,r as c,t as l}from"./_helpers-CQjE-2S-.js";var u,d,f,p;function m(){return(m=e((()=>{a(),o(),u=t(),d={title:`Inputs/From and to`},f={name:`From / To`,parameters:{docs:{description:{story:`Conversion and Transfer. Each side has a coin or account picker; the round button swaps them.`}}},render:()=>u.jsxs(c,{children:[u.jsxs(`div`,{children:[u.jsx(i,{side:`From`,available:`Available: 10,214.37 USDT`,onMax:()=>{},picker:u.jsx(n,{icon:s(`USDT`,28),label:`USDT`}),value:`500`}),u.jsx(r,{}),u.jsx(i,{side:`To`,picker:u.jsx(n,{icon:s(`BTC`,28),label:`BTC`}),value:`0.004952`})]}),u.jsx(l,{used:`Error · amount below the minimum`,children:u.jsxs(`div`,{children:[u.jsx(i,{side:`From`,available:`Available: 10,214.37 USDT`,onMax:()=>{},picker:u.jsx(n,{icon:s(`USDT`,28),label:`USDT`}),value:`2`,error:`Minimum amount is 5 USDT`}),u.jsx(r,{}),u.jsx(i,{side:`To`,picker:u.jsx(n,{icon:s(`BTC`,28),label:`BTC`}),value:`0.0000198`,approx:!0})]})})]})},p=[`Swap`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'From / To',
  parameters: { docs: { description: { story: 'Conversion and Transfer. Each side has a coin or account picker; the round button swaps them.' } } },
  render: () => (
    <Stack>
      <div>
        <SwapSide side="From" available="Available: 10,214.37 USDT" onMax={() => {}} picker={<TokenSelect icon={coin('USDT', 28)} label="USDT" />} value="500" />
        <SwapButton />
        <SwapSide side="To" picker={<TokenSelect icon={coin('BTC', 28)} label="BTC" />} value="0.004952" />
      </div>
      <Note used="Error · amount below the minimum">
        <div>
          <SwapSide side="From" available="Available: 10,214.37 USDT" onMax={() => {}} picker={<TokenSelect icon={coin('USDT', 28)} label="USDT" />} value="2" error="Minimum amount is 5 USDT" />
          <SwapButton />
          <SwapSide side="To" picker={<TokenSelect icon={coin('BTC', 28)} label="BTC" />} value="0.0000198" approx />
        </div>
      </Note>
    </Stack>
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Swap,p as __namedExportsOrder,d as default};
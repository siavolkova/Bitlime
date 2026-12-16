import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{H as r,t as i}from"./ds-BkaUrFgc.js";import{a,r as o,t as s}from"./_helpers-CQjE-2S-.js";var c,l,u,d,f;function p(){return(p=e((()=>{c=n(),i(),a(),l=t(),u={title:`Selection/Filter chips`},d={name:`Filter chips`,render:()=>{let[e,t]=c.useState(`Popular`),[n,i]=c.useState(`All`),[a,u]=c.useState(`All methods`);return l.jsxs(o,{children:[l.jsx(s,{used:`Favorites · Popular · New on Home and Markets`,children:l.jsx(r,{value:e,onChange:t,options:[`Favorites`,`Popular`,`New`,`Active coins`]})}),l.jsx(s,{used:`Sector filter (soft)`,children:l.jsx(r,{tone:`soft`,size:`sm`,value:n,onChange:i,options:[`All`,`Solana`,`RWA`,`Meme`,`Payments`,`AI`]})}),l.jsx(s,{used:`Payment methods (small)`,children:l.jsx(r,{size:`sm`,value:a,onChange:u,options:[`All methods`,`Revolut`,`Bank card`,`SEPA`]})})]})}},f=[`ChipsStory`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Filter chips',
  render: () => {
    const [a, setA] = useState('Popular'), [b, setB] = useState('All'), [c, setC] = useState('All methods')
    return (
      <Stack>
        <Note used="Favorites · Popular · New on Home and Markets"><Chips value={a} onChange={setA} options={['Favorites', 'Popular', 'New', 'Active coins']} /></Note>
        <Note used="Sector filter (soft)"><Chips tone="soft" size="sm" value={b} onChange={setB} options={['All', 'Solana', 'RWA', 'Meme', 'Payments', 'AI']} /></Note>
        <Note used="Payment methods (small)"><Chips size="sm" value={c} onChange={setC} options={['All methods', 'Revolut', 'Bank card', 'SEPA']} /></Note>
      </Stack>
    )
  },
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as ChipsStory,f as __namedExportsOrder,u as default};
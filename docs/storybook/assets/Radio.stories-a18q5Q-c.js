import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{U as r,t as i}from"./ds-BkaUrFgc.js";import{a,r as o}from"./_helpers-CQjE-2S-.js";var s,c,l,u,d;function f(){return(f=e((()=>{s=n(),i(),a(),c=t(),l={title:`Selection/Radio`},u={name:`Radio row`,parameters:{docs:{description:{story:`One of many: document type in verification.`}}},render:()=>{let[e,t]=s.useState(`Passport`);return c.jsx(o,{gap:`gap-2.5`,children:[`Passport`,`ID card`,`Driver’s license`,`Residence permit`].map(n=>c.jsx(r,{label:n,selected:e===n,onSelect:()=>t(n)},n))})}},d=[`Radio`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Radio row',
  parameters: { docs: { description: { story: 'One of many: document type in verification.' } } },
  render: () => {
    const [v, setV] = useState('Passport')
    return <Stack gap="gap-2.5" >{['Passport', 'ID card', 'Driver’s license', 'Residence permit'].map((t) => <RadioRow key={t} label={t} selected={v === t} onSelect={() => setV(t)} />)}</Stack>
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Radio,d as __namedExportsOrder,l as default};
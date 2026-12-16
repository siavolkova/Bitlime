import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{t as n}from"./react-D_lY8FQD.js";import{V as r,t as i}from"./ds-BkaUrFgc.js";import{a,r as o}from"./_helpers-CQjE-2S-.js";var s,c,l,u,d;function f(){return(f=e((()=>{s=n(),i(),a(),c=t(),l={title:`Selection/Checkbox`},u={name:`Checkbox`,parameters:{docs:{description:{story:`Square checkbox: TP/SL, Iceberg, Show current, terms of use.`}}},render:()=>{let[e,t]=s.useState(!0),[n,i]=s.useState(!1);return c.jsxs(o,{gap:`gap-3`,children:[c.jsx(r,{checked:e,onChange:t,label:`TP/SL`}),c.jsx(r,{checked:n,onChange:i,label:`Iceberg`}),c.jsx(r,{checked:!1,label:`I agree to Bitlime’s Terms of Use and Privacy Policy`})]})}},d=[`CheckboxStory`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Checkbox',
  parameters: { docs: { description: { story: 'Square checkbox: TP/SL, Iceberg, Show current, terms of use.' } } },
  render: () => {
    const [a, setA] = useState(true), [b, setB] = useState(false)
    return <Stack gap="gap-3"><Checkbox checked={a} onChange={setA} label="TP/SL" /><Checkbox checked={b} onChange={setB} label="Iceberg" /><Checkbox checked={false} label="I agree to Bitlime’s Terms of Use and Privacy Policy" /></Stack>
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as CheckboxStory,d as __namedExportsOrder,l as default};
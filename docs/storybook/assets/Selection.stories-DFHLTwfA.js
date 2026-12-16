import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-0DlLROT5.js";import{B as n,t as r}from"./ds-BkaUrFgc.js";import{a as i,n as a,t as o}from"./_helpers-CQjE-2S-.js";var s,c,l,u,d;function f(){return(f=e((()=>{r(),i(),s=t(),c={title:`Selection/Check circle`,component:n,args:{state:`checked`,size:26},argTypes:{state:{control:`inline-radio`,options:[`checked`,`unchecked`,`current`,`locked`]}},parameters:{docs:{description:{component:`Round check for **multi-select**: starter pairs and first steps. It is a checkbox, not a radio: several can be on at once. Single choice uses the Radio row.`}}}},l={},u={name:`States`,render:()=>s.jsx(a,{children:[`checked`,`unchecked`,`current`,`locked`].map(e=>s.jsx(o,{used:e,children:s.jsx(n,{state:e})},e))})},d=[`Playground`,`AllStates`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'States',
  render: () => (
    <Row>
      {(['checked', 'unchecked', 'current', 'locked'] as const).map((s) => <Note key={s} used={s}><CheckCircle state={s} /></Note>)}
    </Row>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as AllStates,l as Playground,d as __namedExportsOrder,c as default};
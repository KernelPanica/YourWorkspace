import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t}from"./iframe-CbJB0Rs4.js";import{A as n,h as r,i,r as a}from"./dist-ByJ-fjli.js";function o(){let[e,t]=(0,s.useState)(!0),[n,r]=(0,s.useState)(0);return(0,c.jsx)(`div`,{style:{padding:16},children:e?(0,c.jsx)(a,{tone:`error`,title:`Could not save changes`,description:`Retry attempts: ${n}`,onDismiss:()=>t(!1),dismissLabel:`Dismiss error`,actions:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{onClick:()=>r(e=>e+1),children:`Retry`}),(0,c.jsx)(i,{variant:`secondary`,onClick:()=>t(!1),children:`Cancel`})]})}):(0,c.jsx)(i,{onClick:()=>t(!0),children:`Show banner`})})}var s,c,l,u,d,f,p;function m(){return(m=e((()=>{s=t(),r(),c=n(),l={title:`Basic GUI/Banner`,component:a},u={args:{title:`Notice`},render:()=>(0,c.jsx)(`div`,{style:{display:`grid`,gap:16,padding:16},children:[`light`,`dark`].map(e=>(0,c.jsx)(`div`,{"data-yws-theme":e,style:{display:`grid`,gap:16,padding:16,background:`var(--yws-color-surface)`},children:[`neutral`,`info`,`success`,`warning`,`error`,`tip`].map(t=>(0,c.jsx)(a,{tone:t,title:`${e}: ${t}`,description:`Changes are saved automatically. You can review the latest activity at any time.`,actions:(0,c.jsx)(i,{variant:`secondary`,size:`sm`,children:`View activity`})},t))},e))})},d={args:{title:`Could not save changes`},render:()=>(0,c.jsx)(o,{})},f={args:{title:`Changes saved`,description:`Your changes are available to the team.`,color:`#565449`,tone:`success`},argTypes:{color:{control:`text`}},render:e=>(0,c.jsx)(`div`,{style:{display:`grid`,gap:16},children:[`light`,`dark`].map(t=>(0,c.jsx)(`div`,{"data-yws-theme":t,children:(0,c.jsx)(a,{...e,onDismiss:()=>{},actions:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{children:`Open`}),(0,c.jsx)(i,{variant:`secondary`,children:`Details`})]})})},t))})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Notice"
  },
  render: () => <div style={{
    display: "grid",
    gap: 16,
    padding: 16
  }}>
    {(["light", "dark"] as const).map(theme => <div key={theme} data-yws-theme={theme} style={{
      display: "grid",
      gap: 16,
      padding: 16,
      background: "var(--yws-color-surface)"
    }}>
      {(["neutral", "info", "success", "warning", "error", "tip"] as BannerTone[]).map(tone => <Banner key={tone} tone={tone} title={\`\${theme}: \${tone}\`} description="Changes are saved automatically. You can review the latest activity at any time." actions={<Button variant="secondary" size="sm">View activity</Button>} />)}
    </div>)}
  </div>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Could not save changes"
  },
  render: () => <DismissibleExample />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Changes saved",
    description: "Your changes are available to the team.",
    color: "#565449",
    tone: "success"
  },
  argTypes: {
    color: {
      control: "text"
    }
  },
  render: args => <div style={{
    display: "grid",
    gap: 16
  }}>
    {(["light", "dark"] as const).map(theme => <div key={theme} data-yws-theme={theme}>
      <Banner {...args} onDismiss={() => {}} actions={<><Button>Open</Button><Button variant="secondary">Details</Button></>} />
    </div>)}
  </div>
}`,...f.parameters?.docs?.source}}},p=[`Tones`,`Dismissible`,`CustomColor`]})))()}m();export{f as CustomColor,d as Dismissible,u as Tones,p as __namedExportsOrder,l as default};
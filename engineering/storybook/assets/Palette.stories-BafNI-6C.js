import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,a as n,h as r,i,m as a,n as o,o as s}from"./dist-ByJ-fjli.js";var c,l,u,d;function f(){return(f=e((()=>{r(),c=t(),l={title:`Basic GUI/Palette`},u={render:()=>(0,c.jsx)(`div`,{style:{display:`grid`,gap:24},children:[`light`,`dark`].map(e=>(0,c.jsxs)(`section`,{"data-yws-theme":e,style:{padding:24,color:`var(--yws-color-text)`,background:`var(--yws-color-surface)`,fontFamily:`var(--yws-font-sans)`},children:[(0,c.jsxs)(`h2`,{children:[e===`light`?`Light`:`Dark`,` · Рабочее пространство`]}),(0,c.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12,marginBottom:24},children:[`ink`,`olive`,`sand`,`cream`].map((e,t)=>(0,c.jsx)(`div`,{style:{padding:16,minWidth:96,border:`1px solid var(--yws-color-border-strong)`,background:`var(--yws-brand-${e})`,color:t<2?`var(--yws-brand-cream)`:`var(--yws-brand-ink)`},children:e},e))}),(0,c.jsxs)(n,{title:`Shared controls`,children:[(0,c.jsx)(a,{label:`Название · Title`,defaultValue:`Проект Workspace`}),(0,c.jsx)(s,{label:`Готово · Ready`,defaultChecked:!0}),(0,c.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12},children:[(0,c.jsx)(i,{children:`Сохранить · Save`}),(0,c.jsx)(i,{variant:`secondary`,children:`Отмена · Cancel`}),(0,c.jsx)(o,{tone:`success`,children:`Готово`}),(0,c.jsx)(o,{tone:`warning`,children:`Внимание`}),(0,c.jsx)(o,{tone:`danger`,children:`Ошибка`})]})]})]},e))})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 24
  }}>
    {(["light", "dark"] as const).map(theme => <section key={theme} data-yws-theme={theme} style={{
      padding: 24,
      color: "var(--yws-color-text)",
      background: "var(--yws-color-surface)",
      fontFamily: "var(--yws-font-sans)"
    }}>
      <h2>{theme === "light" ? "Light" : "Dark"} · Рабочее пространство</h2>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        marginBottom: 24
      }}>
        {(["ink", "olive", "sand", "cream"] as const).map((name, index) => <div key={name} style={{
          padding: 16,
          minWidth: 96,
          border: "1px solid var(--yws-color-border-strong)",
          background: \`var(--yws-brand-\${name})\`,
          color: index < 2 ? "var(--yws-brand-cream)" : "var(--yws-brand-ink)"
        }}>{name}</div>)}
      </div>
      <Card title="Shared controls">
        <TextField label="Название · Title" defaultValue="Проект Workspace" />
        <Checkbox label="Готово · Ready" defaultChecked />
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12
        }}>
          <Button>Сохранить · Save</Button><Button variant="secondary">Отмена · Cancel</Button>
          <Badge tone="success">Готово</Badge><Badge tone="warning">Внимание</Badge><Badge tone="danger">Ошибка</Badge>
        </div>
      </Card>
    </section>)}
  </div>
}`,...u.parameters?.docs?.source}}},d=[`Reference`]})))()}f();export{u as Reference,d as __namedExportsOrder,l as default};
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{A as t,a as n,c as r,d as i,h as a,i as o}from"./dist-ByJ-fjli.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),s=t(),c={title:`Basic GUI/Pages`},l={render:()=>(0,s.jsx)(r,{title:`Пространства`,description:`Доступные рабочие пространства`,actions:(0,s.jsx)(o,{children:`Создать`}),children:(0,s.jsx)(n,{title:`Производство`,children:`Задачи продуктовых команд.`})})},u={render:()=>(0,s.jsx)(i,{title:`Настройки доски`,description:`Изменения вступают в силу после сохранения`,children:(0,s.jsx)(n,{title:`Фильтр`,children:`Редактирование фильтра TQL.`})})},d={render:()=>(0,s.jsx)(r,{title:`Пространства`,state:{kind:`loading`,title:`Загружаем пространства`}})},f={render:()=>(0,s.jsx)(r,{title:`Пространства`,state:{kind:`empty`,title:`Пространств пока нет`,action:(0,s.jsx)(o,{children:`Создать`})}})},p={render:()=>(0,s.jsx)(r,{title:`Пространства`,state:{kind:`error`,title:`Не удалось загрузить пространства`,action:(0,s.jsx)(o,{children:`Повторить`})}})},m={render:()=>(0,s.jsx)(i,{title:`Настройки доски`,state:{kind:`forbidden`,title:`Нет доступа к настройкам`}})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <ListPage title="Пространства" description="Доступные рабочие пространства" actions={<Button>Создать</Button>}>
      <Card title="Производство">Задачи продуктовых команд.</Card>
    </ListPage>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <SettingsPage title="Настройки доски" description="Изменения вступают в силу после сохранения">
      <Card title="Фильтр">Редактирование фильтра TQL.</Card>
    </SettingsPage>
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ListPage title="Пространства" state={{
    kind: "loading",
    title: "Загружаем пространства"
  }} />
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <ListPage title="Пространства" state={{
    kind: "empty",
    title: "Пространств пока нет",
    action: <Button>Создать</Button>
  }} />
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <ListPage title="Пространства" state={{
    kind: "error",
    title: "Не удалось загрузить пространства",
    action: <Button>Повторить</Button>
  }} />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <SettingsPage title="Настройки доски" state={{
    kind: "forbidden",
    title: "Нет доступа к настройкам"
  }} />
}`,...m.parameters?.docs?.source}}},h=[`List`,`Settings`,`Loading`,`Empty`,`Error`,`Forbidden`]})))()}g();export{f as Empty,p as Error,m as Forbidden,l as List,d as Loading,u as Settings,h as __namedExportsOrder,c as default};
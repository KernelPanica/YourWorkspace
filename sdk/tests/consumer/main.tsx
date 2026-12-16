import { createRoot } from "react-dom/client";
import { themes } from "@yourworkspace/tokens";
import { AppShell, Button, Card, ListPage } from "@yourworkspace/ui";
import "@yourworkspace/tokens/styles.css";
import "@yourworkspace/ui/styles.css";

document.documentElement.dataset.ywsTheme = themes[1];
createRoot(document.getElementById("root")!).render(
  <AppShell productName="SDK consumer" navigation={[{ id: "list", label: "List", href: "/", active: true }]}>
    <ListPage title="Example">
      <Card title="First item"><Button type="button">Open</Button></Card>
    </ListPage>
  </AppShell>,
);

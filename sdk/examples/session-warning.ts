import {freezeSessionDrafts, startSessionHeartbeat} from '../starter/ui/session-heartbeat.js';
import '../starter/ui/session-heartbeat.css';

/** Mount after authentication. Dispose on navigation or sign-out. */
export function watchEditor(editor: HTMLElement, signInHref: () => string) {
  const session = startSessionHeartbeat({
    signInHref,
    retainEditor: () => editor.isConnected,
    onExpire(retainingEditor) {
      if (retainingEditor) freezeSessionDrafts();
      else location.assign(signInHref());
    },
  });
  return () => session.stop();
}

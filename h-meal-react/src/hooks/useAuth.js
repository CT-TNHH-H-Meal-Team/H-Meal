import { useEffect, useState } from "react";
import * as auth from "../lib/auth.js";

// enabled: đã cấu hình Firebase và tải thành công; user: người đang đăng nhập (hoặc null)
export function useAuth() {
  const [state, setState] = useState({ enabled: false, user: null });

  useEffect(() => {
    let alive = true;
    let off = null;
    auth.initAuth((user) => alive && setState((s) => ({ ...s, user }))).then((unsub) => {
      if (!alive) return unsub?.();
      off = unsub;
      setState((s) => ({ ...s, enabled: Boolean(unsub) }));
    });
    return () => { alive = false; off?.(); };
  }, []);

  return state;
}

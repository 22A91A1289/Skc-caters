import { useEffect, useState } from "react";
import { readCache, setCachedData } from "./cache.js";
import menuSnapshot from "../data/menuSnapshot.json";
import { MENU_API } from "../data/menus.js";

/*
 * Menu categories, available instantly: the last saved copy (or the copy
 * bundled with the site) renders first, then fresh data from the server
 * quietly replaces it once it arrives.
 */
export default function useMenuData() {
  const [menu, setMenu] = useState(() => readCache("menu") || menuSnapshot);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(MENU_API, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) return;
        setMenu(data);
        setCachedData("menu", data);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") console.error("Menu refresh failed", err);
      });
    return () => ctrl.abort();
  }, []);

  return menu;
}

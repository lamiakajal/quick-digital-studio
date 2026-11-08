import { test } from "node:test";
import assert from "node:assert/strict";
import { THEME_STORAGE_KEY, themeInitScript } from "../src/lib/theme";

interface Outcome {
  dark: boolean;
  scheme: string;
}

/** Runs the inline init script against fake browser objects. */
function runScript(options: { stored?: string | null; prefersDark?: boolean; storageThrows?: boolean }): Outcome {
  const classes = new Set<string>();
  const root = {
    classList: {
      toggle(name: string, force: boolean) {
        if (force) classes.add(name);
        else classes.delete(name);
      },
    },
    style: { colorScheme: "" },
  };
  const fakeLocalStorage = {
    getItem(key: string): string | null {
      if (options.storageThrows) throw new Error("storage blocked");
      assert.equal(key, THEME_STORAGE_KEY);
      return options.stored ?? null;
    },
  };
  const fakeWindow = { matchMedia: () => ({ matches: Boolean(options.prefersDark) }) };
  const fakeDocument = { documentElement: root };

  new Function("localStorage", "window", "document", themeInitScript)(fakeLocalStorage, fakeWindow, fakeDocument);
  return { dark: classes.has("dark"), scheme: root.style.colorScheme };
}

test("a stored dark theme wins over a light system preference", () => {
  assert.deepEqual(runScript({ stored: "dark", prefersDark: false }), { dark: true, scheme: "dark" });
});

test("a stored light theme wins over a dark system preference", () => {
  assert.deepEqual(runScript({ stored: "light", prefersDark: true }), { dark: false, scheme: "light" });
});

test("without a stored theme the system preference is used", () => {
  assert.deepEqual(runScript({ prefersDark: true }), { dark: true, scheme: "dark" });
  assert.deepEqual(runScript({ prefersDark: false }), { dark: false, scheme: "light" });
});

test("blocked storage never throws and leaves the page untouched", () => {
  assert.doesNotThrow(() => runScript({ storageThrows: true }));
  assert.deepEqual(runScript({ storageThrows: true }), { dark: false, scheme: "" });
});

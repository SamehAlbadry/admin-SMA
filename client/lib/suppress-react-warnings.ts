// Suppress noisy React warnings from third-party libraries in development only.
// Specifically filters the defaultProps deprecation warning emitted by React for
// Recharts components (e.g., XAxis, YAxis) which we do not control.

if (import.meta.env.DEV) {
  const originalError = console.error;
  const originalWarn = console.warn;

  const shouldSuppress = (args: unknown[]) => {
    const [first, ...rest] = args as unknown[];
    if (typeof first === "string" && first.includes("Support for defaultProps will be removed from function components")) {
      // Optionally ensure it's from Recharts axes to avoid over-suppressing
      const context = rest.filter((x) => typeof x === "string").join(" ");
      if (context.includes("XAxis") || context.includes("YAxis") || context.includes("recharts")) {
        return true;
      }
    }
    return false;
  };

  console.error = (...args: unknown[]) => {
    if (shouldSuppress(args)) return;
    originalError(...(args as Parameters<typeof originalError>));
  };

  console.warn = (...args: unknown[]) => {
    if (shouldSuppress(args)) return;
    originalWarn(...(args as Parameters<typeof originalWarn>));
  };
}

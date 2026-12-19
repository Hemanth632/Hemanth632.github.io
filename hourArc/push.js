/* Imported by the one Workbox service worker. Never navigate to a URL from a message. */
self.addEventListener("push", (event) => {
  event.waitUntil(
    (async () => {
      let payload = {};
      try {
        payload = event.data.json() || {};
      } catch {
        /* Always display incoming web pushes. */
      }
      await self.registration.showNotification(payload.title || "hourArc", {
        body: payload.body || "Open the app to check your notifications.",
        icon: "/192.png",
        tag: payload.id,
        data: { shift: payload.shift },
      });
      if (payload.badge && self.navigator.setAppBadge)
        await self.navigator.setAppBadge(payload.badge).catch(() => {});
      const tabs = await self.clients.matchAll({ type: "window" });
      for (const client of tabs)
        client.postMessage({ type: "ledger-notification" });
    })(),
  );
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const shift = event.notification.data?.shift;
  const query =
    typeof shift === "string" && /^[a-f0-9-]{36}$/i.test(shift)
      ? "shift=" + encodeURIComponent(shift)
      : "notifications=1";
  event.waitUntil(
    self.clients.openWindow(new URL("/?" + query, self.location.origin).href),
  );
});

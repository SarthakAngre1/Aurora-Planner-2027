self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Receive push notifications
self.addEventListener("push", (event) => {
  let data = {
    title: "Aurora Planner",
    body: "You have a new reminder!",
    url: "/"
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    data: {
      url: data.url
    }
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title,
      options
    )
  );
});

// Open Aurora when notification is tapped
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  let target = new URL("/", self.location.origin);

  try {
    const url = new URL(
      event.notification.data?.url || "/",
      self.location.origin
    );

    if (url.origin === self.location.origin) {
      target = url;
    }
  } catch {}

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async (clients) => {
      for (const client of clients) {
        if (client.url === target.href) {
          return client.focus();
        }
      }

      return self.clients.openWindow(target.href);
    })
  );
});self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Receive push notifications
self.addEventListener("push", (event) => {
  let data = {
    title: "Aurora Planner",
    body: "You have a new reminder!",
    url: "/"
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    data: {
      url: data.url
    }
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title,
      options
    )
  );
});

// Open Aurora when notification is tapped
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  let target = new URL("/", self.location.origin);

  try {
    const url = new URL(
      event.notification.data?.url || "/",
      self.location.origin
    );

    if (url.origin === self.location.origin) {
      target = url;
    }
  } catch {}

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async (clients) => {
      for (const client of clients) {
        if (client.url === target.href) {
          return client.focus();
        }
      }

      return self.clients.openWindow(target.href);
    })
  );
});

self.addEventListener("install", () => {
  console.log("Service Worker Installed");
});

self.addEventListener("push", function(event) {
  const data = event.data ? event.data.json() : {};

  self.registration.showNotification("🚨 Motion Alert", {
    body: data.body || "ESP32 detected motion",
    icon: "https://cdn-icons-png.flaticon.com/512/565/565547.png"
  });
});
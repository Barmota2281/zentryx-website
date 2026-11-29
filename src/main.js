import { createApp } from "vue";
import App from "./App.vue";
import router from "./router.js";
import { initAnalytics } from "./utils/analytics.js";
import "./assets/main.css";

const app = createApp(App);

app.use(router);
initAnalytics(router);

app.mount("#app");
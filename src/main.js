import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

import "bootstrap/dist/css/bootstrap.min.css"; // ✅ REQUIRED
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // optional (modal, dropdown)
import "bootstrap-icons/font/bootstrap-icons.css"; // boostrap icon

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './assets/css/main.css';

import App from './App.vue'
import router from './router'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/assets/main.css"

import BaseButton from './components/base/BaseButton.vue'
import BaseInput from './components/base/BaseInput.vue'
import BaseModal from './components/base/BaseModal.vue'
import BaseSelect from './components/base/BaseModal.vue'
import BaseTable from './components/base/BaseTable.vue'
import BaseComponents from "@/plugins/base-components";


const app = createApp(App)

app.component('BaseButton', BaseButton)
app.component('BaseInput', BaseInput)
app.component('BaseModal', BaseModal)
app.component("BaseSelect", BaseSelect);
app.component("BaseTable", BaseTable);

app.use(createPinia())
app.use(router)
app.use(BaseComponents);

app.mount('#app')

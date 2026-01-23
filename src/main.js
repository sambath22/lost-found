import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './assets/css/main.css';
import BaseButton from './components/button/BaseButton.vue';
import BaseInput from './components/button/BaseInput.vue';
import BaseModal from './components/button/BaseModal.vue';
import BaseSelect from './components/button/BaseSelect.vue';
import BaseTable from './components/button/BaseTable.vue';

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.component('BaseButton', BaseButton)
app.component('BaseInput', BaseInput)
app.component('BaseModal', BaseModal)
app.component("BaseSelect", BaseSelect);
app.component("BaseTable", BaseTable);

app.use(createPinia())
app.use(router)

app.mount('#app')

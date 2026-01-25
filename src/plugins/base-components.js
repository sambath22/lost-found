import BaseButton from "@/components/base/BaseButton.vue";
import BaseInput from "@/components/base/BaseInput.vue";
import BaseModal from "@/components/base/BaseModal.vue";
import BaseSelect from "@/components/base/BaseSelect.vue";
import BaseTable from "@/components/base/BaseTable.vue";

export default {
  install(app) {
    app.component("BaseButton", BaseButton);
    app.component("BaseInput", BaseInput);
    app.component("BaseModal", BaseModal);
    app.component("BaseSelect", BaseSelect);
    app.component("BaseTable", BaseTable);
  },
};

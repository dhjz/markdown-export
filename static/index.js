const app = Vue.createApp({
    data() {
        return {
            message: 'Hello Vue 3!'
        };
    }
});

app.use(ElementPlus);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
var vueApp = app.mount('#app');
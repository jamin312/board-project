import { createApp } from "vue";
import App from "./App.vue";

createApp(App).mount("#app");

window.Kakao.init("24b50cf5ad2ca40f253a5c8307da2dc6"); // 카카오 로그인 위해서 키

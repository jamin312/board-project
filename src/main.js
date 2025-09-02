import { createApp } from "vue";
import App from "./App.vue";
import store from "./store";

// .use()는 플러그인을 애플리케이션에 등록하는 메서드
createApp(App).use(store).mount("#app");

window.Kakao.init("24b50cf5ad2ca40f253a5c8307da2dc6"); // 카카오 로그인 위해서 키

<template>
  <div class="container">
    <h3>초간단 게시판</h3>
    <p v-if="!this.$store.state.logId">로그인 후 이용 가능.</p>
    <div v-else>
      <PostForm @add-post="addPost">
        <template v-slot:header>
          <div>Header</div>
        </template>
        <template #default>
          <p>이름없는 slot</p>
        </template>
        <template v-slot:footer>
          <div>&copy;since 1990</div>
        </template>
      </PostForm>
    </div>
    <hr />
    <PostList v-bind:posts="posts" />

    <a @click="kakaoLogin" class="kakao-login-btn">
      <img src="./assets/kakao_logo.png" />
    </a>
  </div>
</template>

<script>
import PostForm from "./components/PostForm.vue"; // 등록
import PostList from "./components/PostList.vue"; // 목록

export default {
  // Options API 방식 (객체 활용) / CompositionAPI 방식 (함수 기반)
  name: "App",
  components: {
    PostForm,
    PostList,
  },
  data() {
    return {
      // user: "", // 문자열 => 정적
      // uid: {
      //   id: "",
      //   name: "",
      // }, // 객체 => 반응형 처럼 // provide 방식
      // posts: [],
    };
  },
  computed: {
    // 계산된 속성
    posts() {
      return this.$store.getters.getBoardList;
    },
  },
  methods: {
    addPost(payload) {
      this.posts.push({
        id: this.posts.length + 1,
        title: payload.title,
        content: payload.content,
        date: new Date().toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      });
    },
    kakaoLogin() {
      window.Kakao.Auth.login({
        scope: "profile_nickname, account_email",
        success: this.getKakaoAccount,
      });
    },
    getKakaoAccount() {
      window.Kakao.API.request({
        url: "/v2/user/me",
        success: (res) => {
          console.log(res);
          const kakao_account = res.kakao_account;
          const nickname = kakao_account.profile.nickname;
          const email = kakao_account.email;
          console.log("nickname:", nickname);
          console.log("email:", email);
          alert("로그인 성공");
          // this.user = { id: email, name: nickname }; // 참조 자체를 새로운 값
          // this.uid.id = email; // provide 방식
          // this.uid.name = nickname; // provide 방식
          this.$store.commit("setId", email); // vuex 방식
        },
        fail: (error) => {
          console.log(error);
        },
      });
    },
  },
  provide() {
    return {
      // App.vue > PostList.vue > PostItem.vue (중간 단계 생략)
      // provide()로 넘긴 값이 기본적으로 반응형이 아님.
      uid: this.uid,
    };
  },
  mounted() {
    console.log(this.$store.state.boardList);
  },
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.container {
  position: relative; /* absolute 배치의 기준 */
}

.kakao-login-btn {
  position: absolute;
  top: 0;
  right: 0;
  padding: 10px;
  cursor: pointer;
}
</style>

<template>
  <div>
    <h3>{{ msg }}</h3>
    <slot name="header"></slot>
    <form @submit.prevent="handleSubmit" class="post-form">
      <div class="form-group">
        <label for="title">제목</label>
        <input type="text" id="title" v-model="title" required />
      </div>
      <div class="form-group">
        <label for="content">내용</label>
        <textarea id="content" v-model="content" rows="4" required></textarea>
      </div>
      <button type="submit">글 등록</button>
    </form>
    <slot></slot>
    <slot name="footer"></slot>
  </div>
</template>

<script>
export default {
  data() {
    return {
      msg: "게시글 작성",
      title: "",
      content: "",
    };
  },
  computed: {
    boardNo() {
      return this.$store.getters.getBoardNo;
    },
    logId() {
      return this.$store.getters.getLogId;
    },
  },
  methods: {
    handleSubmit() {
      let post = {
        id: this.boardNo,
        title: this.title,
        content: this.content,
        date: new Date().toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        writer: this.logId,
      };
      // this.$emit("add-post", post);
      // this.$store.commit("mutation이름", 데이터);
      // this.$store.commit("addBoard", post); // mutations 정의된 함수
      this.$store.dispatch("saveBoard", post); // actions 정의된 함수
      // 입력 필드 초기화
      this.title = "";
      this.content = "";
    },
  },
};
</script>

<style scoped>
.post-form {
  max-width: 600px; /* 폭 제한 */
  margin: 40px auto; /* 가운데 배치 */
  padding: 28px 32px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08); /* 카드 느낌 */
  transition: box-shadow 0.3s ease;
}

.post-form:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

input,
textarea {
  width: 100%;
  padding: 12px 14px;
  font-size: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus,
textarea:focus {
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.2);
  outline: none;
}

button {
  width: 100%;
  padding: 14px 20px;
  background: #42b983;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.1s ease;
}

button:hover {
  background: #369d6f;
}

button:active {
  transform: scale(0.98);
}
</style>

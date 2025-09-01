<template>
  <div>
    <h3>{{ msg }}</h3>
    <p v-if="posts.length == 0" class="empty-message">
      <span class="icon">📝</span>
      게시글이 없습니다.<br />
      <strong>첫 게시글을 작성해보세요!</strong>
    </p>
    <div v-else>
      <PostItem v-for="post in posts" :key="post.id" :post="post" />
    </div>
  </div>
</template>

<script>
import PostItem from "./PostItem.vue";
export default {
  data() {
    return {
      msg: "게시글 목록",
    };
  },
  props: {
    posts: {
      type: Array,
      default: function () {
        return [];
      },
    },
  },
  components: {
    PostItem,
  },
};
</script>

<style scoped>
.empty-message {
  margin: 40px auto;
  padding: 24px 32px;
  max-width: 500px;
  text-align: center;
  border: 2px dashed #ccc;
  border-radius: 12px;
  background: #fafafa;
  color: #555;
  font-size: 16px;
  line-height: 1.6;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.empty-message:hover {
  border-color: #42b983;
  background: #f0fff8;
  color: #333;
}

.empty-message .icon {
  display: block;
  font-size: 32px;
  margin-bottom: 12px;
}
</style>

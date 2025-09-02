<template>
  <div class="post-item">
    <h3 class="post-title">{{ post.title }}</h3>
    <p class="post-content">{{ post.content }}</p>
    <div class="post-meta">
      <span class="post-author">작성자 : {{ post.writer }}</span>
      <span class="post-date">작성일 : {{ post.date }}</span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      msg: "",
    };
  },
  props: {
    post: { type: Object, default: () => {} },
  },
  inject: ["uid"],
};
</script>

<style>
.post-item {
  width: 80%;
  max-width: 600px;
  margin: 20px auto;
  padding: 20px 24px;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease, transform 0.2s ease;

  /* 전체 왼쪽 정렬 */
  text-align: left;
}

.post-item:hover {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

/* 제목 */
.post-item h3,
.post-title {
  margin: 0 0 12px;
  font-size: 24px; /* 좀 더 크게 */
  color: #2c3e50;
  font-weight: 700;
  padding-bottom: 6px;
  border-bottom: 2px solid #42b983; /* 제목 아래 초록색 라인 */
}

/* 내용 */
.post-item p,
.post-content {
  margin: 0 0 16px;
  padding: 12px 16px;
  background: #f9f9f9; /* 연한 회색 배경 */
  border-left: 4px solid #42b983; /* 왼쪽 강조 라인 */
  font-size: 16px;
  color: #333;
  line-height: 1.7;
  border-radius: 6px;
}

/* 작성자 + 작성일자 묶음 */
.post-meta {
  display: flex;
  justify-content: space-between; /* 좌-우 배치 */
  font-size: 14px;
  color: #666;
  border-top: 1px solid #eee;
  padding-top: 8px;
  margin-top: 12px;
}

/* 작성자 강조 */
.post-author,
.post-uid {
  font-weight: 600;
  color: #42b983; /* Vue 테마 초록 */
  margin-top: 4px;
  font-size: 14px;
}

/* 작성일자 */
.post-date {
  font-style: italic;
  font-size: 13px;
  color: #888;
}
</style>

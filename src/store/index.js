// store : 앱 전체에서 공유하는 데이터 저장소
import { createStore } from "vuex";

export default createStore({
  state: {
    boardList: [
      {
        id: 1,
        title: "게시글 1번",
        content: "등록 연습",
        date: new Date().toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
        writer: "user01",
      },
    ],
    logId: "", // 로그인 정보 저장
  },
  // mutations : state를 변경하는 유일한 방법 (동기적)
  mutations: {
    addBoard(state, post) {
      state.boardList.push(post);
    },
    setId(state, id) {
      state.logId = id;
    },
  },
  // 비동기 로직 처리 후 mutation을 호출
  // 액션 함수의 첫 번째 인자 = context
  // context 안에 { state, getters, commit, dispatch, rootState, rootGetters }
  actions: {
    saveBoard({ commit }, post) {
      commit("addBoard", post);
    },
  },
  // getters : state를 가공해서 가져오는 함수
  getters: {
    // state는 export 안의 state를 의미
    getBoardList(state) {
      return state.boardList;
    },
    getBoardNo(state) {
      return state.boardList.length + 1;
    },
    getLogId(state) {
      return state.logId;
    },
  },
});

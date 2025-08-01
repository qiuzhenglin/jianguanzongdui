<template>
  <div class="content-top">
    <!-- 上方按钮，电子地图，全景监房动态 -->
    <div class="content-top-box">
      <div
        :class="contentBtnShow1 == true ? 'item1-active' : 'item1'"
        @click="contenFn(1)"
      >
        <img
          src="../assets/img/电子地图-默认@2x.webp"
          alt=""
          v-show="!contentBtnShow1"
        />
        <img
          src="../assets/img/电子地图-选中@2x.webp"
          alt=""
          v-show="contentBtnShow1"
        />
        <div>电子地图</div>
      </div>
      <div
        :class="contentBtnShow2 == true ? 'item2-active' : 'item2'"
        @click="contenFn(2)"
      >
        <img
          src="../assets/img/全景监防-默认@2x.webp"
          alt=""
          v-show="!contentBtnShow2"
        />
        <img
          src="../assets/img/全景动图-选中@2x.webp"
          alt=""
          v-show="contentBtnShow2"
        />
        <div>全景监防动态</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import useUserInfoStore from "../store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
const userInfoStore = useUserInfoStore();
const { contentBtnShow1, contentBtnShow2 } = storeToRefs(userInfoStore);
const contenFn = (val) => {
  if (val == 1) {
    contentBtnShow1.value = true;
    contentBtnShow2.value = false;
  }
  if (val == 2) {
    contentBtnShow1.value = false;
    contentBtnShow2.value = true;
  }
};
</script>

<style lang="scss" scoped>
.content-top {
  width: 100vw;
  height: 40px;
  .content-top-box {
    width: 306px;
    height: 40px;
    margin: auto;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    .item1 {
      width: 145px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      //   border: 1px solid red;
      background-image: url("../assets/img/默认@2x.webp");
      background-size: 100% 100%;
      cursor: pointer;
      img {
        width: 18px;
        height: 18px;
      }
      div {
        font-size: 16px;
        color: #d6f6ff;
        margin-left: 3px;
      }
    }
    .item1-active {
      width: 145px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-image: url("../assets/img/选中@2x.webp");
      background-size: 100% 100%;
      cursor: pointer;
      img {
        width: 18px;
        height: 18px;
      }
      div {
        font-size: 16px;
        color: #fff5d6;
        margin-left: 3px;
      }
    }
    .item2 {
      width: 145px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      //   border: 1px solid red;
      background-image: url("../assets/img/默认@2x.webp");
      background-size: 100% 100%;
      cursor: pointer;
      img {
        width: 16px;
        height: 18px;
      }
      div {
        font-size: 16px;
        color: #d6f6ff;
        margin-left: 3px;
      }
    }
    .item2-active {
      width: 145px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-image: url("../assets/img/选中@2x.webp");
      background-size: 100% 100%;
      cursor: pointer;
      img {
        width: 16px;
        height: 18px;
      }
      div {
        font-size: 16px;
        color: #fff5d6;
        margin-left: 3px;
      }
    }
  }
}
</style>
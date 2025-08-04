<template>
  <div class="bottom">
    <!-- 底部 -->
    <div class="content">
      <div class="btn-box">
        <div
          :class="btnvalue == '1' ? 'btn-box-active' : 'btn1-box'"
          @click="tabBtn('1')"
        >
          羁押动态
        </div>
        <div
          :class="btnvalue == '2' ? 'btn-box-active' : 'btn2-box'"
          @click="tabBtn('2')"
        >
          安全态势
        </div>
        <div
          :class="btnvalue == '3' ? 'btn-box-active' : 'btn3-box'"
          @click="tabBtn('3')"
        >
          设备态势
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import useUserInfoStore from "@/store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
// import router from "../router/index";
const userInfoStore = useUserInfoStore();
const { btnvalue, contentBtnShow1, contentBtnShow2 } =
  storeToRefs(userInfoStore); // 响应式数据
import { useRouter } from "vue-router";
const router = useRouter();
const tabBtn = (val) => {
  btnvalue.value = val;
  if (val == "1") {
    contentBtnShow1.value = true;
    contentBtnShow2.value = false;
    router.push({
      name: "home",
    });
  }
  if (val == "2") {
    contentBtnShow1.value = true;
    contentBtnShow2.value = false;
    router.push({
      name: "anquansituation",
    });
  }
  if (val == "3") {
    contentBtnShow1.value = true;
    contentBtnShow2.value = false;
    router.push({
      name: "devicesituation",
    });
  }
};
</script>

<style lang="scss" scoped>
.bottom {
  width: 100%;
  height: 200px;
  //   border: 1px solid red;
  .content {
    width: 1200px;
    height: 200px;
    background-image: url("../assets/img/底座@2x.webp");
    background-size: 100% 100%;
    margin: auto;
    position: relative;
    .btn-box {
      width: 600px;
      height: 80px;
      margin: auto;
      display: flex;
      justify-content: space-between;
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      margin: auto;
      top: 95px;
      cursor: pointer;
      .btn-box-active {
        width: 116px;
        height: 80px;
        background-image: url("../assets/img/亮黄选中底座@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 20px;
        color: #fffcf3;
        text-shadow: 0px 3px 10px #f4c345;
        text-align: center;
        box-sizing: border-box;
        padding-top: 15px;
        cursor: pointer;
      }
      .btn1-box {
        width: 116px;
        height: 80px;
        background-image: url("../assets/img/暗蓝未选中底座@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 20px;
        color: #d6f6ff;
        text-align: center;
        box-sizing: border-box;
        padding-top: 15px;
        cursor: pointer;
      }
      .btn2-box {
        width: 116px;
        height: 80px;
        background-image: url("../assets/img/暗蓝未选中底座@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 20px;
        color: #d6f6ff;
        text-align: center;
        box-sizing: border-box;
        padding-top: 15px;
        cursor: pointer;
      }
      .btn3-box {
        width: 116px;
        height: 80px;
        background-image: url("../assets/img/暗蓝未选中底座@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 20px;
        color: #d6f6ff;
        text-align: center;
        box-sizing: border-box;
        padding-top: 15px;
        cursor: pointer;
      }
    }
  }
}
</style>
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
    <div class="slect-box" v-if="contentBtnShow2">
      <div class="slect-1">
        <el-tree-select
          v-model="jiankongval1"
          :data="data"
          :render-after-expand="false"
          show-checkbox
          style="width: 180px"
        />
      </div>
      <div class="slect-2">
        <el-tree-select
          v-model="jiankongval2"
          :data="data"
          :render-after-expand="false"
          show-checkbox
          style="width: 180px"
        />
      </div>
    </div>
    <div class="video-big-box" v-if="contentBtnShow2">
      <div class="video-box">
        <div class="video">
          <div class="video-title-box">
            <div class="video-img">
              <img src="../assets/img/摄像头-在线@2x.webp" alt="" />
            </div>
            <div class="video-text">女子监室</div>
          </div>
          <div class="icon">
            <img src="../assets/img/无视频@2x.webp" alt="" />
          </div>
        </div>
      </div>
      <div class="video-box">
        <div class="video">
          <div class="video-title-box">
            <div class="video-img">
              <img src="../assets/img/摄像头-在线@2x.webp" alt="" />
            </div>
            <div class="video-text">女子监室</div>
          </div>
          <div class="icon">
            <img src="../assets/img/无视频@2x.webp" alt="" />
          </div>
        </div>
      </div>
      <div class="video-box">
        <div class="video">
          <div class="video-title-box">
            <div class="video-img">
              <img src="../assets/img/摄像头-在线@2x.webp" alt="" />
            </div>
            <div class="video-text">女子监室</div>
          </div>
          <div class="icon">
            <img src="../assets/img/无视频@2x.webp" alt="" />
          </div>
        </div>
      </div>
      <div class="video-box">
        <div class="video">
          <div class="video-title-box">
            <div class="video-img">
              <img src="../assets/img/摄像头-在线@2x.webp" alt="" />
            </div>
            <div class="video-text">女子监室</div>
          </div>
          <div class="icon">
            <img src="../assets/img/无视频@2x.webp" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import useUserInfoStore from "../store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
const userInfoStore = useUserInfoStore();
const {
  contentBtnShow1,
  contentBtnShow2,
} = storeToRefs(userInfoStore);
const data = [
  {
    value: "1",
    label: "Level one 1",
    children: [
      {
        value: "1-1",
        label: "Level two 1-1",
        children: [
          {
            value: "1-1-1",
            label: "Level three 1-1-1",
          },
          {
            value: "1-1-2",
            label: "Level three 1-1-2",
          },
        ],
      },
    ],
  },
  {
    value: "2",
    label: "Level one 2",
    children: [
      {
        value: "2-1",
        label: "Level two 2-1",
        children: [
          {
            value: "2-1-1",
            label: "Level three 2-1-1",
          },
        ],
      },
      {
        value: "2-2",
        label: "Level two 2-2",
        children: [
          {
            value: "2-2-1",
            label: "Level three 2-2-1",
          },
        ],
      },
    ],
  },
  {
    value: "3",
    label: "Level one 3",
    children: [
      {
        value: "3-1",
        label: "Level two 3-1",
        children: [
          {
            value: "3-1-1",
            label: "Level three 3-1-1",
          },
        ],
      },
      {
        value: "3-2",
        label: "Level two 3-2",
        children: [
          {
            value: "3-2-1",
            label: "Level three 3-2-1",
          },
        ],
      },
    ],
  },
];
const jiankongval1 = ref();
const jiankongval2 = ref();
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
  .slect-box {
    width: 875px;
    margin: auto;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    .slect-1 {
      width: 180px;
      height: 24px !important;
      // background-position-y: 10px;
      // border: 1px solid red;
      ::v-deep .el-select__wrapper {
        width: 180px;
        min-height: 25px;
        margin-top: -5px;
        background: transparent;
        border: 1px solid rgba(66, 131, 220, 0.8);
        box-shadow: none;
        background-image: url("../assets/img/标题背景@2x (1).webp");
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-radius: 0px;
        // box-shadow: 0 0 1.5vw #1f69b9b9 inset;
        // background: linear-gradient(#33cdfa, #33cdfa) left top,
        //   linear-gradient(#33cdfa, #33cdfa) left top,
        //   linear-gradient(#33cdfa, #33cdfa) right top,
        //   linear-gradient(#33cdfa, #33cdfa) right top,
        //   linear-gradient(#33cdfa, #33cdfa) left bottom,
        //   linear-gradient(#33cdfa, #33cdfa) left bottom,
        //   linear-gradient(#33cdfa, #33cdfa) right bottom,
        //   linear-gradient(#33cdfa, #33cdfa) right bottom;
        // background-repeat: no-repeat;
        // background-size: 1px 5px, 5px 1px;
        span {
          color: #cdfbfe;
          font-size: 14px;
        }
      }
      ::v-deep .el-icon svg {
        width: 12px;
        height: 8px;
        background-image: url("../assets/img/下拉箭头@2x.webp");
        background-size: 100% 100%;
      }
      ::v-deep .el-select__wrapper:hover {
        box-shadow: none;
      }
    }
    .slect-2 {
      width: 180px;
      height: 24px;
      ::v-deep .el-select__wrapper {
        width: 180px;
        min-height: 25px;
        margin-top: -5px;
        background: transparent;
        border: 1px solid rgba(66, 131, 220, 0.8);
        box-shadow: none;
        border-radius: 0px;
        // box-shadow: 0 0 1.5vw #1f69b9b9 inset;
        // background: linear-gradient(#33cdfa, #33cdfa) left top,
        //   linear-gradient(#33cdfa, #33cdfa) left top,
        //   linear-gradient(#33cdfa, #33cdfa) right top,
        //   linear-gradient(#33cdfa, #33cdfa) right top,
        //   linear-gradient(#33cdfa, #33cdfa) left bottom,
        //   linear-gradient(#33cdfa, #33cdfa) left bottom,
        //   linear-gradient(#33cdfa, #33cdfa) right bottom,
        //   linear-gradient(#33cdfa, #33cdfa) right bottom;
        // background-repeat: no-repeat;
        // background-size: 1px 5px, 5px 1px;
        background-image: url("../assets/img/标题背景@2x (1).webp");
        background-repeat: no-repeat;
        background-size: 100% 100%;
        span {
          color: #cdfbfe;
          font-size: 14px;
        }
      }
      ::v-deep .el-icon svg {
        width: 12px;
        height: 8px;
        background-image: url("../assets/img/下拉箭头@2x.webp");
        background-size: 100% 100%;
      }
      ::v-deep .el-select__wrapper:hover {
        box-shadow: none;
      }
    }
  }
  .video-big-box {
    width: 880px;
    height: 735px;
    margin: auto;
    margin-top: 10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-content: space-between;
    .video-box {
      width: 435px;
      height: 362px;
      background-image: url("../assets/img/视频框@2x.webp");
      background-size: 101% 101%;
      background-position-x: -4px;
      background-position-y: -4px;
      display: flex;
      align-items: center;
      justify-content: center;
      .video {
        width: 413px;
        height: 340px;
        background: rgba(1, 6, 16, 1);
        position: relative;
        .video-title-box {
          width: 100%;
          height: 24px;
          display: flex;
          align-content: center;
          background: linear-gradient(
            180deg,
            rgba(21, 47, 87, 0.8) 0%,
            rgba(21, 47, 87, 0.8) 100%
          );
          .video-img {
            width: 14px;
            height: 14px;
            margin-left: 8px;
            img {
              width: 100%;
              height: 100%;
              margin-top: 6px;
            }
          }
          .video-text {
            font-weight: 400;
            font-size: 14px;
            color: #d6f6ff;
            line-height: 24px;
            margin-left: 5px;
          }
        }
        .icon {
          width: 73px;
          height: 75px;
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          margin: auto;
          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
}
</style>

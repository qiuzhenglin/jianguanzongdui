<template>
  <div class="right">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">违规告警</div>
        <div class="input-1" @click="shishiyulanFn()">
          <div>实时预览</div>
          <div><img src="../assets/img/下拉箭头@2x(1).webp" alt="" /></div>
        </div>
        <div class="input-2">
          <div class="input-2-1">
            <el-input
              v-model="input2"
              style="width: 240px"
              placeholder="输入关键词搜索"
              :suffix-icon="Search"
            />
          </div>
          <div class="input-2-2">
            <el-tree-select
              v-model="value"
              :data="data"
              :render-after-expand="false"
              show-checkbox
            />
          </div>
        </div>
        <div class="titlt-list-box">
          <div class="titlt-list-box-1">序号</div>
          <div class="titlt-list-box-2">设备名称</div>
          <div class="titlt-list-box-3">状态</div>
        </div>
        <div class="vListContainer">
          <vue3-seamless-scroll
            :list="listData"
            direction="up"
            :step="0.25"
            :hover="true"
            :limit-scroll-num="17"
            :is-watch="true"
            :wheel="true"
          >
            <ul class="ull">
              <div
                v-for="(item, index) in listData"
                :key="index"
                class="item"
                :class="
                  activeIndex === `${'item' + item.id}` ? 'active' : 'item'
                "
                @click="tabBarProps(item.id)"
              >
                <div class="item-1">{{ item.id }}</div>
                <div class="item-2">{{ item.name }}</div>
                <div
                  class="item-3"
                  style="cursor: pointer"
                  :style="
                    item.status === '在线'
                      ? 'color: rgba(5, 177, 163, 1);'
                      : item.status === '故障'
                      ? 'color:  rgba(240, 96, 96, 1);'
                      : 'color:  rgba(238, 177, 53, 1);'
                  "
                >
                  {{ item.status }}
                </div>
              </div>
            </ul>
          </vue3-seamless-scroll>
        </div>
      </div>
    </div>
    <timer></timer>
    <div class="shebeiListDialog" v-if="popoverShow">
      <div class="titlte-box">
        <div class="title-text">设备详情</div>
        <div class="title-img" @click="close()">
          <img src="../assets/img/关闭弹窗-默认@2x.webp" alt="" />
        </div>
      </div>
      <div class="content-jiankong-box">
        <div class="video"></div>
        <div class="video-list-box">
          <div class="video-list-title">
            <div></div>
            <div>基本信息</div>
          </div>
          <div class="video-list">
            <div class="title-box">
              <div>设备名称：</div>
              <div>所属区域：</div>
              <div>设备ID：</div>
              <div>设备IP：</div>
              <div>设备型号：</div>
              <div>设备状态：</div>
            </div>
            <div class="title-text">
              <div>东二监区-东2管教室2-西</div>
              <div>三看-东二监区-东2管教室-西</div>
              <div>100028398439749</div>
              <div>195.14.66.208.2</div>
              <div>GB28181</div>
              <div>
                <div class="cirle"></div>
                <div class="status">在线</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import { Search } from "@element-plus/icons-vue";
import { Vue3SeamlessScroll } from "vue3-seamless-scroll";
import timer from "../components/timer.vue";
import useUserInfoStore from "@/store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
const userInfoStore = useUserInfoStore();
const { popoverShow } = storeToRefs(userInfoStore); // 响应式数据
import { useRouter } from "vue-router";
const router = useRouter();
const activeIndex = ref(null);
const value = ref();
const shebeiListDialogData = ref({
  name: "",
  tdr: "",
  id: "",
  ip: "",
  xinghao: "",
  status: "",
});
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
const listData = ref([
  {
    id: 1,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 2,
    name: "东二监区-东2管教室2-西",
    status: "故障",
  },
  {
    id: 3,
    name: "东二监区-东2管教室2-西",
    status: "离线",
  },
  {
    id: 4,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 5,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 6,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 7,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 8,
    name: "东二监区-东2管教室2-西",
    status: "离线",
  },
  {
    id: 9,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 10,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 11,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 12,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 13,
    name: "东二监区-东2管教室2-西",
    status: "故障",
  },
  {
    id: 14,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 15,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 16,
    name: "东二监区-东2管教室2-西",
    status: "离线",
  },
  {
    id: 17,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 18,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 19,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 20,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 21,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 22,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 23,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 24,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 25,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 26,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 27,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 28,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 29,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 30,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 31,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
  {
    id: 32,
    name: "东二监区-东2管教室2-西",
    status: "在线",
  },
]);
const input2 = ref("");
onMounted(() => {});
const tabBarProps = (id) => {
  activeIndex.value = `item${id}`;
  popoverShow.value = true;
};
const close = () => {
  popoverShow.value = false;
};
const shishiyulanFn = () => {
  router.push({
    name: "shishiyulanweb",
  });
};
</script>

<style lang="scss" scoped>
::v-deep .el-pagination button {
  background: transparent;
  color: #ffffff;
}
::v-deep .el-pager li {
  background: transparent;
  color: #ffffff;
}
// ::v-deep .el-scrollbar {
//   width: 411px !important;
//   background: #04122c;
//   font-weight: 400;
//   font-size: 14px;
//   color: #ffffff;
//   border: 1px solid rgba(66, 131, 220, 0.8);
// }
// .el-tree {
//   width: 411px !important;
//   background: transparent;
// }
// span {
//   font-weight: 400;
//   font-size: 14px;
//   color: #ffffff;
// }
// .el-tree-node__content:hover {
//   background: transparent;
// }
// .el-tree-node:focus > .el-tree-node__content {
//   background: transparent;
// }

.right {
  width: 435px;
  height: 943px;
  display: flex;
  flex-wrap: wrap;
  align-content: space-between;
  .solide1 {
    width: 435px;
    height: 955px;
    background: linear-gradient(
      270deg,
      rgba(12, 54, 91, 0.8) 0%,
      rgba(2, 26, 48, 0.3) 100%
    );
    position: relative;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    box-sizing: border-box;
    padding-top: 36px;
    .title-box {
      width: 100%;
      height: 36px;
      position: absolute;
      top: 0;
      left: 0;
      // position: relative;
      .title-img {
        width: 298px;
        height: 36px;
        background-image: url("../assets/img/右标题@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 16px;
        color: #ffffff;
        box-sizing: border-box;
        padding-right: 36px;
        line-height: 30px;
        text-align: right;
        position: absolute;
        right: 0;
      }
      .input-1 {
        width: 103px;
        height: 28px;
        background: rgba(10, 187, 221, 0.19);
        border: 1px solid #0abbdd;
        border-radius: 4px 4px 4px 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-left: 11px;
        cursor: pointer;
      }
      .input-1 :nth-child(1) {
        font-weight: normal;
        font-size: 14px;
        color: #cdfbfe;
        line-height: 28px;
      }
      .input-1 :nth-child(2) {
        width: 14px;
        height: 14px;
        position: relative;
        img {
          width: 100%;
          height: 100%;
          position: absolute;
          top: 1px;
          left: 5px;
        }
      }
      .input-2 {
        margin-top: 20px;
        .input-2-1 {
          width: 411px;
          height: 32px;
          margin: auto;
          ::v-deep .el-input {
            width: 411px !important;
            height: 32px;
            background: transparent;
            border: none;
          }
          ::v-deep .el-input__wrapper {
            width: 411px;
            height: 32px;
            background-color: rgba(4, 18, 44, 1) !important;
            border: 1px solid rgba(66, 131, 220, 0.8);
            box-shadow: none;
          }
          ::v-deep .el-input__inner {
            color: #cdfbfe;
            font-size: 14px;
          }
        }
        .input-2-2 {
          width: 411px;
          height: 32px;
          margin: auto;
          margin-top: 10px;
          ::v-deep .el-select__wrapper {
            width: 411px;
            height: 32px;
            background: rgba(4, 18, 44, 1);
            border: 1px solid rgba(66, 131, 220, 0.8);
            box-shadow: none;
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
      .titlt-list-box {
        width: 411px;
        height: 40px;
        background: linear-gradient(
          19deg,
          rgba(0, 148, 255, 0.5) 0%,
          rgba(22, 68, 146, 0.5) 100%
        );
        margin: auto;
        margin-top: 14px;
        font-weight: normal;
        font-size: 14px;
        color: #a2d4fb;
        display: flex;
        align-items: center;
        .titlt-list-box-1 {
          width: 10%;
          text-align: center;
        }
        .titlt-list-box-2 {
          width: 80%;
          text-align: center;
        }
        .titlt-list-box-3 {
          width: 10%;
          text-align: center;
        }
      }
      .vListContainer {
        width: 411px;
        height: 748px;
        overflow: hidden;
        margin: auto;
        margin-top: 4px;
        box-sizing: border-box;
        ul {
          width: 100%;
          // height: 40px;
          margin: 0;
          padding: 0;
          .item {
            width: 100%;
            height: 40px;
            display: flex;
            background: linear-gradient(
              128deg,
              rgba(0, 119, 255, 0.3) 0%,
              rgba(22, 68, 146, 0.3) 100%
            );
            margin-top: 4px;
            box-sizing: border-box;
            cursor: pointer;
            .item-1 {
              width: 10%;
              font-weight: 400;
              font-size: 14px;
              color: #d6f6ff;
              line-height: 40px;
              text-align: center;
              font-style: normal;
              text-transform: none;
              overflow: hidden;
              box-sizing: border-box;
            }
            .item-2 {
              width: 80%;
              font-weight: 400;
              font-size: 14px;
              color: #d6f6ff;
              line-height: 40px;
              text-align: center;
              font-style: normal;
              text-transform: none;
              overflow: hidden;
              box-sizing: border-box;
            }
            .item-3 {
              width: 10%;
              font-weight: 400;
              font-size: 14px;
              color: #d6f6ff;
              line-height: 40px;
              text-align: center;
              font-style: normal;
              text-transform: none;
              overflow: hidden;
              box-sizing: border-box;
            }
          }

          .active {
            cursor: pointer;
            background-image: url("../assets/img/选中状态@2x.webp");
            background-size: 100% 100%;
            position: relative;
          }
          .active ::after {
            content: "";
            width: 6px;
            height: 6px;
            background: #ffffff;
            position: absolute;
            top: 17px;
            left: 6px;
          }
        }
      }
    }
  }
  .shebeiListDialog {
    width: 983px;
    height: 444px;
    position: absolute;
    background-image: url("../assets/img/监控设备弹窗背景@2x.webp");
    background-size: 100% 100%;
    top: 220px;
    right: 410px;
    .titlte-box {
      display: flex;
      height: 40px;
      align-items: center;
      justify-content: space-between;
      .title-text {
        line-height: 40px;
        height: 40px;
        margin-left: 16px;
        background-image: -webkit-linear-gradient(
          #ffffff 30%,
          rgba(145, 211, 255, 1) 70%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-weight: bolder;
        font-size: 18px;
      }
      .title-img {
        width: 20px;
        height: 20px;
        margin-right: 12px;
        cursor: pointer;
        img {
          width: 100%;
          height: 100%;
        }
      }
    }
    .content-jiankong-box {
      width: 954px;
      height: 372px;
      margin: auto;
      margin-top: 15px;
      // border: 1px solid red;
      display: flex;
      justify-content: space-between;
      .video {
        width: 554px;
        height: 372px;
        // border: 1px solid red;
      }
      .video-list-box {
        width: 385px;
        height: 372px;
        display: flex;
        flex-wrap: wrap;
        align-content: space-between;
        .video-list-title {
          height: 16px;
          display: flex;
          align-items: center;
          :nth-child(1) {
            width: 5px;
            height: 16px;
            background: rgba(13, 114, 207, 1);
          }
          :nth-child(2) {
            height: 16px;
            line-height: 16px;
            font-weight: bold;
            font-size: 14px;
            color: #ffffff;
            margin-left: 12px;
          }
        }
        .video-list {
          width: 385px;
          height: 348px;
          display: flex;
          .title-box {
            width: 97px;
            height: 348px;
            font-weight: normal;
            font-size: 14px;
            color: #95acc2;
            line-height: 56px;
            text-align: center;
            div {
              width: 97px;
              height: 58px;
              border: 1px solid #0b4576;
              box-sizing: border-box;
            }
            :nth-child(3) {
              letter-spacing: 2px;
            }
            :nth-child(4) {
              letter-spacing: 2px;
            }
          }
          .title-text {
            width: 288px;
            height: 348px;
            div {
              // width: 288px;
              height: 58px;
              font-weight: 400;
              font-size: 14px;
              color: #d6f6ff;
              line-height: 58px;
              border: 1px solid #0b4576;
              box-sizing: border-box;
              padding-left: 10px;
            }
            :nth-child(6) {
              display: flex;
              align-items: center;
              .cirle {
                width: 8px;
                height: 10px;
                border-radius: 50%;
                background: #f5fffd;
                box-shadow: inset 0px 0px 5px 1px #05b1a3;
                box-sizing: border-box;
                border: none;
              }
              .status {
                font-weight: 400;
                font-size: 14px;
                color: #05b1a3;
                line-height: 58px;
                margin-left: 5px;
                border: none;
              }
            }
          }
        }
      }
    }
  }
}
</style>
<!-- <style>
.el-scrollbar {
  width: 411px !important;
  background: #04122c;
  font-weight: 400;
  font-size: 14px;
  color: #ffffff;
  border: 1px solid rgba(66, 131, 220, 0.8);
}
.el-tree {
  width: 411px !important;
  background: transparent;
}
span {
  font-weight: 400;
  font-size: 14px;
  color: #ffffff;
}
.el-tree-node__content:hover {
  background: transparent;
}
.el-tree-node:focus > .el-tree-node__content {
  background: transparent;
}
</style> -->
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
            <el-select
              v-model="inputval"
              clearable
              placeholder="请选择"
              class="select"
            >
              <el-option
                v-for="item in slectOption"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import { Search } from "@element-plus/icons-vue";
import { Vue3SeamlessScroll } from "vue3-seamless-scroll";
import timer from "../components/timer.vue";
import { useRouter } from "vue-router";
const router = useRouter();
const activeIndex = ref(null);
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
const slectOption = ref([
  {
    value: "东二监区-东2管教室1-西",
    label: "东二监区-东2管教室1-西",
  },
  {
    value: "东二监区-东2管教室2-西",
    label: "东二监区-东2管教室2-西",
  },
  {
    value: "东二监区-东2管教室3-西",
    label: "东二监区-东2管教室3-西",
  },
]);
const inputval = ref("");
const input2 = ref("");
onMounted(() => {});
const tabBarProps = (id) => {
  activeIndex.value = `item${id}`;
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
}
</style>
<style>
</style>
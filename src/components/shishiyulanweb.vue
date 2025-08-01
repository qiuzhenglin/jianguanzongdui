<template>
  <div class="shishiyulan">
    <!-- 实时预览页面 -->
    <div class="header-box">
      <div class="header-text">实时预览</div>
      <div class="header-img" @click="backweb()">
        <img src="../assets/img/关闭弹窗-默认@2x.webp" alt="" />
      </div>
    </div>
    <div class="content-box">
      <div class="slider-left">
        <div class="input-box">
          <el-input
            v-model="input2"
            style="width: 240px"
            placeholder="输入关键词搜索"
            :suffix-icon="Search"
          />
        </div>
        <div class="tree-box">
          <el-tree
            :data="treedata"
            show-checkbox
            node-key="id"
            :default-expanded-keys="[2, 3]"
            :default-checked-keys="[5]"
            :props="defaultProps"
          />
        </div>
      </div>
      <div class="slider-right">
        <div class="slider-box1">
          <div class="list-content">
            <div
              class="list-content-item"
              ref="listcontent"
              v-for="(item, index) in listvideoState"
              :key="index"
              @click="jiankongFn(index)"
              :class="
                activeIndex === `${'list-content-item' + index}`
                  ? 'active'
                  : 'list-content-item'
              "
            >
              <img src="../assets/img/无视频@2x.webp" alt="" />
              <div class="cntorlor">
                <div class="cntorlor-text">A101监室-B190.168.78.177</div>
                <div class="cntorlor-img">
                  <img src="../assets/img/关闭@2x.webp" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="slider-box2">
          <div class="siping" @click="tabBarClick(1)">
            <img src="../assets/img/四宫格-默认@2x.webp" alt="" />
          </div>
          <div class="shierping" @click="tabBarClick(2)">
            <img src="../assets/img/十二屏@2x.webp" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, onUnmounted, nextTick } from "vue";
import { Search } from "@element-plus/icons-vue";
const listcontent = ref(null);
const listvideoState = ref([]);
const tabBarIndex = ref(1);
const listvideo = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
const activeIndex = ref(null);
const input2 = ref("");
const treedata = [
  {
    id: 1,
    label: "Level one 1",
    children: [
      {
        id: 4,
        label: "Level two 1-1",
        children: [
          {
            id: 9,
            label: "Level three 1-1-1",
          },
          {
            id: 10,
            label: "Level three 1-1-2",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    label: "Level one 2",
    children: [
      {
        id: 5,
        label: "Level two 2-1",
      },
      {
        id: 6,
        label: "Level two 2-2",
      },
    ],
  },
  {
    id: 3,
    label: "Level one 3",
    children: [
      {
        id: 7,
        label: "Level two 3-1",
      },
      {
        id: 8,
        label: "Level two 3-2",
      },
    ],
  },
];
onMounted(() => {
  listvideoState.value = listvideo.value.slice(0, 4);
});
const backweb = () => {
  window.history.go(-1);
};
const tabBarClick = (index) => {
  tabBarIndex.value = index;
  if (index === 1) {
    listvideoState.value = listvideo.value.slice(0, 4);
    nextTick(() => {
      listcontent.value.forEach((item) => {
        item.style.width = "40.57vw";
        item.style.height = "24.01vw";
      });
    });
  } else if (index === 2) {
    listvideoState.value = listvideo.value.slice(0, 12);
    nextTick(() => {
      listcontent.value.forEach((item) => {
        item.style.width = "19.9vw";
        item.style.height = "15.63vw";
      });
    });
  }
};
const jiankongFn = (index) => {
  activeIndex.value = `list-content-item${index}`;
};
</script>

<style lang="scss" scoped>
.shishiyulan {
  width: 100vw;
  height: 100vh;
  background: rgba(5, 14, 29, 1);
  .header-box {
    width: 100vw;
    height: 44px;
    background-image: url("../assets/img/弹窗背景@2x.webp");
    background-size: 110% 135%;
    background-position-x: -10px;
    background-position-y: -5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    // border: 1px solid red;
    .header-text {
      font-weight: bold;
      font-size: 16px;
      color: #ffffff;
      line-height: 44px;
      margin-left: 20px;
    }
    .header-img {
      width: 20px;
      height: 20px;
      cursor: pointer;
      img {
        width: 100%;
        height: 100%;
      }
    }
  }
  .content-box {
    width: 100vw;
    height: 1036px;
    display: flex;
    box-sizing: border-box;
    .slider-left {
      width: 292px;
      height: 1036px;
      border-right: 1px solid rgba(23, 85, 158, 1);
      box-sizing: border-box;
      .input-box {
        width: 260px;
        height: 32px;
        margin: auto;
        margin-top: 21px;
        ::v-deep .el-input {
          width: 260px !important;
          height: 32px;
          background: transparent;
          border: none;
        }
        ::v-deep .el-input__wrapper {
          width: 260px;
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
      .tree-box {
        width: 270px;
        margin: auto;
        margin-top: 38px;
        .el-tree {
          background: none;
          ::v-deep .el-tree-node__content:hover {
            background: rgba(21, 123, 255, 0.3);
          }
        }
      }
    }
    .slider-right {
      width: 1629px;
      height: 1036px;
      //   border: 1px solid red;
      box-sizing: border-box;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      .slider-box1 {
        width: 1629px;
        height: 988px;
        // border: 1px solid red;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
        .list-content {
          //   border: 1px solid red;
          width: 1579px;
          height: 941px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-content: space-between;
          margin-top: 20px;
          .list-content-item {
            width: 779px;
            height: 461px;
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid #22497e;
            position: relative;
            img {
              width: 73px;
              height: 75px;
            }
            .cntorlor {
              width: 100%;
              background: linear-gradient(
                180deg,
                rgba(21, 47, 87, 1) 0%,
                rgba(21, 47, 87, 0) 100%
              );
              display: flex;
              justify-content: space-between;
              align-items: center;
              position: absolute;
              top: 0;
              left: 0;
              .cntorlor-text {
                font-weight: 400;
                font-size: 14px;
                color: #b7cbe4;
                margin-left: 10px;
              }
              .cntorlor-img {
                width: 24px;
                height: 24px;
                display: flex;
                justify-content: center;
                align-items: center;
                background: #152f57;
                img {
                  width: 16px;
                  height: 16px;
                }
              }
            }
          }
          .active {
            cursor: pointer;
            border: 3px solid #06d7ff;
          }
        }
      }
      .slider-box2 {
        width: 1629px;
        height: 48px;
        // border: 1px solid red;
        background: #0b182f;
        box-sizing: border-box;
        padding-right: 30px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .siping {
          width: 18px;
          height: 18px;
          margin-right: 20px;
          cursor: pointer;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .shierping {
          width: 18px;
          height: 18px;
          cursor: pointer;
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
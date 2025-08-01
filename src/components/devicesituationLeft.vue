<template>
  <div class="left">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">设备分布</div>
        <div class="title-tab">
          <div
            :class="activevalue == '1' ? 'title-item-active' : 'title-item'"
            @click="activeFn('1')"
          >
            今日
          </div>
          <div
            :class="activevalue == '2' ? 'title-item-active' : 'title-item'"
            @click="activeFn('2')"
          >
            本周
          </div>
          <div
            :class="activevalue == '3' ? 'title-item-active' : 'title-item'"
            @click="activeFn('3')"
          >
            本月
          </div>
        </div>
      </div>
      <div class="conten-item">
        <div class="conten-item-1">
          <div class="conten-item-1-img">
            <img src="../assets/img/功能室总数@2x.webp" alt="" />
          </div>
          <div class="conten-item-1-text1">设备总数</div>
          <div class="conten-item-1-text2">1980<span>台</span></div>
        </div>
        <div class="conten-item-2">
          <div class="conten-item-1-img">
            <img src="../assets/img/仓内屏@2x.webp" alt="" />
          </div>
          <div class="conten-item-1-text1">室内屏终端</div>
          <div class="conten-item-1-text2">1000<span>台</span></div>
        </div>
        <div class="conten-item-2">
          <div class="conten-item-1-img">
            <img src="../assets/img/待核查@2x.webp" alt="" />
          </div>
          <div class="conten-item-1-text1">室外屏终端</div>
          <div class="conten-item-1-text2">2120<span>台</span></div>
        </div>
        <div class="conten-item-2">
          <div class="conten-item-1-img">
            <img src="../assets/img/监控设备@2x.webp" alt="" />
          </div>
          <div class="conten-item-1-text1">监控设备</div>
          <div class="conten-item-1-text2">2120<span>台</span></div>
        </div>
      </div>
    </div>
    <div class="solide2">
      <div class="title-box">
        <div class="title-img">设备状态</div>
      </div>
      <div class="charts-title1">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
        <div class="charts-title-text">监室终端状态分布</div>
      </div>
      <div id="echarts1"></div>
      <div class="num-list1">
        <div class="num-list-item">
          <div>60</div>
          <div class="num">60%</div>
        </div>
        <div class="num-list-item">
          <div>30</div>
          <div class="num">30%</div>
        </div>
        <div class="num-list-item">
          <div>10</div>
          <div class="num">10%</div>
        </div>
      </div>
      <div class="cirle1">
        <div>100</div>
        <div>总数</div>
      </div>
      <div class="charts-title1">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
        <div class="charts-title-text">监控设备状态分布</div>
      </div>
      <div id="echarts2"></div>
      <div class="num-list2">
        <div class="num-list-item">
          <div>60</div>
          <div class="num">60%</div>
        </div>
        <div class="num-list-item">
          <div>30</div>
          <div class="num">30%</div>
        </div>
        <div class="num-list-item">
          <div>10</div>
          <div class="num">10%</div>
        </div>
      </div>
      <div class="cirle2">
        <div>100</div>
        <div>总数</div>
      </div>
    </div>
    <Input class="inuput-box"></Input>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import Input from "../components/input.vue";
import { formatter } from "element-plus";
const nowClientWidth = ref(document.documentElement.clientWidth);
const activevalue = ref("1");
const option1 = ref({});
const option2 = ref({});
const bubbles = ref([
  {
    w: 8,
    x: 10,
  },
  {
    w: 9,
    x: 50,
  },
  {
    w: 4,
    x: 30,
  },
  {
    w: 5,
    x: 80,
  },
  {
    w: 4,
    x: 30,
  },
  {
    w: 4,
    x: 70,
  },
  {
    w: 6,
    x: 20,
  },
  {
    w: 8,
    x: 50,
  },
  {
    w: 4,
    x: 60,
  },
  {
    w: 6,
    x: 65,
  },
]);
onMounted(() => {
  bubbles.value.forEach((i, index) => {
    console.log(i.c);
    // i.c = forArrayValue(colors, index);
  });
  document.getElementById("echarts1").removeAttribute("_echarts_instance_");
  document.getElementById("echarts2").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("echarts1"));
  const myChart2 = echarts.init(document.getElementById("echarts2"));
  option1.value = {
    title: {
      text: "",
      subtext: "",
      left: "28%",
      top: "42%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(20),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "400",
        fontFamily: "PangMenZhengDao3",
        textShadowColor: "#1AA4FD", // 阴影颜色
        textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: [
      "rgba(1, 255, 179, 0.7)",
      "rgba(188, 191, 92, 0.7)",
      "rgba(239, 116, 116, 0.7)",
    ],
    tooltip: {
      trigger: "item",
    },
    legend: {
      z: 10,
      top: "28%",
      left: "51%",
      orient: "vertical", // 垂直排列
      icon: "circle",
      itemGap: nowSize(30),
      itemHeight: nowSize(15),
      itemWidth: nowSize(15),
      itemStyle: {
        borderColor: "#ccc", // 边框颜色
        borderWidth: 0, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(14),
        rich: {
          a: {
            verticalAlign: "middle",
          },
        },
        padding: [0, 0, -3, 0], //[上、右、下、左]，
      },
    },
    series: [
      {
        name: "监室终端状态分布",
        type: "pie",
        radius: ["45%", "80%"],
        // radius: ['38%', '70%'],
        center: ["25%", "50%"],
        // z: 0,
        avoidLabelOverlap: false,
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(40),
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        itemStyle: {
          normal: {
            label: { show: false },
            borderColor: "rgba(0,0,0,0.5)",
            borderWidth: 2,
            type: "linear",
          },

          emphasis: {
            label: { show: false },
          },
        },
        data: [
          { value: 60, name: "刑事拘留" },
          { value: 30, name: "逮捕      " },
          { value: 10, name: "公安侦查" },
        ],
      },
    ],
  };
  option2.value = {
    title: {
      text: "",
      subtext: "",
      left: "28%",
      top: "42%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(20),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "400",
        fontFamily: "PangMenZhengDao3",
        textShadowColor: "#1AA4FD", // 阴影颜色
        textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: [
      "rgba(1, 255, 179, 0.7)",
      "rgba(188, 191, 92, 0.7)",
      "rgba(239, 116, 116, 0.7)",
    ],
    tooltip: {
      trigger: "item",
    },
    legend: {
      z: 10,
      top: "28%",
      left: "51%",
      orient: "vertical", // 垂直排列
      icon: "circle",
      itemGap: nowSize(30),
      itemHeight: nowSize(15),
      itemWidth: nowSize(15),
      itemStyle: {
        borderColor: "#ccc", // 边框颜色
        borderWidth: 0, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(14),
        rich: {
          a: {
            verticalAlign: "middle",
          },
        },
        padding: [0, 0, -3, 0], //[上、右、下、左]，
      },
    },
    series: [
      {
        name: "监控设备状态分布",
        type: "pie",
        radius: ["45%", "80%"],
        // radius: ['38%', '70%'],
        center: ["25%", "50%"],
        // z: 0,
        avoidLabelOverlap: false,
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(40),
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        itemStyle: {
          normal: {
            label: { show: false },
            borderColor: "rgba(0,0,0,0.5)",
            borderWidth: 2,
            type: "linear",
          },

          emphasis: {
            label: { show: false },
          },
        },
        data: [
          { value: 60, name: "刑事拘留" },
          { value: 30, name: "逮捕      " },
          { value: 10, name: "公安侦查" },
        ],
      },
    ],
  };
  myChart1.setOption(option1.value);
  myChart2.setOption(option2.value);
  //不需要刷新，动态适配宽度
  window.addEventListener("resize", () => {
    // 当前视口宽度
    nowClientWidth.value = document.documentElement.clientWidth;
    //保持最新的option，否则只能刷新浏览器才能自适应
    let options1 = {
      title: {
        text: "",
        subtext: "",
        left: "28%",
        top: "42%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(20),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "400",
          fontFamily: "PangMenZhengDao3",
          textShadowColor: "#1AA4FD", // 阴影颜色
          textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: [
        "rgba(1, 255, 179, 0.7)",
        "rgba(188, 191, 92, 0.7)",
        "rgba(239, 116, 116, 0.7)",
      ],
      tooltip: {
        trigger: "item",
      },
      legend: {
        z: 10,
        top: "28%",
        left: "51%",
        orient: "vertical", // 垂直排列
        icon: "circle",
        itemGap: nowSize(30),
        itemHeight: nowSize(15),
        itemWidth: nowSize(15),
        itemStyle: {
          borderColor: "#ccc", // 边框颜色
          borderWidth: 0, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(14),
          rich: {
            a: {
              verticalAlign: "middle",
            },
          },
          padding: [0, 0, -3, 0], //[上、右、下、左]，
        },
      },
      series: [
        {
          name: "监室终端状态分布",
          type: "pie",
          radius: ["45%", "80%"],
          // radius: ['38%', '70%'],
          center: ["25%", "50%"],
          // z: 0,
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(40),
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          itemStyle: {
            normal: {
              label: { show: false },
              borderColor: "rgba(0,0,0,0.5)",
              borderWidth: 2,
              type: "linear",
            },

            emphasis: {
              label: { show: false },
            },
          },
          data: [
            { value: 60, name: "刑事拘留" },
            { value: 30, name: "逮捕      " },
            { value: 10, name: "公安侦查" },
          ],
        },
      ],
    };
    let options2 = {
      title: {
        text: "",
        subtext: "",
        left: "28%",
        top: "42%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(20),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "400",
          fontFamily: "PangMenZhengDao3",
          textShadowColor: "#1AA4FD", // 阴影颜色
          textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: [
        "rgba(1, 255, 179, 0.7)",
        "rgba(188, 191, 92, 0.7)",
        "rgba(239, 116, 116, 0.7)",
      ],
      tooltip: {
        trigger: "item",
      },
      legend: {
        z: 10,
        top: "28%",
        left: "51%",
        orient: "vertical", // 垂直排列
        icon: "circle",
        itemGap: nowSize(30),
        itemHeight: nowSize(15),
        itemWidth: nowSize(15),
        itemStyle: {
          borderColor: "#ccc", // 边框颜色
          borderWidth: 0, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(14),
          rich: {
            a: {
              verticalAlign: "middle",
            },
          },
          padding: [0, 0, -3, 0], //[上、右、下、左]，
        },
      },
      series: [
        {
          name: "监控设备状态分布",
          type: "pie",
          radius: ["45%", "80%"],
          // radius: ['38%', '70%'],
          center: ["25%", "50%"],
          // z: 0,
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(40),
              fontWeight: "bold",
            },
          },
          labelLine: {
            show: false,
          },
          itemStyle: {
            normal: {
              label: { show: false },
              borderColor: "rgba(0,0,0,0.5)",
              borderWidth: 2,
              type: "linear",
            },

            emphasis: {
              label: { show: false },
            },
          },
          data: [
            { value: 60, name: "刑事拘留" },
            { value: 30, name: "逮捕      " },
            { value: 10, name: "公安侦查" },
          ],
        },
      ],
    };
    myChart1.setOption(options1);
    myChart2.setOption(options2);
    myChart1.resize();
    myChart2.resize();
  });
});
const nowSize = (val, initWidth = 2560) => {
  return val * (nowClientWidth.value / initWidth);
};
const activeFn = (val) => {
  activevalue.value = val;
};
</script>

<style lang="scss" scoped>
@keyframes rise {
  0% {
    left: calc(50% - calc(1px * calc(var(--w) / 2)));
    opacity: 0;
    bottom: 10%;
  }
  50% {
    opacity: 0.8;
  }
  100% {
    left: calc(1% * var(--x));
    bottom: 90%;
    opacity: 0;
  }
}
@keyframes rotate5 {
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
}
@keyframes loading-bar-animation {
  from {
    width: 0%;
  }
  to {
    width: 75%;
  }
}
::v-deep .el-pagination button {
  background: transparent;
  color: #ffffff;
}
::v-deep .el-pager li {
  background: transparent;
  color: #ffffff;
}
.left {
  width: 435px;
  height: 943px;
  display: flex;
  flex-wrap: wrap;
  align-content: space-between;
  position: relative;
  .solide1 {
    width: 435px;
    height: 378px;
    background: linear-gradient(
      90deg,
      rgba(12, 54, 91, 0.8) 0%,
      rgba(2, 26, 48, 0.3) 100%
    );
    position: relative;
    .title-box {
      width: 100%;
      height: 36px;
      position: relative;
      .title-img {
        width: 298px;
        height: 36px;
        background-image: url("../assets/img/左标题@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 16px;
        color: #ffffff;
        box-sizing: border-box;
        padding-left: 36px;
        line-height: 30px;
      }
      .title-tab {
        width: 180px;
        height: 18px;
        display: flex;
        position: absolute;
        right: 0;
        top: 3px;
        .title-item {
          width: 60px;
          height: 18px;
          border: 1px solid rgba(26, 192, 235, 0.3);
          background: rgba(35, 89, 137, 1);
          font-size: 10px;
          color: #cdebfe;
          text-align: center;
          line-height: 18px;
          cursor: pointer;
        }
        :nth-child(1) {
          border-right: 0px;
          border-top-left-radius: 5px;
          border-bottom-left-radius: 5px;
        }
        :nth-child(3) {
          border-left: 0px;
          border-top-right-radius: 5px;
          border-bottom-right-radius: 5px;
        }
        .title-item-active {
          width: 60px;
          height: 18px;
          border: 2px solid #0abbdd;
          font-size: 12px;
          color: #cdfbfe;
          text-align: center;
          line-height: 18px;
          cursor: pointer;
          background: rgba(35, 89, 137, 1);
        }
        .title-item-active::after {
          content: ""; /* 必须添加content属性*/
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: rgba(0, 234, 255, 1);
          display: block; /* 伪元素默认是行内元素*/
          margin-top: -16px;
          margin-left: 50px;
        }
      }
    }
    .conten-item {
      width: 411px;
      height: 318px;
      margin: auto;
      margin-top: 10px;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      .conten-item-1 {
        width: 100%;
        height: 90px;
        background: linear-gradient(
          180deg,
          rgba(25, 95, 146, 0.3) 0%,
          rgba(6, 70, 105, 0.3) 100%
        );
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        .conten-item-1-img {
          width: 80px;
          height: 80px;
          margin-left: 5px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .conten-item-1-text1 {
          font-weight: normal;
          font-size: 16px;
          color: #ffffff;
          line-height: 18px;
          text-shadow: 0px 3px 6px rgba(32, 182, 255, 0.6);
          position: absolute;
          left: 120px;
        }
        .conten-item-1-text2 {
          width: 235px;
          height: 78px;
          background-image: url("../assets/img/网格背景@2x (1).webp");
          background-size: 100% 100%;
          font-weight: bold;
          font-size: 24px;
          color: #f8fdfc;
          line-height: 78px;
          text-shadow: 0px 0px 15px rgba(121, 197, 255, 0.5);
          text-align: right;
          box-sizing: border-box;
          padding-right: 25px;
          span {
            font-weight: 400;
            font-size: 14px;
            color: #95b2d0;
            line-height: 23px;
            margin-left: 8px;
          }
        }
      }
      .conten-item-2 {
        width: 100%;
        height: 68px;
        background: linear-gradient(
          180deg,
          rgba(25, 95, 146, 0.3) 0%,
          rgba(6, 70, 105, 0.3) 100%
        );
        display: flex;
        align-items: center;
        justify-content: space-between;
        position: relative;
        .conten-item-1-img {
          width: 52px;
          height: 52px;
          margin-left: 23px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .conten-item-1-text1 {
          font-weight: normal;
          font-size: 16px;
          color: #ffffff;
          line-height: 18px;
          text-shadow: 0px 3px 6px rgba(32, 182, 255, 0.6);
          position: absolute;
          left: 120px;
        }
        .conten-item-1-text2 {
          width: 235px;
          height: 68px;
          background-image: url("../assets/img/网格背景@2x.webp");
          background-size: 100% 100%;
          font-weight: bold;
          font-size: 24px;
          color: #f8fdfc;
          line-height: 78px;
          text-shadow: 0px 0px 15px rgba(121, 197, 255, 0.5);
          text-align: right;
          box-sizing: border-box;
          padding-right: 25px;
          span {
            font-weight: 400;
            font-size: 14px;
            color: #95b2d0;
            line-height: 23px;
            margin-left: 8px;
          }
        }
      }
    }
  }
  .solide2 {
    width: 435px;
    height: 550px;
    background: linear-gradient(
      90deg,
      rgba(12, 54, 91, 0.8) 0%,
      rgba(2, 26, 48, 0.3) 100%
    );
    position: relative;
    .title-box {
      width: 100%;
      height: 36px;
      position: relative;
      .title-img {
        width: 298px;
        height: 36px;
        background-image: url("../assets/img/左标题@2x.webp");
        background-size: 100% 100%;
        font-weight: bold;
        font-size: 16px;
        color: #ffffff;
        box-sizing: border-box;
        padding-left: 36px;
        line-height: 30px;
      }
    }
    .charts-title1 {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: 0 auto;
      margin-top: 30px;
      // border: 1px solid red;
      position: relative;
      .charts-title-img {
        width: 400px;
        height: 18px;
        // border: 1px solid red;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .charts-title-text {
        font-weight: normal;
        font-size: 16px;
        color: #cdfbfe;
        position: absolute;
        margin-left: 25px;
      }
    }
    #echarts1 {
      width: 100%;
      height: 200px;
      // border: 1px solid red;
    }
    .num-list1 {
      // width: 50px;
      height: 80px;
      display: flex;
      flex-wrap: wrap;
      position: absolute;
      top: 145px;
      left: 310px;
      // border: 1px solid red;
      align-content: space-between;
      .num-list-item {
        display: flex;
        flex-wrap: nowrap;
        color: #ffffff;
        font-size: 14px;
        align-items: center;
        font-weight: bold;
        line-height: 10px;
        .num {
          margin-left: 30px;
          font-size: 14px;
          white-space: nowrap;
          font-weight: 400;
          line-height: 10px;
        }
      }
    }
    .cirle1 {
      width: 75px;
      height: 75px;
      background: linear-gradient(
        180deg,
        rgba(13, 149, 184, 0) 0%,
        #0d4db8 100%
      );
      position: absolute;
      color: #f8fdfc;
      top: 150px;
      left: 72px;
      border-radius: 50%;
      display: flex;
      flex-wrap: wrap;
      align-content: center;
      // border: 1px solid red;
      :nth-child(1) {
        width: 100%;
        height: 25px;
        text-align: center;
        line-height: 25px;
        font-weight: bold;
        font-size: 18px;
      }
      :nth-child(2) {
        width: 100%;
        height: 25px;
        text-align: center;
        line-height: 25px;
        font-weight: normal;
        font-size: 10px;
      }
    }
    #echarts2 {
      width: 100%;
      height: 200px;
      // border: 1px solid red;
    }
    .num-list2 {
      // width: 50px;
      height: 80px;
      display: flex;
      flex-wrap: wrap;
      position: absolute;
      top: 396px;
      left: 310px;
      // border: 1px solid red;
      align-content: space-between;
      .num-list-item {
        display: flex;
        flex-wrap: nowrap;
        color: #ffffff;
        font-size: 14px;
        align-items: center;
        font-weight: bold;
        line-height: 10px;
        .num {
          margin-left: 30px;
          font-size: 14px;
          white-space: nowrap;
          font-weight: 400;
        line-height: 10px;
        }
      }
    }
    .cirle2 {
      width: 75px;
      height: 75px;
      background: linear-gradient(
        180deg,
        rgba(13, 149, 184, 0) 0%,
        #0d4db8 100%
      );
      position: absolute;
      color: #f8fdfc;
      top: 400px;
      left: 72px;
      border-radius: 50%;
      display: flex;
      flex-wrap: wrap;
      align-content: center;
      :nth-child(1) {
        width: 100%;
        height: 25px;
        text-align: center;
        line-height: 25px;
        font-weight: bold;
        font-size: 18px;
      }
      :nth-child(2) {
        width: 100%;
        height: 25px;
        text-align: center;
        line-height: 25px;
        font-weight: normal;
        font-size: 10px;
      }
    }
  }
  .inuput-box {
    position: absolute;
    top: -44px;
  }
}
</style>
<template>
  <div class="right">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">违规告警</div>
      </div>
      <div class="charts-title1">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
        <div class="charts-title-text">违规趋势</div>
        <div class="title-tab">
          <div
            :class="activevalue1 == '1' ? 'title-item-active' : 'title-item'"
            @click="activeFn1('1')"
          >
            近一周
          </div>
          <div
            :class="activevalue1 == '2' ? 'title-item-active' : 'title-item'"
            @click="activeFn1('2')"
          >
            近一月
          </div>
        </div>
      </div>
      <div id="my-echarts1"></div>
      <div class="charts-title2">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
        <div class="charts-title-text">违规趋势</div>
        <div class="title-tab">
          <div
            :class="activevalue2 == '1' ? 'title-item-active' : 'title-item'"
            @click="activeFn2('1')"
          >
            今日
          </div>
          <div
            :class="activevalue2 == '2' ? 'title-item-active' : 'title-item'"
            @click="activeFn2('2')"
          >
            近一周
          </div>
          <div
            :class="activevalue2 == '3' ? 'title-item-active' : 'title-item'"
            @click="activeFn2('3')"
          >
            近一月
          </div>
        </div>
      </div>
      <div class="list-tabbox">
        <div
          :class="activevalue3 == '1' ? 'tab-active' : 'tab'"
          @click="tabFn(1)"
        >
          <div class="tab-text1">总数</div>
          <div class="tab-text2">23</div>
        </div>
        <div
          :class="activevalue3 == '2' ? 'tab-active' : 'tab'"
          @click="tabFn(2)"
        >
          <div class="tab-text1">已处理</div>
          <div class="tab-text2">13</div>
        </div>
        <div
          :class="activevalue3 == '3' ? 'tab-active' : 'tab'"
          @click="tabFn(3)"
        >
          <div class="tab-text1">未处理</div>
          <div class="tab-text2">10</div>
        </div>
      </div>
      <div class="rengongxuncha-zhongduanyujing">
        <div class="rengongxuncha">人工巡查</div>
        <div class="zhongduanyujing">智能终端预警</div>
      </div>
      <div class="list">
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
        <div class="item-box">
          <div class="item-box-1">
            <div class="item-title">A101监室</div>
            <div class="item-title-2">
              <div class="item-title-2-img">
                <img src="../assets/img/时间_o.png" alt="" />
              </div>
              <div class="item-title-2-timer">2024-03-23 12:23</div>
              <div class="item-title-2-status">未处理</div>
            </div>
          </div>
          <div class="item-box-text">
            【违反监规纪律】：A101监室张里，喧哗吵闹、唱歌、游戏、吹口哨、跳舞、赌博或其他玩闹现象
          </div>
          <div class="yujingdiv">人工巡查预警</div>
        </div>
      </div>
      <div class="fanye">
        <el-pagination layout="prev, pager, next" :total="1000" />
      </div>
    </div>
    <timer></timer>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import timer from "../components/timer.vue";
import { formatter } from "element-plus";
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

const nowClientWidth = ref(document.documentElement.clientWidth);
const activevalue1 = ref("1");
const activevalue2 = ref("1");
const activevalue3 = ref("1");
const colors = ["#00BABC", "#009FA4", "#00FFC0"];
const option1 = ref({});
// const realData = ref([150, 230, 224, 218, 135, 147, 260]);
// const yAxisMax = ref(300);
// const thretholdHigh = ref(190);
onMounted(() => {
  bubbles.value.forEach((i, index) => {
    // i.c = forArrayValue(colors, index);
  });
  var realData = [400, 300, 0, 400, 360, 360, 800];
  var max = realData.reduce(function (a, b) {
    return Math.max(a, b);
  }, -1);
  var min = realData.reduce(function (a, b) {
    return Math.min(a, b);
  }, max);
  var yAxisMax = 1000;

  var thretholdHigh = 190;
  var rateHigh = 1 - thretholdHigh / max;
  var thretholdLow = 170;
  var rateLow = (yAxisMax - thretholdLow) / (yAxisMax - min);
  document.getElementById("my-echarts1").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("my-echarts1"));
  option1.value = {
    tooltip: {
      show: true,
      trigger: "axis",
      axisPointer: {
        type: "line",
        lineStyle: {
          width: 1, // 这里设置轴线的宽度
          color: "rgba(0, 178, 255, 1)", // 你可以同时更改颜色
          type: "dashed",
        },
      },
      backgroundColor: "rgba(0, 51, 65, 1)",
      borderColor: "gba(0, 178, 255, 1)",
      textStyle: {
        fontSize: nowSize(12),
        color: "rgba(0, 178, 255, 1)",
      },
      // alwaysShowContent: true,
      // 自定义提示框内容
      formatter: (data) => {
        let str = "";
        data.reverse().forEach((item) => {
          str =
            '<div style="font-size: 12px;padding: 4px 0">' +
            '<div style="display:inline-block;margin-right:4px;width:10px;height:10px;background-color:' +
            item.color +
            ';"></div>' +
            item.seriesName +
            " : " +
            item.data +
            "</br></div>";
        });
        return str;
      },
    },
    legend: {
      top: `8%`,
      right: "10%",
      itemWidth: 20,
      itemHeight: 7,
      icon: "circle",
      textStyle: {
        color: "rgba(140, 175, 191, 1)",
        rich: {
          a: {
            verticalAlign: "middle",
          },
        },
        padding: [0, 0, -5, 0], //[上、右、下、左]，
      },
    },
    xAxis: {
      show: true,
      type: "category",
      axisTick: {
        show: false, // 这里设置x轴类目分割线不显示
      },
      name: "",
      nameTextStyle: {
        color: "#E8EEF1",
        fontSize: nowSize(12),
        padding: [0, 0, 0, -10],
      },
      axisLine: {
        //---坐标轴 轴线
        show: false, //---是否显示
        //------------------- 箭头 -------------------------
        symbol: ["none"], //---是否显示轴线箭头
        symbolSize: [8, 8], //---箭头大小
        symbolOffset: [0, 7], //---箭头位置
        //------------------- 线 -------------------------
        lineStyle: {
          color: "#57595a",
          width: 1,
          type: "solid",
        },
      },
      boundaryGap: false,
      axisLabel: {
        interval: 0,
        textStyle: {
          color: "#D6F6FF", //字体颜色
          fontSize: nowSize(14), //字体大小
          padding: [5, 0, 0, 0],
        },
      },
      data: ["6/1", "6/2", "6/3", "6/4", "6/5", "6/6", "6/7"],
    },
    yAxis: {
      type: "value",
      show: true,
      // type:'category',
      // 设置刻度间隔
      interval: 200,
      max: yAxisMax,
      // fontSize: nowSize(12),
      name: "",
      nameTextStyle: {
        color: "#E8EEF1",
        fontSize: nowSize(12),
        padding: [0, 0, 0, -20],
      },
      axisLabel: {
        color: "#8CAFBF", // 设置 y 轴刻度值颜色
        fontSize: nowSize(14),
        formatter: function (value) {
          return value + "";
        },
      },
      axisLine: {
        //---坐标轴 轴线
        show: false, //---是否显示

        //------------------- 箭头 -------------------------
        symbol: ["none"], //---是否显示轴线箭头
        symbolSize: [8, 8], //---箭头大小
        symbolOffset: [0, 7], //---箭头位置

        //------------------- 线 -------------------------
        lineStyle: {
          color: "#57595a",
          width: 1,
          type: "solid",
        },
      },
      splitLine: {
        //---grid 区域中的分隔线
        show: true, //---是否显示，'category'类目轴不显示，此时我的y轴为类目轴，splitLine属性是有意义的
        lineStyle: {
          color: "#1ac0eb4d",
          width: 1,
          type: "dashed", //---类型
        },
      },
    },
    color: "rgba(132,0,255,1)",
    series: [
      {
        data: realData,
        type: "line",
        name: "当月新收押",
        areaStyle: {
          // origin: 'start'
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(84,96,185,1)",
              },
              {
                offset: rateHigh,
                color: "rgba(84,96,185,1)",
              },
              {
                offset: rateHigh + 0.001,
                color: "transparent",
              },
            ],
          },
        },
        // markLine: {
        //   data: [
        //     {
        //       yAxis: thretholdHigh,
        //     },
        //     {
        //       yAxis: thretholdLow,
        //       lineStyle: {
        //         color: "red",
        //       },
        //     },
        //   ],
        // },
        symbol: "none", //曲线图的转折处的圆点图片
        z: 10,
        smooth: true,
      },
      {
        data: realData,
        name: "当月新收押",
        type: "line",
        showSymbol: false, // hide data item circle
        lineStyle: {
          width: 0, // hide line
        },
        areaStyle: {
          origin: "end",
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "transparent",
              },
              {
                offset: rateLow,
                color: "transparent",
              },
              {
                offset: rateLow + 0.001,
                color: "rgba(84,96,185,1)",
              },
            ],
          },
        },
        symbol: "none", //曲线图的转折处的圆点图片
        smooth: true,
      },
    ],
  };
  myChart1.setOption(option1.value);
  //不需要刷新，动态适配宽度
  window.addEventListener("resize", () => {
    // 当前视口宽度
    nowClientWidth.value = document.documentElement.clientWidth;
    //保持最新的option，否则只能刷新浏览器才能自适应
    let options1 = {
      tooltip: {
        show: true,
        trigger: "axis",
        axisPointer: {
          type: "line",
          lineStyle: {
            width: 1, // 这里设置轴线的宽度
            color: "rgba(0, 178, 255, 1)", // 你可以同时更改颜色
            type: "dashed",
          },
        },
        backgroundColor: "rgba(0, 51, 65, 1)",
        borderColor: "gba(0, 178, 255, 1)",
        textStyle: {
          fontSize: nowSize(12),
          color: "rgba(0, 178, 255, 1)",
        },
        // alwaysShowContent: true,
        // 自定义提示框内容
        formatter: (data) => {
          let str = "";
          data.reverse().forEach((item) => {
            str =
              '<div style="font-size: 12px;padding: 4px 0">' +
              '<div style="display:inline-block;margin-right:4px;width:10px;height:10px;background-color:' +
              item.color +
              ';"></div>' +
              item.seriesName +
              " : " +
              item.data +
              "</br></div>";
          });
          return str;
        },
      },
      legend: {
        top: `8%`,
        right: "10%",
        itemWidth: 20,
        itemHeight: 7,
        icon: "circle",
        textStyle: {
          color: "rgba(140, 175, 191, 1)",
          rich: {
            a: {
              verticalAlign: "middle",
            },
          },
          padding: [0, 0, -5, 0], //[上、右、下、左]，
        },
      },
      xAxis: {
        show: true,
        type: "category",
        axisTick: {
          show: false, // 这里设置x轴类目分割线不显示
        },
        name: "",
        nameTextStyle: {
          color: "#E8EEF1",
          fontSize: nowSize(12),
          padding: [0, 0, 0, -10],
        },
        axisLine: {
          //---坐标轴 轴线
          show: false, //---是否显示
          //------------------- 箭头 -------------------------
          symbol: ["none"], //---是否显示轴线箭头
          symbolSize: [8, 8], //---箭头大小
          symbolOffset: [0, 7], //---箭头位置
          //------------------- 线 -------------------------
          lineStyle: {
            color: "#57595a",
            width: 1,
            type: "solid",
          },
        },
        boundaryGap: false,
        axisLabel: {
          interval: 0,
          textStyle: {
            color: "#D6F6FF", //字体颜色
            fontSize: nowSize(14), //字体大小
            padding: [5, 0, 0, 0],
          },
        },
        data: ["6/1", "6/2", "6/3", "6/4", "6/5", "6/6", "6/7"],
      },
      yAxis: {
        type: "value",
        show: true,
        // type:'category',
        // 设置刻度间隔
        interval: 200,
        max: yAxisMax,
        // fontSize: nowSize(12),
        name: "",
        nameTextStyle: {
          color: "#E8EEF1",
          fontSize: nowSize(12),
          padding: [0, 0, 0, -20],
        },
        axisLabel: {
          color: "#8CAFBF", // 设置 y 轴刻度值颜色
          fontSize: nowSize(14),
          formatter: function (value) {
            return value + "";
          },
        },
        axisLine: {
          //---坐标轴 轴线
          show: false, //---是否显示

          //------------------- 箭头 -------------------------
          symbol: ["none"], //---是否显示轴线箭头
          symbolSize: [8, 8], //---箭头大小
          symbolOffset: [0, 7], //---箭头位置

          //------------------- 线 -------------------------
          lineStyle: {
            color: "#57595a",
            width: 1,
            type: "solid",
          },
        },
        splitLine: {
          //---grid 区域中的分隔线
          show: true, //---是否显示，'category'类目轴不显示，此时我的y轴为类目轴，splitLine属性是有意义的
          lineStyle: {
            color: "#1ac0eb4d",
            width: 1,
            type: "dashed", //---类型
          },
        },
      },
      color: "rgba(132,0,255,1)",
      series: [
        {
          data: realData,
          type: "line",
          name: "当月新收押",
          areaStyle: {
            // origin: 'start'
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(84,96,185,1)",
                },
                {
                  offset: rateHigh,
                  color: "rgba(84,96,185,1)",
                },
                {
                  offset: rateHigh + 0.001,
                  color: "transparent",
                },
              ],
            },
          },
          // markLine: {
          //   data: [
          //     {
          //       yAxis: thretholdHigh,
          //     },
          //     {
          //       yAxis: thretholdLow,
          //       lineStyle: {
          //         color: "red",
          //       },
          //     },
          //   ],
          // },
          symbol: "none", //曲线图的转折处的圆点图片
          z: 10,
          smooth: true,
        },
        {
          data: realData,
          name: "当月新收押",
          type: "line",
          showSymbol: false, // hide data item circle
          lineStyle: {
            width: 0, // hide line
          },
          areaStyle: {
            origin: "end",
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "transparent",
                },
                {
                  offset: rateLow,
                  color: "transparent",
                },
                {
                  offset: rateLow + 0.001,
                  color: "rgba(84,96,185,1)",
                },
              ],
            },
          },
          symbol: "none", //曲线图的转折处的圆点图片
          smooth: true,
        },
      ],
    };
    myChart1.setOption(options1);
    myChart1.resize();
  });
});
const nowSize = (val, initWidth = 2560) => {
  return val * (nowClientWidth.value / initWidth);
};
const activeFn1 = (val) => {
  activevalue1.value = val;
};
const activeFn2 = (val) => {
  activevalue2.value = val;
};
const tabFn = (val) => {
  activevalue3.value = val;
};
const calculatePercentageInRange = (arr, target) => {
  // 首先找到数组的最大值和最小值
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  // 检查最大值和最小值是否相等，如果相等，则无法计算百分比（因为分母为0）
  if (max === min) {
    return "无法计算百分比，因为所有值都相等。";
  }

  // 计算目标数在最大值和最小值之间的百分数
  const percentage = (target - min) / (max - min);

  // 返回计算得到的百分数，保留两位小数
  return percentage.toFixed(2);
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
  height: 955px;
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
    // align-items: center;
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
    }
    .charts-title1 {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: 0 auto;
      margin-top: 10px;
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
      .title-tab {
        width: 120px;
        height: 18px;
        display: flex;
        position: absolute;
        right: 0;
        top: -5px;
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
        :nth-child(2) {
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
    #my-echarts1 {
      width: 100%;
      height: 250px;
      background: rgba(0, 12, 42, 0.5);
    }
    .charts-title2 {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: 0 auto;
      margin-top: 10px;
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
      .title-tab {
        width: 180px;
        height: 18px;
        display: flex;
        position: absolute;
        right: 0;
        top: -5px;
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
    .list-tabbox {
      width: 90%;
      height: 28px;
      display: flex;
      justify-content: space-between;
      .tab {
        width: 31%;
        height: 30px;
        display: flex;
        justify-content: center;
        background: rgba(24, 65, 105, 1);
        border: 1px solid rgba(43, 95, 218, 1);
        cursor: pointer;
        .tab-text1 {
          line-height: 30px;
          color: rgba(97, 147, 163, 1);
          font-size: 12px;
          display: flex;
          align-items: center;
        }
        .tab-text2 {
          line-height: 30px;
          color: rgba(97, 147, 163, 1);
          font-size: 17px;
          margin-left: 5px;
          display: flex;
          align-items: center;
        }
      }
      .tab-active {
        width: 31%;
        height: 30px;
        display: flex;
        justify-content: center;
        background: rgba(24, 65, 105, 1);
        border: 1px solid rgba(0, 255, 255, 1);
        cursor: pointer;
        .tab-text1 {
          line-height: 30px;
          color: rgba(0, 255, 255, 1);
          font-weight: 600;
          font-size: 12px;
          display: flex;
          align-items: center;
        }
        .tab-text2 {
          line-height: 30px;
          color: rgba(0, 255, 255, 1);
          font-size: 17px;
          font-weight: 600;
          margin-left: 5px;
          display: flex;
          align-items: center;
        }
      }
    }
    .rengongxuncha-zhongduanyujing {
      width: 90%;
      display: flex;
      justify-content: flex-end;
      .rengongxuncha {
        width: 80px;
        height: 20px;
        font-size: 10px;
        color: #ffffff;
        text-align: center;
        background: rgba(14, 46, 142, 1);
        border-radius: 5px;
        line-height: 20px;
        cursor: pointer;
      }
      .zhongduanyujing {
        margin-left: 10px;
        width: 80px;
        height: 20px;
        font-size: 10px;
        color: #ffffff;
        text-align: center;
        background: rgba(14, 46, 142, 1);
        border-radius: 5px;
        cursor: pointer;
        line-height: 20px;
      }
    }
    .list {
      width: 95%;
      height: 470px;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      .item-box {
        width: 100%;
        height: 70px;
        border: 1px solid rgba(2, 167, 240, 1);
        background: linear-gradient(
          128deg,
          rgba(25, 95, 146, 0.3) 0%,
          rgba(6, 70, 150, 0.3) 100%
        );
        position: relative;
        .item-box-1 {
          width: 100%;
          height: 25px;
          border-bottom: 1px solid rgba(14, 86, 143, 1);
          display: flex;
          justify-content: space-between;
          .item-title {
            width: 100px;
            height: 95%;
            color: #ffffff;
            font-size: 12px;
            background: linear-gradient(
              128deg,
              rgba(25, 95, 146, 1) 0%,
              rgba(6, 70, 150, 1) 100%
            );
            border-bottom-right-radius: 20px;
            text-align: center;
          }
          .item-title-2 {
            width: 170px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            .item-title-2-img {
              width: 15px;
              height: 15px;
              position: relative;
              img {
                width: 100%;
                height: 100%;
                position: absolute;
                top: 0;
              }
            }
            .item-title-2-timer {
              color: #ffffff;
              font-size: 10px;
            }
            .item-title-2-status {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 50px;
              border: 1px solid red;
              border-radius: 5px;
              background: red;
              color: #ffffff;
              font-size: 10px;
            }
          }
        }
        .item-box-text{
          width: 100%;
          height: 45px;
          color: #ffffff;
          font-size: 10px;
          box-sizing: border-box;
          padding: 5px 10px 5px 10px;
        }
        .yujingdiv{
          position: absolute;
          right: 0;
          bottom: 0;
          color: #AAAAAA;
          font-size: 8px;
        }
      }
    }
    .fanye {
      height: 32px;
      .el-pagination {
        width: 322px;
        margin: auto;
        background-color: transparent;
      }
    }
  }
}
</style>
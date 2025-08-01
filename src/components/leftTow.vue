<template>
  <div class="left">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">监所概览</div>
        <div class="gengduo">更多 〉</div>
      </div>
      <div class="charts-title">
        <div class="charts-title-img"></div>
        <div class="charts-title-text">警力装备</div>
      </div>
      <div class="charts-box" id="echarts1"></div>
      <div class="charts-title">
        <div class="charts-title-img"></div>
        <div class="charts-title-text">业务装备</div>
      </div>
      <div class="yewuzhuangbei-box">
        <div class="yewuzhuangbei-box-img">
          <img src="../assets/img/业务装备@2x.webp" alt="" />
        </div>
        <div class="yewuzhuangbei-box-textbox">
          <div class="text1">业务装备</div>
          <div class="text2">
            <img src="../assets/img/箭头@2x.webp" alt="" />
          </div>
          <div class="text3"><span>2120</span></div>
        </div>
      </div>
      <div class="yewuzhuangbei-itembox">
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/仓内屏@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">1200<span>个</span></div>
            <div class="text2">仓内屏</div>
          </div>
        </div>
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/待核查@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">200<span>个</span></div>
            <div class="text2">仓外屏</div>
          </div>
        </div>
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/监控设备@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">12<span>个</span></div>
            <div class="text2">监控设备</div>
          </div>
        </div>
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/移动执法设备@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">18<span>个</span></div>
            <div class="text2">移动执法设备</div>
          </div>
        </div>
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/物品存储设备@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">100<span>个</span></div>
            <div class="text2">物品储存设备</div>
          </div>
        </div>
        <div class="yewuzhuangbei-item">
          <div class="yewuzhuangbei-item-img">
            <img src="../assets/img/集成设备@2x.webp" alt="" />
          </div>
          <div class="yewuzhuangbei-item-textbox">
            <div class="text1">100<span>个</span></div>
            <div class="text2">集成设备</div>
          </div>
        </div>
      </div>
      <div class="charts-title">
        <div class="charts-title-img"></div>
        <div class="charts-title-text">功能室配备</div>
      </div>
      <div class="gongnengshi">
        <div class="gongnengshi-box1">
          <div class="gongnengshi-box1-1">
            <div class="box1">功能室</div>
            <div class="box2">2968</div>
            <div class="box3">
              <img src="../assets/img/功能室总数@2x.webp" alt="" />
            </div>
            <div class="box4">总数</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">监控中心</div>
            <div class="gongnengshi-box1-2-2">89</div>
          </div>
        </div>
        <div class="gongnengshi-box2">
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">监室</div>
            <div class="gongnengshi-box1-2-2">120</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">审讯室</div>
            <div class="gongnengshi-box1-2-2">98</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">谈话室</div>
            <div class="gongnengshi-box1-2-2">19</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">会见室</div>
            <div class="gongnengshi-box1-2-2">30</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">办案区</div>
            <div class="gongnengshi-box1-2-2">10</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">矛盾化解室</div>
            <div class="gongnengshi-box1-2-2">12</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">接待大厅</div>
            <div class="gongnengshi-box1-2-2">10</div>
          </div>
          <div class="gongnengshi-box1-2">
            <div class="gongnengshi-box1-2-1">其他</div>
            <div class="gongnengshi-box1-2-2">350</div>
          </div>
        </div>
      </div>
    </div>
    <Input class="inuput-box"></Input>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import Input from "../components/input.vue";
const nowClientWidth = ref(document.documentElement.clientWidth);
const activevalue = ref("1");
const option1 = ref({});
onMounted(() => {
  document.getElementById("echarts1").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("echarts1"));
  option1.value = {
    // backgroundColor: "#021032",
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(9,40,84,0.8)",
      borderColor: "rgba(9,40,84,0.8)",
      textStyle: {
        fontSize: 20,
        color: "#fff",
      },
      axisPointer: {
        type: "shadow",
      },
      formatter: function (params) {
        console.log(params[0].name);
        return (
          "<span style='font-size:12px;color:'#fff'>" +
          params[0].name +
          "</span>" +
          "&nbsp;&nbsp;<span style='font-size:12px;color:'#fff'>" +
          params[0].value +
          "</span>"
        );
      },
    },
    grid: {
      left: "5%",
      right: "5%",
      top: "0%",
      bottom: "-10%", // 特殊
      containLabel: true,
    },
    xAxis: [
      {
        type: "value",
        show: false,
        interval: 200,
        max: 10000,
      },
    ],
    yAxis: [
      {
        type: "category",
        splitLine: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        inverse: true,
        data: [
          "管教岗",
          "医疗岗",
          "巡控岗",
          "押解岗",
          "窗口岗",
          "代购岗",
          "后勤岗",
        ],
        axisLabel: {
          color: "#D6F6FF",
          fontSize: nowSize(14),
          margin: 10,
          formatter: (name, index) => {
            const id = index + 1;
            return `{nameStyle|${name}}`;
            // if (id < 6) {
            //   return `{id|${id}}{nameStyle|${name}}`;
            // } else {
            //   return `{ids|${id}}{nameStyle|${name}}`;
            // }
          },
          rich: {
            id: {
              padding: [0, 0, 0, 2],
              fontSize: 16,
              color: "#fff",
            },
            ids: {
              padding: [0, 0, 0, 2],
              fontSize: 12,
              color: "#b4bec8",
            },
            nameStyle: {
              padding: [0, 10, 0, 2],
              fontSize: nowSize(14),
              color: "rgba(113, 134, 163, 1)",
            },
            rank: {
              width: 32,
              height: 24,
              padding: [5, 6, 0, 0],
              fontSize: 20,
              align: "center",
              color: "#ffffff",
              backgroundColor: new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                {
                  offset: 0,
                  color: "#E7F4FF",
                },
                {
                  offset: 0.95,
                  color: "#fff",
                },
              ]),
            },
            rank1: {
              width: 32,
              height: 24,
              padding: [5, 6, 0, 0],
              fontSize: 20,
              align: "center",
              //   color: "#ffffff",
              color: "#FF992B",
              backgroundColor: new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                {
                  offset: 0,
                  color: "#E7F4FF",
                },
                {
                  offset: 0.95,
                  color: "#fff",
                },
              ]),
            },
          },
        },
      },
      {
        inverse: true,
        axisTick: "none",
        axisLine: "none",
        show: true,
        axisLabel: {
          color: "#D6F6FF",
          fontSize: nowSize(14),
          margin: 20,
          formatter: function (value) {
            return value;
          },
        },
        data: [8320, 7428, 6428, 5428, 6340, 4526, 3200],
      },
    ],
    series: [
      {
        type: "bar",
        barWidth: 8, // 柱子宽度
        MaxSize: 0,
        showBackground: true,
        // backgroundStyle: {
        //   color: "rgba(10, 68, 131, 0.45)",
        //   borderRadius: 0, //设置背景的圆角
        // },
        data: [
          {
            value: 8320,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 7428,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 6428,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 5428,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 6340,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 4526,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
          {
            value: 3200,
            itemStyle: {
              borderRadius: 0,
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  {
                    offset: 0,
                    color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                  },
                  {
                    offset: 0.2,
                    color: "#5D96E4", // 0% 处的颜色
                  },
                  {
                    offset: 1,
                    color: "#107BFF", // 100% 处的颜色
                  },
                ],
                global: false, // 缺省为 false
              },
            },
          },
        ],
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
      // backgroundColor: "#021032",
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(9,40,84,0.8)",
        borderColor: "rgba(9,40,84,0.8)",
        textStyle: {
          fontSize: 20,
          color: "#fff",
        },
        axisPointer: {
          type: "shadow",
        },
        formatter: function (params) {
          console.log(params[0].name);
          return (
            "<span style='font-size:12px;color:'#fff'>" +
            params[0].name +
            "</span>" +
            "&nbsp;&nbsp;<span style='font-size:12px;color:'#fff'>" +
            params[0].value +
            "</span>"
          );
        },
      },
      grid: {
        left: "5%",
        right: "5%",
        top: "0%",
        bottom: "-10%", // 特殊
        containLabel: true,
      },
      xAxis: [
        {
          type: "value",
          show: false,
          interval: 200,
          max: 10000,
        },
      ],
      yAxis: [
        {
          type: "category",
          splitLine: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          inverse: true,
          data: [
            "管教岗",
            "医疗岗",
            "巡控岗",
            "押解岗",
            "窗口岗",
            "代购岗",
            "后勤岗",
          ],
          axisLabel: {
            color: "#D6F6FF",
            fontSize: nowSize(14),
            margin: 10,
            formatter: (name, index) => {
              const id = index + 1;
              console.log(id, name);
              return `{nameStyle|${name}}`;
              // if (id < 6) {
              //   return `{id|${id}}{nameStyle|${name}}`;
              // } else {
              //   return `{ids|${id}}{nameStyle|${name}}`;
              // }
            },
            rich: {
              id: {
                padding: [0, 0, 0, 2],
                fontSize: 16,
                color: "#fff",
              },
              ids: {
                padding: [0, 0, 0, 2],
                fontSize: 12,
                color: "#b4bec8",
              },
              nameStyle: {
                padding: [0, 10, 0, 2],
                fontSize: nowSize(14),
                color: "rgba(113, 134, 163, 1)",
              },
              rank: {
                width: 32,
                height: 24,
                padding: [5, 6, 0, 0],
                fontSize: 20,
                align: "center",
                color: "#ffffff",
                backgroundColor: new echarts.graphic.LinearGradient(
                  0,
                  1,
                  1,
                  1,
                  [
                    {
                      offset: 0,
                      color: "#E7F4FF",
                    },
                    {
                      offset: 0.95,
                      color: "#fff",
                    },
                  ]
                ),
              },
              rank1: {
                width: 32,
                height: 24,
                padding: [5, 6, 0, 0],
                fontSize: 20,
                align: "center",
                //   color: "#ffffff",
                color: "#FF992B",
                backgroundColor: new echarts.graphic.LinearGradient(
                  0,
                  1,
                  1,
                  1,
                  [
                    {
                      offset: 0,
                      color: "#E7F4FF",
                    },
                    {
                      offset: 0.95,
                      color: "#fff",
                    },
                  ]
                ),
              },
            },
          },
        },
        {
          inverse: true,
          axisTick: "none",
          axisLine: "none",
          show: true,
          axisLabel: {
            color: "#D6F6FF",
            fontSize: nowSize(14),
            margin: 20,
            formatter: function (value) {
              return value;
            },
          },
          data: [8320, 7428, 6428, 5428, 6340, 4526, 3200],
        },
      ],
      series: [
        {
          type: "bar",
          barWidth: 8, // 柱子宽度
          MaxSize: 0,
          showBackground: true,
          // backgroundStyle: {
          //   color: "rgba(10, 68, 131, 0.45)",
          //   borderRadius: 0, //设置背景的圆角
          // },
          data: [
            {
              value: 8320,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 7428,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 6428,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 5428,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 6340,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 4526,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
            {
              value: 3200,
              itemStyle: {
                borderRadius: 0,
                color: {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: "rgba(177,211,245,0.1)", // 0% 处的颜色
                    },
                    {
                      offset: 0.2,
                      color: "#5D96E4", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#107BFF", // 100% 处的颜色
                    },
                  ],
                  global: false, // 缺省为 false
                },
              },
            },
          ],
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
const activeFn = (val) => {
  activevalue.value = val;
};
</script>

<style lang="scss" scoped>
.left {
  width: 435px;
  height: 955px;
  display: flex;
  flex-wrap: wrap;
  align-content: space-between;
  position: relative;
  .solide1 {
    width: 435px;
    height: 955px;
    background: linear-gradient(
      90deg,
      rgba(12, 54, 91, 0.8) 0%,
      rgba(2, 26, 48, 0.3) 100%
    );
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
      .gengduo {
        font-weight: normal;
        font-size: 14px;
        color: #0cc6e2;
        position: absolute;
        right: 0;
        top: 7px;
        cursor: pointer;
      }
    }
    .charts-title {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: auto;
      margin-top: 15px;
      // border: 1px solid red;
      .charts-title-img {
        width: 15px;
        height: 15px;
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
      }
    }
    .charts-box {
      width: 100%;
      height: 190px;
      // border: 1px solid red;
      margin-top: 5px;
    }
    .yewuzhuangbei-box {
      width: 407px;
      height: 86px;
      margin: auto;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      .yewuzhuangbei-box-img {
        width: 86px;
        height: 86px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .yewuzhuangbei-box-textbox {
        width: 321px;
        height: 42px;
        background: linear-gradient(
          270deg,
          rgba(42, 73, 103, 0) 0%,
          rgba(32, 121, 165, 0.28) 81%,
          rgba(31, 125, 170, 0) 100%
        );
        display: flex;
        justify-content: space-around;
        align-items: center;
        .text1 {
          font-weight: normal;
          font-size: 16px;
          color: #fbfdfd;
          line-height: 9px;
          text-shadow: 0px 20px 50px rgba(0, 0, 0, 0.5);
        }
        .text2 {
          width: 23px;
          height: 16px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .text3 {
          width: 60px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(
            180deg,
            rgba(0, 178, 255, 0) 40%,
            rgba(0, 171, 255, 0.35) 60%,
            rgba(0, 117, 255, 0) 100%
          );
          span {
            font-weight: bold;
            font-size: 20px;
            color: #f8fdfc;
            text-shadow: 0px 0px 15px rgba(121, 255, 161, 0.5);
          }
        }
      }
    }
    .yewuzhuangbei-itembox {
      width: 404px;
      height: 206px;
      margin: auto;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      .yewuzhuangbei-item {
        width: 194px;
        height: 62px;
        display: flex;
        align-items: center;
        background: rgba(44, 82, 149, 0.1);
        .yewuzhuangbei-item-img {
          width: 52px;
          height: 52px;
          margin-left: 8px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .yewuzhuangbei-item-textbox {
          width: 117px;
          margin-left: 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          .text1 {
            width: 100%;
            font-weight: bold;
            font-size: 18px;
            color: #f8fdfc;
            text-shadow: 0px 0px 15px rgba(121, 237, 255, 0.5);
            span {
              font-weight: normal;
              font-size: 14px;
              color: #8b9fa9;
            }
          }
          .text2 {
            width: 100%;
            font-weight: normal;
            font-size: 14px;
            color: #7186a3;
          }
        }
      }
    }
    .gongnengshi {
      width: 406px;
      height: 280px;
      margin: auto;
      display: flex;
      justify-content: space-between;
      margin-top: 30px;
      .gongnengshi-box1 {
        width: 123px;
        height: 280px;
        display: flex;
        flex-wrap: wrap;
        align-content: space-between;
        .gongnengshi-box1-1 {
          background: rgba(40, 120, 255, 0.1);
          width: 123px;
          height: 204px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          box-shadow: 0 0 1.5vw #1f69b9b9 inset;
          background: linear-gradient(#33cdfa, #33cdfa) left top,
            linear-gradient(#33cdfa, #33cdfa) left top,
            linear-gradient(#33cdfa, #33cdfa) right top,
            linear-gradient(#33cdfa, #33cdfa) right top,
            linear-gradient(#33cdfa, #33cdfa) left bottom,
            linear-gradient(#33cdfa, #33cdfa) left bottom,
            linear-gradient(#33cdfa, #33cdfa) right bottom,
            linear-gradient(#33cdfa, #33cdfa) right bottom;
          background-repeat: no-repeat;
          background-size: 1px 5px, 5px 1px;
          .box1 {
            width: 100%;
            height: 24px;
            text-align: center;
            font-weight: 400;
            font-size: 14px;
            color: #cdfbfe;
            line-height: 24px;
            background: linear-gradient(
              90deg,
              rgba(0, 117, 255, 0.5) 0%,
              rgba(17, 87, 169, 0.1) 100%
            );
          }
          .box2 {
            width: 100%;
            text-align: center;
            font-weight: bold;
            font-size: 22px;
            color: #00eaff;
            line-height: 24px;
          }
          .box3 {
            width: 75px;
            height: 78px;
            img {
              width: 100%;
              height: 100%;
            }
          }
          .box4 {
            width: 100%;
            text-align: center;
            font-weight: normal;
            font-size: 12px;
            color: #ffffff;
            line-height: 16px;
          }
        }
        .gongnengshi-box1-2 {
          width: 123px;
          height: 58px;
          .gongnengshi-box1-2-1 {
            width: 100%;
            font-weight: 400;
            font-size: 14px;
            color: #ffffff;
            line-height: 19px;
          }
          .gongnengshi-box1-2-2 {
            width: 125px;
            height: 36px;
            background-image: url("../assets/img/数据背景@2x.webp");
            background-size: 100% 100%;
            font-weight: 400;
            font-size: 20px;
            color: #ffffff;
            box-sizing: border-box;
            padding: 5px 0px 0px 5px;
          }
        }
      }
      .gongnengshi-box2 {
        width: 268px;
        height: 280px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-content: space-between;
        .gongnengshi-box1-2 {
          width: 123px;
          height: 58px;
          .gongnengshi-box1-2-1 {
            width: 100%;
            font-weight: 400;
            font-size: 14px;
            color: #ffffff;
            line-height: 19px;
          }
          .gongnengshi-box1-2-2 {
            width: 125px;
            height: 36px;
            background-image: url("../assets/img/数据背景@2x.webp");
            background-size: 100% 100%;
            font-weight: 400;
            font-size: 20px;
            color: #ffffff;
            box-sizing: border-box;
            padding: 5px 0px 0px 5px;
          }
        }
      }
    }
  }
  .inuput-box {
    position: absolute;
    top: -44px;
  }
}
</style>
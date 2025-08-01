<template>
  <div class="right">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">诉讼阶段分布</div>
      </div>
      <div class="slide-box1">
        <div class="slide-box1-item1">
          <div class="slide-box1-item1-1">
            <div>公安</div>
          </div>
          <div class="slide-box1-item1-2">1800<span>人</span></div>
          <div class="slide-box1-item1-3">
            <div>检察院</div>
          </div>
          <div class="slide-box1-item1-4">124<span>人</span></div>
        </div>
        <div class="slide-box1-item2">
          <img src="../assets/img/人图标@2x.webp" alt="" />
        </div>
        <div class="slide-box1-item3">
          <div class="slide-box1-item1-1">
            <div>法院</div>
          </div>
          <div class="slide-box1-item1-2">1800<span>人</span></div>
          <div class="slide-box1-item1-3">
            <div>其他</div>
          </div>
          <div class="slide-box1-item1-4">124<span>人</span></div>
        </div>
        <div class="slide-box1-item4"></div>
      </div>
      <div id="my-echarts1"></div>
      <div class="circle">
        <img src="../assets/img/办案中心总数@2x.webp" alt="" />
        <div>诉讼阶段分布</div>
        <span
          class="bubble"
          v-for="(item, index) in bubbles"
          :key="index"
          :style="{
            '--w': item.w,
            '--c': item.c,
            '--x': item.x,
            '--d':
              parseInt(bubbles.length / 2) +
              1 -
              Math.abs(index - parseInt(bubbles.length / 2)),
          }"
        ></span>
      </div>
    </div>
    <div class="solide2">
      <div class="title-box">
        <div class="title-img">案件分布TOP5</div>
      </div>
      <div id="my-echarts2"></div>
    </div>
    <div class="solide3">
      <div class="title-box">
        <div class="title-img">羁押/出所</div>
        <div class="title-tab">
          <div
            :class="activevalue == '1' ? 'title-item-active' : 'title-item'"
            @click="activeFn('1')"
          >
            近一周
          </div>
          <div
            :class="activevalue == '3' ? 'title-item-active' : 'title-item'"
            @click="activeFn('3')"
          >
            近一月
          </div>
        </div>
      </div>
      <div class="charts-title">
        <div class="charts-title-img"></div>
        <div class="charts-title-text">羁押超期</div>
      </div>
      <div class="slide3-charts-bigbox">
        <div id="big-charts1" class="big-charts1"></div>
        <div id="big-charts2" class="big-charts2"></div>
        <div id="big-charts3" class="big-charts3"></div>
        <div id="big-charts4" class="big-charts4"></div>
      </div>
      <div class="echarts-text">
        <div class="echarts-text-1">已超期</div>
        <div class="echarts-text-2">今日到期</div>
        <div class="echarts-text-3">1日内到期</div>
        <div class="echarts-text-4">3日内到期</div>
      </div>
      <div class="charts-title">
        <div class="charts-title-img"></div>
        <div class="charts-title-text">近期待出所人数</div>
      </div>
      <div class="chusuorenshu-box">
        <div class="chusuorenshu-item">
          <div class="chusuorenshu-img">
            <img src="../assets/img/日期@2x.webp" alt="" />
          </div>
          <div class="chusuorenshu-text-box">
            <div class="chusuorenshu-text1">11</div>
            <div class="chusuorenshu-text2">未来15天</div>
          </div>
        </div>
        <div class="chusuorenshu-item">
          <div class="chusuorenshu-img">
            <img src="../assets/img/日期@2x.webp" alt="" />
          </div>
          <div class="chusuorenshu-text-box">
            <div class="chusuorenshu-text1">5</div>
            <div class="chusuorenshu-text2">未来7天</div>
          </div>
        </div>
        <div class="chusuorenshu-item">
          <div class="chusuorenshu-img">
            <img src="../assets/img/日期@2x.webp" alt="" />
          </div>
          <div class="chusuorenshu-text-box">
            <div class="chusuorenshu-text1">10</div>
            <div class="chusuorenshu-text2">未来3天</div>
          </div>
        </div>
      </div>
    </div>
    <timer></timer>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
import timer from "../components/timer.vue";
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
const activevalue = ref("1");
const colors = ["#00BABC", "#009FA4", "#00FFC0"];
const option1 = ref({});
const option2 = ref({});
const option3 = ref({});
const option4 = ref({});
const option5 = ref({});
const option6 = ref({});
onMounted(() => {
  bubbles.value.forEach((i, index) => {
    console.log(i.c);
    // i.c = forArrayValue(colors, index);
  });
  document.getElementById("my-echarts1").removeAttribute("_echarts_instance_");
  document.getElementById("my-echarts2").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts1").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts2").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts3").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts4").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("my-echarts1"));
  const myChart2 = echarts.init(document.getElementById("my-echarts2"));
  const myChart3 = echarts.init(document.getElementById("big-charts1"));
  const myChart4 = echarts.init(document.getElementById("big-charts2"));
  const myChart5 = echarts.init(document.getElementById("big-charts3"));
  const myChart6 = echarts.init(document.getElementById("big-charts4"));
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
      "rgba(103, 212, 112, 1)",
      "rgba(90, 112, 188, 1)",
      "rgba(173, 139, 110, 1)",
      "rgba(188, 191, 92, 1)",
      "rgba(50, 73, 142, 1)",
      "rgba(50, 88, 219, 1)",
      "rgba(13, 174, 227, 1)",
      "rgba(84, 155, 241, 1)",
      "rgba(114, 147, 38, 1)",
      "rgba(49, 130, 234, 1)",
      "rgba(139, 139, 246, 1)",
      "rgba(34, 200, 218, 1)",
    ],
    tooltip: {
      trigger: "item",
    },
    legend: {
      z: 10,
      top: "20%",
      left: "41%",
      orient: "horizontal", // 垂直排列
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
      },
    },
    series: [
      {
        name: "诉讼阶段分布",
        type: "pie",
        radius: ["85%", "74%"],
        // radius: ['38%', '70%'],
        center: ["20.2%", "55%"],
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
          { value: 8, name: "刑事拘留" },
          { value: 8, name: "一审      " },
          { value: 8, name: "补充侦查" },
          { value: 8, name: "逮捕       " },
          { value: 8, name: "二审      " },
          { value: 8, name: "待执行" },
          { value: 8, name: "公安侦查" },
          { value: 8, name: "发回重审" },
          { value: 8, name: "已决" },
          { value: 8, name: "审查起诉" },
          { value: 8, name: "死刑复核" },
          { value: 12, name: "其他" },
        ],
      },
    ],
  };
  option2.value = {
    grid: {
      left: "3%",
      right: "4%",
      bottom: "6%",
      top: "11%",
      containLabel: true,
    },
    tooltip: {
      trigger: "axis",
    },
    // xAxis: {
    //   type: "category",
    //   data: ["诈骗案", "盗窃案", "贩卖毒品案", "帮信罪", "隐瞒犯罪所得罪"],
    //   axisLine: {
    //     show: false,
    //     lineStyle: {
    //       color: "#BAE7FF",
    //       width: 1,
    //       type: "solid",
    //     },
    //   },
    //   axisTick: {
    //     show: false,
    //   },
    // },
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
        padding: [0, 0, 0, 0],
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
      // boundaryGap: false,
      axisLabel: {
        interval: 0,
        textStyle: {
          color: "#D6F6FF", //字体颜色
          fontSize: nowSize(14), //字体大小
          padding: [5, 0, 0, 0],
        },
      },
      data: ["诈骗案", "盗窃案", "贩卖毒品案", "帮信罪", "隐瞒犯罪所得罪"],
    },
    // yAxis: {
    //   axisLine: {
    //     show: false,
    //     lineStyle: {
    //       color: "#BAE7FF",
    //       width: 1,
    //       type: "solid",
    //     },
    //   },
    //   splitLine: {
    //     lineStyle: {
    //       color: "rgba(186, 231, 255, 0.2)",
    //       type: "dashed",
    //     },
    //   },
    //   axisLabel: {
    //     show: true,
    //     textStyle: {
    //       color: "white",
    //     },
    //   },
    //   axisTick: {
    //     show: false,
    //   },
    // },
    yAxis: [
      {
        // type:'category',
        // 设置刻度间隔
        position: "left",
        interval: 100,
        max: 400,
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
    ],
    series: [
      {
        name: "",
        type: "pictorialBar",
        barCategoryGap: "40%",
        symbol: "triangle",
        barWidth: "60%",
        symbol: "path://M0,10 L10,10 C5.5,10 5.5,5 5,0 C4.5,5 4.5,10 0,10 z",
        itemStyle: {
          normal: {
            opacity: 0.8,
            color: new echarts.graphic.LinearGradient(
              0,
              1,
              0,
              0,
              [
                {
                  offset: 0,
                  color: "rgba(255, 255, 255, 0)", // 0% 处的颜色（透明）
                },
                {
                  offset: 0.6,
                  color: "rgba(9, 212, 246, 1)", // 60% 处的颜色（绿色）
                },
                {
                  offset: 1,
                  color: "rgba(244, 195, 69, 1)", // 100% 处的颜色（深绿色）
                },
              ],
              false
            ),
            borderColor: "#50E9AE",
            borderWidth: 1,
            borderRadius: [100, 100],
          },
          emphasis: {
            opacity: 1,
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              1,
              0,
              [
                {
                  offset: 0,
                  color: "rgba(255, 255, 0, 0)", // 0% 处的颜色（透明）
                },
                {
                  offset: 0.6,
                  color: "rgba(91,111,58, 0.5)", // 60% 处的颜色（黄色）
                },
                {
                  offset: 1,
                  color: "rgba(91,111,58, 0.88)", // 100% 处的颜色（深黄色）
                },
              ],
              false
            ),
            borderColor: "#B6D251",
            borderWidth: 1,
            borderRadius: [100, 100],
          },
        },
        label: {
          show: false,
          position: "top",
          formatter: "{c}人",
          color: "white",
          fontSize: 14,
        },
        data: [400, 330, 300, 250, 200],
        z: 10,
      },
    ],
  };
  option3.value = {
    title: {
      text: "135",
      subtext: "",
      left: "43%",
      top: "40%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(15),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "550",
        // fontFamily: "PangMenZhengDao3",
        // textShadowColor: "#C0E6FF", // 阴影颜色
        // textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        // fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: ["rgba(250,103,103,1)", "rgba(60,97,129,1)"],
    tooltip: {
      trigger: "item",
      show: false,
    },
    legend: {
      show: false,
      z: 10,
      top: "20",
      left: "0",
      // orient: "vertical", // 垂直排列
      // icon: "diamond",
      itemGap: nowSize(58),
      itemHeight: 15,
      itemWidth: 15,
      itemStyle: {
        // borderColor: "#ccc", // 边框颜色
        // borderWidth: 2, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(16),
      },
    },
    series: [
      {
        name: "已超期",
        type: "pie",
        radius: ["86.5%", "64%"],
        center: ["50.1%", "50.5%"],
        avoidLabelOverlap: false,
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(20),
            fontWeight: "bold",
          },
        },
        labelLine: {
          // 引导线的配置
          show: false, // 是否显示引导线
          length: 50, // 引导线的长度
          length2: 30, // 引导线的第二段的长度
          lineStyle: {
            // 引导线的样式
            width: 1,
            type: "dashed",
            color: "#ffffff",
          },
        },
        label: {
          position: "center",
          normal: {
            show: true,
            position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
            // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
            formatter: "{d}%", // 标签文本格式器
            rich: {
              a: {
                left: 20,
                padding: [-25, -30, 0, -60], //位置按需要调整
              },
            },
            textStyle: {
              fontSize: nowSize(15), // 修改字体大小
              fontFamily: "MiSans",
            },
          },
        },
        data: [
          {
            value: 135,
            name: "已超期",
            label: {
              color: "rgba(250,103,103,1)",
            },
          },
          {
            value: 65,
            name: "未超期",
            label: {
              color: "rgba(60,97,129,1)",
            },
          },
        ],
      },
    ],
  };
  option4.value = {
    title: {
      text: "240",
      subtext: "",
      left: "43%",
      top: "40%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(15),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "550",
        // fontFamily: "PangMenZhengDao3",
        // textShadowColor: "#C0E6FF", // 阴影颜色
        // textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        // fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: ["rgba(251,200,114,1)", "rgba(60,97,129,1)"],
    tooltip: {
      trigger: "item",
      show: false,
    },
    legend: {
      show: false,
      z: 10,
      top: "20",
      left: "0",
      // orient: "vertical", // 垂直排列
      // icon: "diamond",
      itemGap: nowSize(58),
      itemHeight: 15,
      itemWidth: 15,
      itemStyle: {
        // borderColor: "#ccc", // 边框颜色
        // borderWidth: 2, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(16),
      },
    },
    series: [
      {
        name: "已超期",
        type: "pie",
        radius: ["86.5%", "64%"],
        center: ["50.1%", "50.5%"],
        avoidLabelOverlap: false,
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(20),
            fontWeight: "bold",
          },
        },
        labelLine: {
          // 引导线的配置
          show: false, // 是否显示引导线
          length: 50, // 引导线的长度
          length2: 30, // 引导线的第二段的长度
          lineStyle: {
            // 引导线的样式
            width: 1,
            type: "dashed",
            color: "#ffffff",
          },
        },
        label: {
          position: "center",
          normal: {
            show: true,
            position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
            // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
            formatter: "{d}%", // 标签文本格式器
            rich: {
              a: {
                left: 20,
                padding: [-25, -30, 0, -60], //位置按需要调整
              },
            },
            textStyle: {
              fontSize: nowSize(15), // 修改字体大小
              fontFamily: "MiSans",
            },
          },
        },
        data: [
          {
            value: 65,
            name: "已超期",
            label: {
              color: "rgba(251,200,114,1)",
            },
          },
          {
            value: 135,
            name: "未超期",
            label: {
              color: "rgba(60,97,129,1)",
            },
          },
        ],
      },
    ],
  };
  option5.value = {
    title: {
      text: "35",
      subtext: "",
      left: "43%",
      top: "40%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(15),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "550",
        // fontFamily: "PangMenZhengDao3",
        // textShadowColor: "#C0E6FF", // 阴影颜色
        // textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        // fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: ["rgba(101,124,232,1)", "rgba(60,97,129,1)"],
    tooltip: {
      trigger: "item",
      show: false,
    },
    legend: {
      show: false,
      z: 10,
      top: "20",
      left: "0",
      // orient: "vertical", // 垂直排列
      // icon: "diamond",
      itemGap: nowSize(58),
      itemHeight: 15,
      itemWidth: 15,
      itemStyle: {
        // borderColor: "#ccc", // 边框颜色
        // borderWidth: 2, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(16),
      },
    },
    series: [
      {
        name: "已超期",
        type: "pie",
        radius: ["86.5%", "64%"],
        center: ["50.1%", "50.5%"],
        avoidLabelOverlap: false,
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(20),
            fontWeight: "bold",
          },
        },
        labelLine: {
          // 引导线的配置
          show: false, // 是否显示引导线
          length: 50, // 引导线的长度
          length2: 30, // 引导线的第二段的长度
          lineStyle: {
            // 引导线的样式
            width: 1,
            type: "dashed",
            color: "#ffffff",
          },
        },
        label: {
          position: "center",
          normal: {
            show: true,
            position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
            // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
            formatter: "{d}%", // 标签文本格式器
            rich: {
              a: {
                left: 20,
                padding: [-25, -30, 0, -60], //位置按需要调整
              },
            },
            textStyle: {
              fontSize: nowSize(15), // 修改字体大小
              fontFamily: "MiSans",
            },
          },
        },
        data: [
          {
            value: 85,
            name: "已超期",
            label: {
              color: "rgba(250,103,103,1)",
            },
          },
          {
            value: 115,
            name: "未超期",
            label: {
              color: "rgba(60,97,129,1)",
            },
          },
        ],
      },
    ],
  };
  option6.value = {
    title: {
      text: "20",
      subtext: "",
      left: "43%",
      top: "40%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(15),
        color: "#ffffff",
        // align: "20%",
        fontWeight: "550",
        // fontFamily: "PangMenZhengDao3",
        // textShadowColor: "#C0E6FF", // 阴影颜色
        // textShadowBlur: 10, // 阴影模糊度
        textShadowOffsetX: 0, // 阴影水平偏移
        textShadowOffsetY: 0, // 阴影垂直偏移
      },
      subtextStyle: {
        fontSize: nowSize(15),
        color: "#F5FBFF",
        // fontFamily: "SourceHanSansCNBold",
        fontWeight: "bold",
      },
    },
    color: ["rgba(59,193,233,1)", "rgba(60,97,129,1)"],
    tooltip: {
      trigger: "item",
      show: false,
    },
    legend: {
      show: false,
      z: 10,
      top: "20",
      left: "0",
      // orient: "vertical", // 垂直排列
      // icon: "diamond",
      itemGap: nowSize(58),
      itemHeight: 15,
      itemWidth: 15,
      itemStyle: {
        // borderColor: "#ccc", // 边框颜色
        // borderWidth: 2, // 边框宽度
      },
      textStyle: {
        //图例文字的样式
        color: "#F5FBFF",
        fontSize: nowSize(16),
      },
    },
    series: [
      {
        name: "已超期",
        type: "pie",
        radius: ["86.5%", "64%"],
        center: ["50.1%", "50.5%"],
        avoidLabelOverlap: false,
        emphasis: {
          label: {
            show: true,
            fontSize: nowSize(20),
            fontWeight: "bold",
          },
        },
        labelLine: {
          // 引导线的配置
          show: false, // 是否显示引导线
          length: 50, // 引导线的长度
          length2: 30, // 引导线的第二段的长度
          lineStyle: {
            // 引导线的样式
            width: 1,
            type: "dashed",
            color: "#ffffff",
          },
        },
        label: {
          position: "center",
          normal: {
            show: true,
            position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
            // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
            formatter: "{d}%", // 标签文本格式器
            rich: {
              a: {
                left: 20,
                padding: [-25, -30, 0, -60], //位置按需要调整
              },
            },
            textStyle: {
              fontSize: nowSize(15), // 修改字体大小
              fontFamily: "MiSans",
            },
          },
        },
        data: [
          {
            value: 100,
            name: "已超期",
            label: {
              color: "rgba(250,103,103,1)",
            },
          },
          {
            value: 100,
            name: "未超期",
            label: {
              color: "rgba(60,97,129,1)",
            },
          },
        ],
      },
    ],
  };
  myChart1.setOption(option1.value);
  myChart2.setOption(option2.value);
  myChart3.setOption(option3.value);
  myChart4.setOption(option4.value);
  myChart5.setOption(option5.value);
  myChart6.setOption(option6.value);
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
        "rgba(103, 212, 112, 1)",
        "rgba(90, 112, 188, 1)",
        "rgba(173, 139, 110, 1)",
        "rgba(188, 191, 92, 1)",
        "rgba(50, 73, 142, 1)",
        "rgba(50, 88, 219, 1)",
        "rgba(13, 174, 227, 1)",
        "rgba(84, 155, 241, 1)",
        "rgba(114, 147, 38, 1)",
        "rgba(49, 130, 234, 1)",
        "rgba(139, 139, 246, 1)",
        "rgba(34, 200, 218, 1)",
      ],
      tooltip: {
        trigger: "item",
      },
      legend: {
        z: 10,
        top: "20%",
        left: "41%",
        orient: "horizontal", // 垂直排列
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
        },
      },
      series: [
        {
          name: "诉讼阶段分布",
          type: "pie",
          radius: ["85%", "74%"],
          // radius: ['38%', '70%'],
          center: ["20.2%", "55%"],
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
            { value: 8, name: "刑事拘留" },
            { value: 8, name: "一审      " },
            { value: 8, name: "补充侦查" },
            { value: 8, name: "逮捕       " },
            { value: 8, name: "二审      " },
            { value: 8, name: "待执行" },
            { value: 8, name: "公安侦查" },
            { value: 8, name: "发回重审" },
            { value: 8, name: "已决" },
            { value: 8, name: "审查起诉" },
            { value: 8, name: "死刑复核" },
            { value: 12, name: "其他" },
          ],
        },
      ],
    };
    let options2 = {
      grid: {
        left: "3%",
        right: "4%",
        bottom: "6%",
        top: "11%",
        containLabel: true,
      },
      tooltip: {
        trigger: "axis",
      },
      // xAxis: {
      //   type: "category",
      //   data: ["诈骗案", "盗窃案", "贩卖毒品案", "帮信罪", "隐瞒犯罪所得罪"],
      //   axisLine: {
      //     show: false,
      //     lineStyle: {
      //       color: "#BAE7FF",
      //       width: 1,
      //       type: "solid",
      //     },
      //   },
      //   axisTick: {
      //     show: false,
      //   },
      // },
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
          padding: [0, 0, 0, 0],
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
        // boundaryGap: false,
        axisLabel: {
          interval: 0,
          textStyle: {
            color: "#D6F6FF", //字体颜色
            fontSize: nowSize(14), //字体大小
            padding: [5, 0, 0, 0],
          },
        },
        data: ["诈骗案", "盗窃案", "贩卖毒品案", "帮信罪", "隐瞒犯罪所得罪"],
      },
      // yAxis: {
      //   axisLine: {
      //     show: false,
      //     lineStyle: {
      //       color: "#BAE7FF",
      //       width: 1,
      //       type: "solid",
      //     },
      //   },
      //   splitLine: {
      //     lineStyle: {
      //       color: "rgba(186, 231, 255, 0.2)",
      //       type: "dashed",
      //     },
      //   },
      //   axisLabel: {
      //     show: true,
      //     textStyle: {
      //       color: "white",
      //     },
      //   },
      //   axisTick: {
      //     show: false,
      //   },
      // },
      yAxis: [
        {
          // type:'category',
          // 设置刻度间隔
          position: "left",
          interval: 100,
          max: 400,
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
      ],
      series: [
        {
          name: "",
          type: "pictorialBar",
          barCategoryGap: "40%",
          symbol: "triangle",
          barWidth: "60%",
          symbol: "path://M0,10 L10,10 C5.5,10 5.5,5 5,0 C4.5,5 4.5,10 0,10 z",
          itemStyle: {
            normal: {
              opacity: 0.8,
              color: new echarts.graphic.LinearGradient(
                0,
                1,
                0,
                0,
                [
                  {
                    offset: 0,
                    color: "rgba(255, 255, 255, 0)", // 0% 处的颜色（透明）
                  },
                  {
                    offset: 0.6,
                    color: "rgba(9, 212, 246, 1)", // 60% 处的颜色（绿色）
                  },
                  {
                    offset: 1,
                    color: "rgba(244, 195, 69, 1)", // 100% 处的颜色（深绿色）
                  },
                ],
                false
              ),
              borderColor: "#50E9AE",
              borderWidth: 1,
              borderRadius: [100, 100],
            },
            emphasis: {
              opacity: 1,
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                1,
                0,
                [
                  {
                    offset: 0,
                    color: "rgba(255, 255, 0, 0)", // 0% 处的颜色（透明）
                  },
                  {
                    offset: 0.6,
                    color: "rgba(91,111,58, 0.5)", // 60% 处的颜色（黄色）
                  },
                  {
                    offset: 1,
                    color: "rgba(91,111,58, 0.88)", // 100% 处的颜色（深黄色）
                  },
                ],
                false
              ),
              borderColor: "#B6D251",
              borderWidth: 1,
              borderRadius: [100, 100],
            },
          },
          label: {
            show: false,
            position: "top",
            formatter: "{c}人",
            color: "white",
            fontSize: 14,
          },
          data: [400, 330, 300, 250, 200],
          z: 10,
        },
      ],
    };
    let options3 = {
      title: {
        text: "135",
        subtext: "",
        left: "43%",
        top: "40%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(15),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "550",
          // fontFamily: "PangMenZhengDao3",
          // textShadowColor: "#C0E6FF", // 阴影颜色
          // textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          // fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: ["rgba(250,103,103,1)", "rgba(60,97,129,1)"],
      tooltip: {
        trigger: "item",
        show: false,
      },
      legend: {
        show: false,
        z: 10,
        top: "20",
        left: "0",
        // orient: "vertical", // 垂直排列
        // icon: "diamond",
        itemGap: nowSize(58),
        itemHeight: 15,
        itemWidth: 15,
        itemStyle: {
          // borderColor: "#ccc", // 边框颜色
          // borderWidth: 2, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(16),
        },
      },
      series: [
        {
          name: "已超期",
          type: "pie",
          radius: ["86.5%", "64%"],
          center: ["50.1%", "50.5%"],
          avoidLabelOverlap: false,
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(20),
              fontWeight: "bold",
            },
          },
          labelLine: {
            // 引导线的配置
            show: false, // 是否显示引导线
            length: 50, // 引导线的长度
            length2: 30, // 引导线的第二段的长度
            lineStyle: {
              // 引导线的样式
              width: 1,
              type: "dashed",
              color: "#ffffff",
            },
          },
          label: {
            position: "center",
            normal: {
              show: true,
              position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
              // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
              formatter: "{d}%", // 标签文本格式器
              rich: {
                a: {
                  left: 20,
                  padding: [-25, -30, 0, -60], //位置按需要调整
                },
              },
              textStyle: {
                fontSize: nowSize(15), // 修改字体大小
                fontFamily: "MiSans",
              },
            },
          },
          data: [
            {
              value: 135,
              name: "已超期",
              label: {
                color: "rgba(250,103,103,1)",
              },
            },
            {
              value: 65,
              name: "未超期",
              label: {
                color: "rgba(60,97,129,1)",
              },
            },
          ],
        },
      ],
    };
    let options4 = {
      title: {
        text: "240",
        subtext: "",
        left: "43%",
        top: "40%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(15),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "550",
          // fontFamily: "PangMenZhengDao3",
          // textShadowColor: "#C0E6FF", // 阴影颜色
          // textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          // fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: ["rgba(251,200,114,1)", "rgba(60,97,129,1)"],
      tooltip: {
        trigger: "item",
        show: false,
      },
      legend: {
        show: false,
        z: 10,
        top: "20",
        left: "0",
        // orient: "vertical", // 垂直排列
        // icon: "diamond",
        itemGap: nowSize(58),
        itemHeight: 15,
        itemWidth: 15,
        itemStyle: {
          // borderColor: "#ccc", // 边框颜色
          // borderWidth: 2, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(16),
        },
      },
      series: [
        {
          name: "已超期",
          type: "pie",
          radius: ["86.5%", "64%"],
          center: ["50.1%", "50.5%"],
          avoidLabelOverlap: false,
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(20),
              fontWeight: "bold",
            },
          },
          labelLine: {
            // 引导线的配置
            show: false, // 是否显示引导线
            length: 50, // 引导线的长度
            length2: 30, // 引导线的第二段的长度
            lineStyle: {
              // 引导线的样式
              width: 1,
              type: "dashed",
              color: "#ffffff",
            },
          },
          label: {
            position: "center",
            normal: {
              show: true,
              position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
              // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
              formatter: "{d}%", // 标签文本格式器
              rich: {
                a: {
                  left: 20,
                  padding: [-25, -30, 0, -60], //位置按需要调整
                },
              },
              textStyle: {
                fontSize: nowSize(15), // 修改字体大小
                fontFamily: "MiSans",
              },
            },
          },
          data: [
            {
              value: 65,
              name: "已超期",
              label: {
                color: "rgba(251,200,114,1)",
              },
            },
            {
              value: 135,
              name: "未超期",
              label: {
                color: "rgba(60,97,129,1)",
              },
            },
          ],
        },
      ],
    };
    let options5 = {
      title: {
        text: "35",
        subtext: "",
        left: "43%",
        top: "40%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(15),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "550",
          // fontFamily: "PangMenZhengDao3",
          // textShadowColor: "#C0E6FF", // 阴影颜色
          // textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          // fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: ["rgba(101,124,232,1)", "rgba(60,97,129,1)"],
      tooltip: {
        trigger: "item",
        show: false,
      },
      legend: {
        show: false,
        z: 10,
        top: "20",
        left: "0",
        // orient: "vertical", // 垂直排列
        // icon: "diamond",
        itemGap: nowSize(58),
        itemHeight: 15,
        itemWidth: 15,
        itemStyle: {
          // borderColor: "#ccc", // 边框颜色
          // borderWidth: 2, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(16),
        },
      },
      series: [
        {
          name: "已超期",
          type: "pie",
          radius: ["86.5%", "64%"],
          center: ["50.1%", "50.5%"],
          avoidLabelOverlap: false,
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(20),
              fontWeight: "bold",
            },
          },
          labelLine: {
            // 引导线的配置
            show: false, // 是否显示引导线
            length: 50, // 引导线的长度
            length2: 30, // 引导线的第二段的长度
            lineStyle: {
              // 引导线的样式
              width: 1,
              type: "dashed",
              color: "#ffffff",
            },
          },
          label: {
            position: "center",
            normal: {
              show: true,
              position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
              // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
              formatter: "{d}%", // 标签文本格式器
              rich: {
                a: {
                  left: 20,
                  padding: [-25, -30, 0, -60], //位置按需要调整
                },
              },
              textStyle: {
                fontSize: nowSize(15), // 修改字体大小
                fontFamily: "MiSans",
              },
            },
          },
          data: [
            {
              value: 85,
              name: "已超期",
              label: {
                color: "rgba(250,103,103,1)",
              },
            },
            {
              value: 115,
              name: "未超期",
              label: {
                color: "rgba(60,97,129,1)",
              },
            },
          ],
        },
      ],
    };
    let options6 = {
      title: {
        text: "20",
        subtext: "",
        left: "43%",
        top: "40%",
        textAlign: "center",
        textStyle: {
          fontSize: nowSize(15),
          color: "#ffffff",
          // align: "20%",
          fontWeight: "550",
          // fontFamily: "PangMenZhengDao3",
          // textShadowColor: "#C0E6FF", // 阴影颜色
          // textShadowBlur: 10, // 阴影模糊度
          textShadowOffsetX: 0, // 阴影水平偏移
          textShadowOffsetY: 0, // 阴影垂直偏移
        },
        subtextStyle: {
          fontSize: nowSize(15),
          color: "#F5FBFF",
          // fontFamily: "SourceHanSansCNBold",
          fontWeight: "bold",
        },
      },
      color: ["rgba(59,193,233,1)", "rgba(60,97,129,1)"],
      tooltip: {
        trigger: "item",
        show: false,
      },
      legend: {
        show: false,
        z: 10,
        top: "20",
        left: "0",
        // orient: "vertical", // 垂直排列
        // icon: "diamond",
        itemGap: nowSize(58),
        itemHeight: 15,
        itemWidth: 15,
        itemStyle: {
          // borderColor: "#ccc", // 边框颜色
          // borderWidth: 2, // 边框宽度
        },
        textStyle: {
          //图例文字的样式
          color: "#F5FBFF",
          fontSize: nowSize(16),
        },
      },
      series: [
        {
          name: "已超期",
          type: "pie",
          radius: ["86.5%", "64%"],
          center: ["50.1%", "50.5%"],
          avoidLabelOverlap: false,
          emphasis: {
            label: {
              show: true,
              fontSize: nowSize(20),
              fontWeight: "bold",
            },
          },
          labelLine: {
            // 引导线的配置
            show: false, // 是否显示引导线
            length: 50, // 引导线的长度
            length2: 30, // 引导线的第二段的长度
            lineStyle: {
              // 引导线的样式
              width: 1,
              type: "dashed",
              color: "#ffffff",
            },
          },
          label: {
            position: "center",
            normal: {
              show: true,
              position: "outside", // 设置标签显示的位置，可以是 'outside', 'inside', 'center'
              // formatter: '{b}: {c} ({d}%)' // 标签文本格式器
              formatter: "{d}%", // 标签文本格式器
              rich: {
                a: {
                  left: 20,
                  padding: [-25, -30, 0, -60], //位置按需要调整
                },
              },
              textStyle: {
                fontSize: nowSize(15), // 修改字体大小
                fontFamily: "MiSans",
              },
            },
          },
          data: [
            {
              value: 100,
              name: "已超期",
              label: {
                color: "rgba(250,103,103,1)",
              },
            },
            {
              value: 100,
              name: "未超期",
              label: {
                color: "rgba(60,97,129,1)",
              },
            },
          ],
        },
      ],
    };
    myChart1.setOption(options1);
    myChart2.setOption(options2);
    myChart3.setOption(options3);
    myChart4.setOption(options4);
    myChart5.setOption(options5);
    myChart6.setOption(options6);
    myChart1.resize();
    myChart2.resize();
    myChart3.resize();
    myChart4.resize();
    myChart5.resize();
    myChart6.resize();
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
.right {
  width: 435px;
  height: 955px;
  display: flex;
  flex-wrap: wrap;
  align-content: space-between;
  .solide1 {
    width: 435px;
    height: 396px;
    background: linear-gradient(
      270deg,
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
    .slide-box1 {
      width: 369px;
      height: 178px;
      //   border: 1px solid red;
      margin: auto;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      .slide-box1-item1 {
        width: 109px;
        height: 116px;
        position: relative;
        // border: 1px solid red;
        .slide-box1-item1-1 {
          width: 70px;
          height: 20px;
          background: linear-gradient(
            90deg,
            rgba(0, 178, 255, 0) 0%,
            rgba(0, 133, 255, 0.27) 74%,
            rgba(0, 117, 255, 0) 100%
          );
          font-size: 14px;
          color: #d6f6ff;
          line-height: 20px;
          text-align: right;
          position: absolute;
          top: 0;
        }
        .slide-box1-item1-2 {
          width: 100%;
          height: 22px;
          font-size: 20px;
          color: #ffffff;
          line-height: 22px;
          text-align: center;
          font-weight: bold;
          position: absolute;
          top: 31px;
          span {
            line-height: 16px;
            font-size: 12px;
            color: #8cafbf;
            font-weight: normal;
          }
        }
        .slide-box1-item1-3 {
          width: 70px;
          height: 20px;
          background: linear-gradient(
            90deg,
            rgba(0, 178, 255, 0) 0%,
            rgba(0, 133, 255, 0.27) 74%,
            rgba(0, 117, 255, 0) 100%
          );
          font-size: 14px;
          color: #d6f6ff;
          line-height: 20px;
          text-align: right;
          position: absolute;
          bottom: 31px;
        }
        .slide-box1-item1-4 {
          width: 100%;
          height: 22px;
          font-size: 20px;
          color: #ffffff;
          line-height: 22px;
          text-align: center;
          font-weight: bold;
          position: absolute;
          bottom: 0;
          span {
            line-height: 16px;
            font-size: 12px;
            color: #8cafbf;
            font-weight: normal;
          }
        }
      }
      .slide-box1-item2 {
        width: 150px;
        height: 178px;
        z-index: 1;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .slide-box1-item3 {
        width: 109px;
        height: 116px;
        position: relative;
        // border: 1px solid red;
        .slide-box1-item1-1 {
          width: 70px;
          height: 20px;
          background: linear-gradient(
            270deg,
            rgba(0, 178, 255, 0) 0%,
            rgba(0, 133, 255, 0.27) 74%,
            rgba(0, 117, 255, 0) 100%
          );
          font-size: 14px;
          color: #d6f6ff;
          line-height: 20px;
          text-align: left;
          position: absolute;
          top: 0;
          right: 0;
        }
        .slide-box1-item1-2 {
          width: 100%;
          height: 22px;
          font-size: 20px;
          color: #ffffff;
          line-height: 22px;
          padding-left: 14px;
          text-align: center;
          font-weight: bold;
          position: absolute;
          top: 31px;
          span {
            line-height: 16px;
            font-size: 12px;
            color: #8cafbf;
            font-weight: normal;
          }
        }
        .slide-box1-item1-3 {
          width: 70px;
          height: 20px;
          background: linear-gradient(
            270deg,
            rgba(0, 178, 255, 0) 0%,
            rgba(0, 133, 255, 0.27) 74%,
            rgba(0, 117, 255, 0) 100%
          );
          font-size: 14px;
          color: #d6f6ff;
          line-height: 20px;
          text-align: left;
          position: absolute;
          bottom: 31px;
          right: 0;
        }
        .slide-box1-item1-4 {
          width: 100%;
          height: 22px;
          font-size: 20px;
          color: #ffffff;
          line-height: 22px;
          text-align: center;
          padding-left: 10px;
          font-weight: bold;
          position: absolute;
          bottom: 0;
          span {
            line-height: 16px;
            font-size: 12px;
            color: #8cafbf;
            font-weight: normal;
          }
        }
      }
      .slide-box1-item4 {
        width: 369px;
        height: 1px;
        background: linear-gradient(
          90deg,
          rgba(130, 192, 254, 0) 0%,
          #65e0f8 50%,
          rgba(130, 192, 254, 0) 100%
        );
        position: absolute;
        z-index: -1;
      }
    }
    #my-echarts1 {
      width: 395px;
      height: 178px;
      //   border: 1px solid red;
      margin: auto;
    }
    .circle {
      position: absolute;
      left: 43px;
      bottom: 24px;
      width: 114px;
      height: 114px;
      border-radius: 50%;
      background: linear-gradient(
        180deg,
        rgba(13, 149, 184, 0) 0%,
        #0d4db8 100%
      );
      // background: red;
      display: flex;
      justify-content: center;
      align-items: center;
      //   z-index: 1;
      img {
        width: 38px;
        height: 40px;
        //   z-index: 1;
      }
      div {
        font-weight: normal;
        font-size: 10px;
        color: #d6f6ff;
        position: absolute;
        top: 80px;
      }
      .bubble {
        position: absolute;
        width: calc(1px * var(--w));
        height: calc(1px * var(--w));
        background: var(--c);
        border-radius: 50%;
        left: calc(50% - calc(1px * calc(var(--w) / 2)));
        opacity: 1;
        bottom: 10%;
        animation: rise 3s infinite linear;
        animation-delay: calc(600ms * var(--d));
        // z-index: -1;
        background-color: rgba(1, 251, 235, 1);
      }
    }
  }
  .solide2 {
    width: 435px;
    height: 232px;
    background: linear-gradient(
      270deg,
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
    #my-echarts2 {
      width: 400px;
      height: 200px;
      //   border: 1px solid red;
      margin: auto;
    }
  }
  .solide3 {
    width: 435px;
    height: 281px;
    background: linear-gradient(
      270deg,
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
      .title-tab {
        width: 180px;
        height: 28px;
        display: flex;
        position: absolute;
        left: 9px;
        top: 3px;
        .title-item {
          width: 60px;
          height: 28px;
          border: 1px solid rgba(26, 192, 235, 0.3);
          font-size: 14px;
          color: #cdebfe;
          text-align: center;
          line-height: 28px;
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
          height: 28px;
          border: 2px solid #0abbdd;
          font-size: 16px;
          color: #cdfbfe;
          text-align: center;
          line-height: 28px;
          cursor: pointer;
        }
        .title-item-active::after {
          content: ""; /* 必须添加content属性*/
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: rgba(0, 234, 255, 1);
          display: block; /* 伪元素默认是行内元素*/
          margin-top: -26px;
          margin-left: 50px;
        }
      }
    }
    .charts-title {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: auto;
      margin-top: 10px;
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
    .slide3-charts-bigbox {
      width: 90%;
      height: 80px;
      display: flex;
      justify-content: space-around;
      margin: auto;
      margin-top: 15px;
      #big-charts1 {
        width: 80px;
        height: 80px;
      }
      .big-charts1 {
        width: 82px;
        height: 82px;
        background-color: rgba(26, 72, 100, 1);
        border-radius: 50%;
      }
      #big-charts2 {
        width: 80px;
        height: 80px;
      }
      .big-charts2 {
        width: 82px;
        height: 82px;
        background-color: rgba(26, 72, 100, 1);
        border-radius: 50%;
      }
      #big-charts3 {
        width: 80px;
        height: 80px;
      }
      .big-charts3 {
        width: 82px;
        height: 82px;
        background-color: rgba(26, 72, 100, 1);
        border-radius: 50%;
      }
      #big-charts4 {
        width: 80px;
        height: 80px;
      }
      .big-charts4 {
        width: 82px;
        height: 82px;
        background-color: rgba(26, 72, 100, 1);
        border-radius: 50%;
      }
    }
    .echarts-text {
      width: 85%;
      display: flex;
      margin: auto;
      justify-content: space-around;
      .echarts-text-1 {
        width: 82px;
        font-size: 14px;
        color: #8cafbf;
        text-align: center;
        margin-top: 7px;
      }
      .echarts-text-2 {
        width: 82px;
        font-size: 14px;
        color: #8cafbf;
        text-align: center;
        margin-top: 7px;
      }
      .echarts-text-3 {
        width: 82px;
        font-size: 14px;
        color: #8cafbf;
        text-align: center;
        margin-top: 7px;
      }
      .echarts-text-4 {
        width: 82px;
        font-size: 14px;
        color: #8cafbf;
        text-align: center;
        margin-top: 7px;
      }
    }
    .chusuorenshu-box {
      width: 85%;
      margin: auto;
      display: flex;
      justify-content: space-between;
      margin-top: 10px;
      .chusuorenshu-item {
        width: 100px;
        height: 40px;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        .chusuorenshu-img {
          width: 35px;
          height: 35px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .chusuorenshu-text-box {
          margin-left: 5px;
          .chusuorenshu-text1 {
            font-weight: normal;
            font-size: 16px;
            color: #00eaff;
          }
          .chusuorenshu-text2 {
            font-weight: normal;
            font-size: 14px;
            color: #7186a3;
          }
        }
      }
    }
  }
}
</style>
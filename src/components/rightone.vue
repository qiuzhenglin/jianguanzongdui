<template>
  <div class="right">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">诉讼阶段分布</div>
      </div>
      <div class="card-list">
        <div class="card-list-1">公安：124人</div>
        <div class="card-list-2">检察院：124人</div>
        <div class="card-list-3">法院：124人</div>
        <div class="card-list-4">其他：124人</div>
      </div>
      <div id="my-echarts7"></div>
      <!-- <div id="my-echarts1"></div> -->
      <!-- <div class="circle">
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
      </div> -->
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
        <!-- <div class="title-tab">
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
        </div> -->
      </div>
      <div class="charts-title">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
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
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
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
const activevalue = ref("1");
const colors = ["#00BABC", "#009FA4", "#00FFC0"];
const option1 = ref({});
const option2 = ref({});
const option3 = ref({});
const option4 = ref({});
const option5 = ref({});
const option6 = ref({});
const option7 = ref({});
onMounted(() => {
  bubbles.value.forEach((i, index) => {
    // i.c = forArrayValue(colors, index);
  });
  // document.getElementById("my-echarts1").removeAttribute("_echarts_instance_");
  document.getElementById("my-echarts2").removeAttribute("_echarts_instance_");
  document.getElementById("my-echarts7").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts1").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts2").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts3").removeAttribute("_echarts_instance_");
  document.getElementById("big-charts4").removeAttribute("_echarts_instance_");
  // const myChart1 = echarts.init(document.getElementById("my-echarts1"));
  const myChart2 = echarts.init(document.getElementById("my-echarts2"));
  const myChart7 = echarts.init(document.getElementById("my-echarts7"));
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
    tooltip: {
      show: true,
      trigger: "axis",
      axisPointer: {
        type: "line",
        lineStyle: {
          width: 44, // 这里设置轴线的宽度
          color: "rgba(150,150,150,0.3)", // 你可以同时更改颜色
          type: "solid",
        },
      },
      backgroundColor: "rgba(0, 51, 65, 1)",
      borderColor: "rgba(0, 0, 0,0)",
      textStyle: {
        fontSize: nowSize(12),
        color: "rgba(0, 178, 255, 1)",
      },
    },
    grid: {
      left: "10%",
      top: "10%",
      height: "65%",
      width: "90%",
    },
    legend: {
      show: false,
      // z: 10,
      top: `${nowSize(3.5)}%`,
      // left: "10%",
      right: "10%",
      height: "25%",
      // orient: "vertical", // 垂直排列
      icon: "rect",
      // itemGap: 31,
      itemHeight: 7,
      itemWidth: 20,
      data: [
        {
          value: 25,
          name: "案件数量",
          itemStyle: {
            color: "rgba(2, 183, 214, 1)",
          },
        },
      ],
      itemStyle: {
        color: "transparent",
        // 间隔
        borderWidth: 1,
      },
      textStyle: {
        //图例文字的样式
        color: "rgba(140, 175, 191, 1)",
        fontSize: nowSize(14),
        rich: {
          a: {
            verticalAlign: "middle",
          },
        },
        padding: [0, 0, -2, 0], //[上、右、下、左]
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
        formatter: function (val) {
          console.log(val);
          var strs = val.split(""); //字符串数组
          var str = "";
          for (var i = 0, s; (s = strs[i++]); ) {
            //遍历字符串数组
            str += s;
            if (!(i % 4)) str += "\n"; //按需要求余
          }
          return str;
        },
      },
      data: ["诈骗案", "盗窃案", "贩卖毒品案", "帮信罪", "掩饰隐瞒犯罪所得罪"],
    },
    yAxis: {
      show: true,
      // type:'category',
      // 设置刻度间隔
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
    series: [
      //蓝色柱子
      {
        z: 0,
        name: "案件数量",
        type: "bar",
        // barGap: "00%",
        // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
        tooltip: {
          show: true,
        },
        data: [300, 200, 170, 250, 220],
        barWidth: nowSize(20), //重点，控制柱子的粗细
        itemStyle: {
          barBorderRadius: 3,
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(255, 255, 255, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(73, 187, 199, 1)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
        //柱子上面的字
        label: {
          show: false,
          position: "top",
          // formatter: function (data) {
          //   return data.value + "件";
          // },
          textStyle: {
            //数值样式
            color: "#E8EEF1",
            fontSize: nowSize(12),
          },
        },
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
  option7.value = {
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
            str +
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
    grid: {
      width: "105%",
      height: "60%",
      top: "20%",
      left: "8%",
    },
    legend: {
      top: `${nowSize(12)}%`,
      right: 0,
      itemWidth: 20,
      itemHeight: 7,
      icon: "rect",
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
          fontSize: nowSize(12), //字体大小
          padding: [5, 0, 0, 0],
        },
        formatter: function (val) {
          // console.log(val);
          var strs = val.split(""); //字符串数组
          var str = "";
          for (var i = 0, s; (s = strs[i++]); ) {
            //遍历字符串数组
            str += s;
            if (!(i % 2)) str += "\n"; //按需要求余
          }
          return str;
        },
      },
      data: [
        "刑事拘留",
        "逮捕",
        "公安侦查1",
        "审查起诉",
        "检查补充侦查",
        "一审",
        "二审",
        "发回重审",
        "死刑复核",
        "待执行",
        "已决",
        "其他",
      ],
    },
    yAxis: {
      show: true,
      // type:'category',
      // 设置刻度间隔
      interval: 20,
      max: 140,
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
    series: [
      {
        name: "人数",
        type: "line", // 设置为折线图
        // 启用区域填充
        // areaStyle: {
        //   normal: {
        //     // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
        //     // 这里使用渐变色填充，从浅蓝色到深蓝色
        //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //       {
        //         offset: 0,
        //         color: "rgba(142, 76, 228, 0.5)",
        //       },
        //       {
        //         offset: 1,
        //         color: "rgba(26,164,253, 0)",
        //       },
        //     ]),
        //   },
        // },
        data: [64, 52, 80, 98, 90, 85, 100, 130, 100, 38, 56, 65],
        lineStyle: {
          color: "rgba(142, 76, 228, 1)", // 设置曲线颜色
        },
        // symbol: `image://${url}`,//曲线图的转折处的圆点图片
        symbol: "none", //曲线图的转折处的圆点图片
        symbolOffset: ["0", "0"],
        symbolSize: [nowSize(10), nowSize(10)],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: "rgba(142, 76, 228, 1)",
          },
        },
        smooth: true,
      },
    ],
  };
  // myChart1.setOption(option1.value);
  myChart2.setOption(option2.value);
  myChart3.setOption(option3.value);
  myChart4.setOption(option4.value);
  myChart5.setOption(option5.value);
  myChart6.setOption(option6.value);
  myChart7.setOption(option7.value);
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
      tooltip: {
        show: true,
        trigger: "axis",
        axisPointer: {
          type: "line",
          lineStyle: {
            width: 44, // 这里设置轴线的宽度
            color: "rgba(150,150,150,0.3)", // 你可以同时更改颜色
            type: "solid",
          },
        },
        backgroundColor: "rgba(0, 51, 65, 1)",
        borderColor: "rgba(0, 0, 0,0)",
        textStyle: {
          fontSize: nowSize(12),
          color: "rgba(0, 178, 255, 1)",
        },
      },
      grid: {
        left: "10%",
        top: "10%",
        height: "65%",
        width: "90%",
      },
      legend: {
        show: false,
        // z: 10,
        top: `${nowSize(3.5)}%`,
        // left: "10%",
        right: "10%",
        height: "25%",
        // orient: "vertical", // 垂直排列
        icon: "rect",
        // itemGap: 31,
        itemHeight: 7,
        itemWidth: 20,
        data: [
          {
            value: 25,
            name: "案件数量",
            itemStyle: {
              color: "rgba(2, 183, 214, 1)",
            },
          },
        ],
        itemStyle: {
          color: "transparent",
          // 间隔
          borderWidth: 1,
        },
        textStyle: {
          //图例文字的样式
          color: "rgba(140, 175, 191, 1)",
          fontSize: nowSize(14),
          rich: {
            a: {
              verticalAlign: "middle",
            },
          },
          padding: [0, 0, -2, 0], //[上、右、下、左]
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
          formatter: function (val) {
            console.log(val);
            var strs = val.split(""); //字符串数组
            var str = "";
            for (var i = 0, s; (s = strs[i++]); ) {
              //遍历字符串数组
              str += s;
              if (!(i % 4)) str += "\n"; //按需要求余
            }
            return str;
          },
        },
        data: [
          "诈骗案",
          "盗窃案",
          "贩卖毒品案",
          "帮信罪",
          "掩饰隐瞒犯罪所得罪",
        ],
      },
      yAxis: {
        show: true,
        // type:'category',
        // 设置刻度间隔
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
      series: [
        //蓝色柱子
        {
          z: 0,
          name: "案件数量",
          type: "bar",
          // barGap: "00%",
          // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
          tooltip: {
            show: true,
          },
          data: [300, 200, 170, 250, 220],
          barWidth: nowSize(20), //重点，控制柱子的粗细
          itemStyle: {
            barBorderRadius: 3,
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(255, 255, 255, 1)", // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "rgba(73, 187, 199, 1)", // 100% 处的颜色
                },
              ],
              global: false, // 缺省为 false
            },
          },
          //柱子上面的字
          label: {
            show: false,
            position: "top",
            // formatter: function (data) {
            //   return data.value + "件";
            // },
            textStyle: {
              //数值样式
              color: "#E8EEF1",
              fontSize: nowSize(12),
            },
          },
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
    let options7 = {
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
              str +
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
      grid: {
        width: "105%",
        height: "60%",
        top: "20%",
        left: "8%",
      },
      legend: {
        top: `${nowSize(12)}%`,
        right: 0,
        itemWidth: 20,
        itemHeight: 7,
        icon: "rect",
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
            fontSize: nowSize(12), //字体大小
            padding: [5, 0, 0, 0],
          },
          formatter: function (val) {
            console.log(val);
            var strs = val.split(""); //字符串数组
            var str = "";
            for (var i = 0, s; (s = strs[i++]); ) {
              //遍历字符串数组
              str += s;
              if (!(i % 2)) str += "\n"; //按需要求余
            }
            return str;
          },
        },
        data: [
          "刑事拘留",
          "逮捕",
          "公安侦查1",
          "审查起诉",
          "检查补充侦查",
          "一审",
          "二审",
          "发回重审",
          "死刑复核",
          "待执行",
          "已决",
          "其他",
        ],
      },
      yAxis: {
        show: true,
        // type:'category',
        // 设置刻度间隔
        interval: 20,
        max: 140,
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
      series: [
        {
          name: "人数",
          type: "line", // 设置为折线图
          // 启用区域填充
          // areaStyle: {
          //   normal: {
          //     // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
          //     // 这里使用渐变色填充，从浅蓝色到深蓝色
          //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          //       {
          //         offset: 0,
          //         color: "rgba(142, 76, 228, 0.5)",
          //       },
          //       {
          //         offset: 1,
          //         color: "rgba(26,164,253, 0)",
          //       },
          //     ]),
          //   },
          // },
          data: [64, 52, 80, 98, 90, 85, 100, 130, 100, 38, 56, 65],
          lineStyle: {
            color: "rgba(142, 76, 228, 1)", // 设置曲线颜色
          },
          // symbol: `image://${url}`,//曲线图的转折处的圆点图片
          symbol: "none", //曲线图的转折处的圆点图片
          symbolOffset: ["0", "0"],
          symbolSize: [nowSize(10), nowSize(10)],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color: "rgba(142, 76, 228, 1)",
            },
          },
          smooth: true,
        },
      ],
    };
    // myChart1.setOption(options1);
    myChart2.setOption(options2);
    myChart3.setOption(options3);
    myChart4.setOption(options4);
    myChart5.setOption(options5);
    myChart6.setOption(options6);
    myChart7.setOption(options7);
    // myChart1.resize();
    myChart2.resize();
    myChart3.resize();
    myChart4.resize();
    myChart5.resize();
    myChart6.resize();
    myChart7.resize();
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
    height: 276px;
    background: linear-gradient(
      270deg,
      rgba(12, 54, 91, 0.8) 0%,
      rgba(2, 26, 48, 0.3) 100%
    );
    position: relative;
    display: flex;
    align-items: center;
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
    #my-echarts1 {
      width: 395px;
      height: 178px;
      //   border: 1px solid red;
      margin: auto;
    }
    #my-echarts7 {
      width: 329px;
      height: 238px;
      // border: 1px solid red;
      // margin: auto;
    }
    .card-list {
      width: 100px;
      height: 130px;
      // border: 1px solid red;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      justify-content: center;
      .card-list-1 {
        width: 95px;
        height: 20px;
        background-image: linear-gradient(rgba(169, 211, 254), #ffffff);
        border-radius: 3px;
        line-height: 20px;
        text-align: center;
        font-size: 10px;
      }
      .card-list-2 {
        width: 95px;
        height: 20px;
        background-image: linear-gradient(rgba(255, 214, 112), #ffffff);
        border-radius: 3px;
        line-height: 20px;
        text-align: center;
        font-size: 10px;
      }
      .card-list-3 {
        width: 95px;
        height: 20px;
        background-image: linear-gradient(rgba(144, 144, 24), #ffffff);
        border-radius: 3px;
        line-height: 20px;
        text-align: center;
        font-size: 10px;
      }
      .card-list-4 {
        width: 95px;
        height: 20px;
        background-image: linear-gradient(rgba(212, 255, 255), #ffffff);
        border-radius: 3px;
        line-height: 20px;
        text-align: center;
        font-size: 10px;
      }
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
    height: 252px;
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
      // border: 1px solid red;
      margin: auto;
      margin-top: 20px;
    }
  }
  .solide3 {
    width: 435px;
    height: 381px;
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
      // .title-tab {
      //   width: 180px;
      //   height: 28px;
      //   display: flex;
      //   position: absolute;
      //   left: 9px;
      //   top: 3px;
      //   .title-item {
      //     width: 60px;
      //     height: 28px;
      //     border: 1px solid rgba(26, 192, 235, 0.3);
      //     font-size: 14px;
      //     color: #cdebfe;
      //     text-align: center;
      //     line-height: 28px;
      //     cursor: pointer;
      //   }
      //   :nth-child(1) {
      //     border-right: 0px;
      //     border-top-left-radius: 5px;
      //     border-bottom-left-radius: 5px;
      //   }
      //   :nth-child(2) {
      //     border-left: 0px;
      //     border-top-right-radius: 5px;
      //     border-bottom-right-radius: 5px;
      //   }
      //   .title-item-active {
      //     width: 60px;
      //     height: 28px;
      //     border: 2px solid #0abbdd;
      //     font-size: 16px;
      //     color: #cdfbfe;
      //     text-align: center;
      //     line-height: 28px;
      //     cursor: pointer;
      //   }
      //   .title-item-active::after {
      //     content: ""; /* 必须添加content属性*/
      //     width: 5px;
      //     height: 5px;
      //     border-radius: 50%;
      //     background-color: rgba(0, 234, 255, 1);
      //     display: block; /* 伪元素默认是行内元素*/
      //     margin-top: -26px;
      //     margin-left: 50px;
      //   }
      // }
    }
    .charts-title {
      width: 400px;
      height: 21px;
      // background-image: url("../assets/img/");
      display: flex;
      align-items: center;
      margin: auto;
      margin-top: 20px;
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
    .slide3-charts-bigbox {
      width: 90%;
      height: 80px;
      display: flex;
      justify-content: space-around;
      margin: auto;
      margin-top: 25px;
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
      margin-top: 20px;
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
      width: 90%;
      margin: auto;
      display: flex;
      justify-content: space-between;
      margin-top: 15px;
      .chusuorenshu-item {
        width: 120px;
        height: 80px;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        .chusuorenshu-img {
          width: 45px;
          height: 45px;
          img {
            width: 100%;
            height: 100%;
          }
        }
        .chusuorenshu-text-box {
          margin-left: 5px;
          .chusuorenshu-text1 {
            font-weight: 600;
            font-size: 23px;
            color: rgba(245,154,35,1);
          }
          .chusuorenshu-text2 {
            font-weight: normal;
            font-size: 16px;
            color: #ffffff;
          }
        }
      }
    }
  }
}
</style>
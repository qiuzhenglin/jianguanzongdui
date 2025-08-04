<template>
  <div class="left">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">羁押概览</div>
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
      <div class="content-1">
        <div class="content-text">当前羁押总数</div>
        <div class="numzong">
          <div v-for="(item, index) in jyzs" :key="index">{{ item }}</div>
        </div>
        <div class="content-img">
          <div class="content-img-1">
            <div class="content-img-img">
              <img src="../assets/img/男性@2x.webp" alt="" />
            </div>
            <div class="content-img-text1">{{ jyazongshuData?.man_count }}</div>
            <div class="content-img-text2">
              {{ jyazongshuData?.manPercent }}%
            </div>
          </div>
          <div class="content-img-2">
            <div class="content-img-img">
              <img src="../assets/img/女性@2x.webp" alt="" />
            </div>
            <div class="content-img-text1">
              {{ jyazongshuData?.woman_count }}
            </div>
            <div class="content-img-text2">
              {{ jyazongshuData?.womanPercent }}%
            </div>
          </div>
        </div>
      </div>
      <div class="content-2">
        <div class="content-2-text-box">
          <div class="content-2-text-box-1">收押</div>
          <div class="content-2-text-box-2">{{ dayData?.sy }}</div>
          <div class="content-2-text-box-3">
            较昨日<span>+{{ dayData?.compareSy }}</span>
          </div>
        </div>
        <div class="content-2-text-box">
          <div class="content-2-text-box-1">出所</div>
          <div class="content-2-text-box-2">{{ dayData?.cs }}</div>
          <div class="content-2-text-box-3">
            较昨日<span>+{{ dayData?.compareCs }}</span>
          </div>
        </div>
        <div id="echarts1"></div>
      </div>
      <div class="charts-title">
        <div class="charts-title-img">
          <img src="../assets/img/小标题@2x.webp" alt="" />
        </div>
        <div class="charts-title-text">羁押人数变化趋势</div>
      </div>
      <div class="charts-box" id="echarts2"></div>
    </div>
    <div class="solide2">
      <div class="title-box">
        <div class="title-img">各监区人员分布</div>
      </div>
      <div id="echarts3"></div>
    </div>
    <div class="solide3">
      <div class="title-box">
        <div class="title-img">年龄段分布</div>
      </div>
      <div id="echarts4"></div>
    </div>
    <Input class="inuput-box"></Input>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import * as echarts from "echarts";
import useUserInfoStore from "@/store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
const userInfoStore = useUserInfoStore();
const { coding } = storeToRefs(userInfoStore); // 响应式数据
import { getjyglList } from "../utils/api";
import Input from "../components/input.vue";
const nowClientWidth = ref(document.documentElement.clientWidth);
const activevalue = ref("1");
const option1 = ref({});
const option2 = ref({});
const option3 = ref({});
const option4 = ref({});
const jyazongshuData = ref();
const jyzs = ref([]);
const dayData = ref();
const weekData = ref();
const monthData = ref();
const yrb = ref('')
onMounted(() => {
  getList();
  document.getElementById("echarts1").removeAttribute("_echarts_instance_");
  document.getElementById("echarts2").removeAttribute("_echarts_instance_");
  document.getElementById("echarts3").removeAttribute("_echarts_instance_");
  document.getElementById("echarts4").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("echarts1"));
  const myChart2 = echarts.init(document.getElementById("echarts2"));
  const myChart3 = echarts.init(document.getElementById("echarts3"));
  const myChart4 = echarts.init(document.getElementById("echarts4"));
  console.log(yrb.value)
  option1.value = {
    title: {
      text: `${yrb.value}%`,
      subtext: "押容比",
      left: "46%",
      top: "30%",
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
    color: ["rgba(78,247,181,1)", "rgba(60,97,129,1)"],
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
        name: "押容比",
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
            value: 15,
            name: "男",
            label: {
              color: "rgba(2, 169, 188, 1)",
            },
          },
          {
            value: 10,
            name: "女",
            label: {
              color: "rgba(85, 254, 180, 1)",
            },
          },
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
      width: "110%",
      height: "65%",
      top: "22%",
      left: "9%",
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
          fontSize: nowSize(14), //字体大小
          padding: [5, 0, 0, 0],
        },
      },
      data: ["2024/9", "2024/10", "2024/11", "2024/12", "2025/1"],
    },
    yAxis: {
      show: true,
      // type:'category',
      // 设置刻度间隔
      interval: 200,
      max: 1000,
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
        name: "当月新收押",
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
        data: [200, 400, 100, 430, 180],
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
      {
        name: "月末在押总数",
        type: "line", // 设置为折线图
        // 启用区域填充
        // areaStyle: {
        //   normal: {
        //     // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
        //     // 这里使用渐变色填充，从浅蓝色到深蓝色
        //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        //       {
        //         offset: 0,
        //         color: "rgba(0, 178, 255, 0.5)",
        //       },
        //       {
        //         offset: 1,
        //         color: "rgba(26,164,253, 0)",
        //       },
        //     ]),
        //   },
        // },
        data: [300, 600, 900, 390, 650],
        lineStyle: {
          color: "rgba(0, 178, 255, 1)", // 设置曲线颜色
        },
        // symbol: `image://${url}`,//曲线图的转折处的圆点图片
        symbol: "none", //曲线图的转折处的圆点图片
        symbolOffset: ["0", "0"],
        symbolSize: [nowSize(10), nowSize(10)],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: "rgba(0, 178, 255, 1)",
          },
        },
        smooth: true,
      },
    ],
  };
  option3.value = {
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
      // 自定义提示框内容
      // formatter: (data) => {
      //   console.log("parma", data);
      //   let str = "";
      //   data.reverse().forEach((item) => {
      //     str =
      //       str +
      //       '<div style="font-size: 12px;padding: 4px 0">' +
      //       '<div style="display:inline-block;margin-right:4px;width:10px;height:10px;background-color:' +
      //       item.color +
      //       ';"></div>' +
      //       item.seriesName +
      //       " : " +
      //       item.data +
      //       "</br></div>";
      //   });
      //   return str;
      // },
    },
    grid: {
      left: "10%",
      top: "20%",
      height: "65%",
    },
    legend: {
      show: true,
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
          name: "在押人数",
          itemStyle: {
            color: "rgba(2, 183, 214, 1)",
          },
        },
        {
          value: 8,
          name: "监室数",
          itemStyle: {
            color: "rgba(242, 214, 144, 1)",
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
      },
      data: ["A监区", "B监区", "C监区", "D监区", "E监区"],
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
        name: "在押人数",
        type: "bar",
        // barGap: "00%",
        // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
        tooltip: {
          show: true,
        },
        data: [300, 200, 170, 250, 220],
        barWidth: nowSize(10), //重点，控制柱子的粗细
        itemStyle: {
          barBorderRadius: 10,
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(0, 186, 255, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(0, 186, 255, 1)", // 100% 处的颜色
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
      // //白色柱子
      {
        // z: 3,
        name: "监室数",
        type: "bar",
        // barGap: "-220%",
        // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
        tooltip: {
          show: true,
        },
        data: [250, 280, 120, 150, 180],
        barWidth: nowSize(10), //重点，控制柱子的粗细
        itemStyle: {
          barBorderRadius: 10,
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: "rgba(142, 76, 228, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(142, 76, 228, 1)", // 100% 处的颜色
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
  option4.value = {
    tooltip: {
      //十字准星指示器
      // axisPointer:{
      //   type: "cross",
      //   crossStyle:{
      //     color:'#999'
      //   }
      // }
    },
    grid: {
      left: "12%",
      top: "10%",
      height: "76%",
      width: "75%",
    },
    legend: {
      show: true,
      // z: 10,
      top: `${nowSize(3.5)}%`,
      // left: "10%",
      right: "10%",
      height: "25%",
      orient: "vertical", // 垂直排列
      // icon: "circle",
      // itemGap: 31,
      itemHeight: 10,
      itemWidth: 10,
      data: [
        {
          value: 25,
          name: "",
          itemStyle: {
            color: "#0ba5ff",
            borderColor: "#0ba5ff",
            shadowColor: "#0ba5ff", //阴影颜色
            shadowBlur: 10, // 阴影模糊度
            shadowOffsetX: 0, // 阴影水平偏移
            shadowOffsetY: 0, // 阴影垂直偏移
          },
        },
        {
          value: 8,
          name: "",
          itemStyle: {
            color: "#C0E6FF",
            borderColor: "#C0E6FF",
            shadowColor: "#C0E6FF",
            shadowBlur: 10, // 阴影模糊度
            shadowOffsetX: 0, // 阴影水平偏移
            shadowOffsetY: 0, // 阴影垂直偏移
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
        color: "#F5FBFF",
        fontSize: nowSize(12),
        rich: {
          a: {
            verticalAlign: "middle",
          },
        },
        padding: [0, 0, -2, 0], //[上、右、下、左]
      },
    },
    yAxis: {
      show: true,
      type: "category",
      axisTick: {
        show: false, // 这里设置x轴类目分割线不显示
      },
      axisPointer: {
        type: "shadow",
        show: true,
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
      axisLabel: {
        interval: 0,
        textStyle: {
          color: "#D6F6FF", //字体颜色
          fontSize: nowSize(14), //字体大小
        },
      },
      data: ["18-40岁", "41-65岁", "18-40岁", "0-17岁"],
    },
    xAxis: {
      show: true,
      // type:'category',
      // 设置刻度间隔
      interval: 20,
      max: 120,
      name: "",
      nameTextStyle: {
        color: "#E8EEF1",
        fontSize: nowSize(12),
        padding: [0, 0, 0, 10],
      },
      axisLabel: {
        color: "#8CAFBF", // 设置 y 轴刻度值颜色
        fontSize: nowSize(14),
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
          color: "#404343",
          width: 1,
          type: "dashed", //---类型
        },
      },
    },
    series: [
      //蓝色柱子
      {
        // z: 3,
        name: "年龄段分布",
        type: "bar",
        // barGap: "100%",
        // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
        tooltip: {
          show: true,
        },
        data: [80, 95, 115, 120],
        barWidth: nowSize(20), //重点，控制柱子的粗细
        itemStyle: {
          barBorderRadius: 10,
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              {
                offset: 0,
                color: "rgba(10, 53, 67, 1)", // 0% 处的颜色
              },
              {
                offset: 1,
                color: "rgba(89, 210, 255, 1)", // 100% 处的颜色
              },
            ],
            global: false, // 缺省为 false
          },
        },
        //柱子上面的字
        label: {
          show: true,
          position: "right",
          formatter: function (data) {
            return data.value;
          },
          textStyle: {
            //数值样式
            color: "#E8EEF1",
            fontSize: nowSize(12),
            fontFamily: "PangMenZhengDao3",
            textShadowColor: "#1AA4FD", // 阴影颜色
            textShadowBlur: 10, // 阴影模糊度
          },
        },
      },
      // //白色柱子
      // {
      //   // z: 3,
      //   name: "",
      //   type: "bar",
      //   barGap: "10%",
      //   tooltip: {
      //     show: false,
      //   },
      //   data: [120,120,120,120],
      //   barWidth: nowSize(25), //重点，控制柱子的粗细
      //   itemStyle: {
      //     color: {
      //       type: "linear",
      //       x: 0,
      //       y: 0,
      //       x2: 0,
      //       y2: 1,
      //       colorStops: [
      //         {
      //           offset: 0,
      //           color: "rgba(10, 52, 67, 1)", // 0% 处的颜色
      //         },
      //         {
      //           offset: 1,
      //           color: "rgba(10, 52, 67, 1)", // 100% 处的颜色
      //         },
      //       ],
      //       global: false, // 缺省为 false
      //     },
      //   },
      //   //柱子上面的字
      //   label: {
      //     show: false,
      //     position: "top",
      //     // formatter: function (data) {
      //     //   return data.value + "件";
      //     // },
      //     textStyle: {
      //       //数值样式
      //       color: "#E8EEF1",
      //       fontSize: nowSize(12),
      //     },
      //   },
      // },
    ],
  };
  myChart1.setOption(option1.value);
  myChart2.setOption(option2.value);
  myChart3.setOption(option3.value);
  myChart4.setOption(option4.value);
  //不需要刷新，动态适配宽度
  window.addEventListener("resize", () => {
    // 当前视口宽度
    nowClientWidth.value = document.documentElement.clientWidth;
    //保持最新的option，否则只能刷新浏览器才能自适应
    let options1 = {
      title: {
      text: `${yrb.value}%`,
        subtext: "押容比",
        left: "46%",
        top: "30%",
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
      color: ["rgba(78,247,181,1)", "rgba(60,97,129,1)"],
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
          name: "押容比",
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
              value: 15,
              name: "男",
              label: {
                color: "rgba(2, 169, 188, 1)",
              },
            },
            {
              value: 10,
              name: "女",
              label: {
                color: "rgba(85, 254, 180, 1)",
              },
            },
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
          console.log("parma", data);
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
        width: "110%",
        height: "65%",
        top: "22%",
        left: "9%",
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
            fontSize: nowSize(14), //字体大小
            padding: [5, 0, 0, 0],
          },
        },
        data: ["2024/9", "2024/10", "2024/11", "2024/12", "2025/1"],
      },
      yAxis: {
        show: true,
        // type:'category',
        // 设置刻度间隔
        interval: 200,
        max: 1000,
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
          name: "当月新收押",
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
          data: [200, 400, 100, 430, 180],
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
        {
          name: "月末在押总数",
          type: "line", // 设置为折线图
          // 启用区域填充
          // areaStyle: {
          //   normal: {
          //     // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
          //     // 这里使用渐变色填充，从浅蓝色到深蓝色
          //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          //       {
          //         offset: 0,
          //         color: "rgba(0, 178, 255, 0.5)",
          //       },
          //       {
          //         offset: 1,
          //         color: "rgba(26,164,253, 0)",
          //       },
          //     ]),
          //   },
          // },
          data: [300, 600, 900, 390, 650],
          lineStyle: {
            color: "rgba(0, 178, 255, 1)", // 设置曲线颜色
          },
          // symbol: `image://${url}`,//曲线图的转折处的圆点图片
          symbol: "none", //曲线图的转折处的圆点图片
          symbolOffset: ["0", "0"],
          symbolSize: [nowSize(10), nowSize(10)],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color: "rgba(0, 178, 255, 1)",
            },
          },
          smooth: true,
        },
      ],
    };
    let options3 = {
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
        // 自定义提示框内容
        // formatter: (data) => {
        //   console.log("parma", data);
        //   let str = "";
        //   data.reverse().forEach((item) => {
        //     str =
        //       str +
        //       '<div style="font-size: 12px;padding: 4px 0">' +
        //       '<div style="display:inline-block;margin-right:4px;width:10px;height:10px;background-color:' +
        //       item.color +
        //       ';"></div>' +
        //       item.seriesName +
        //       " : " +
        //       item.data +
        //       "</br></div>";
        //   });
        //   return str;
        // },
      },
      grid: {
        left: "10%",
        top: "20%",
        height: "65%",
      },
      legend: {
        show: true,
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
            name: "在押人数",
            itemStyle: {
              color: "rgba(2, 183, 214, 1)",
            },
          },
          {
            value: 8,
            name: "监室数",
            itemStyle: {
              color: "rgba(242, 214, 144, 1)",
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
        },
        data: ["A监区", "B监区", "C监区", "D监区", "E监区"],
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
          name: "在押人数",
          type: "bar",
          // barGap: "00%",
          // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
          tooltip: {
            show: true,
          },
          data: [300, 200, 170, 250, 220],
          barWidth: nowSize(10), //重点，控制柱子的粗细
          itemStyle: {
            barBorderRadius: 10,
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(0, 186, 255, 1)", // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "rgba(0, 186, 255, 1)", // 100% 处的颜色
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
        // //白色柱子
        {
          // z: 3,
          name: "监室数",
          type: "bar",
          // barGap: "-220%",
          // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
          tooltip: {
            show: true,
          },
          data: [250, 280, 120, 150, 180],
          barWidth: nowSize(10), //重点，控制柱子的粗细
          itemStyle: {
            barBorderRadius: 10,
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(142, 76, 228, 1)", // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "rgba(142, 76, 228, 1)", // 100% 处的颜色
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
    let option4 = {
      tooltip: {
        //十字准星指示器
        // axisPointer:{
        //   type: "cross",
        //   crossStyle:{
        //     color:'#999'
        //   }
        // }
      },
      grid: {
        left: "12%",
        top: "10%",
        height: "76%",
        width: "75%",
      },
      legend: {
        show: true,
        // z: 10,
        top: `${nowSize(3.5)}%`,
        // left: "10%",
        right: "10%",
        height: "25%",
        orient: "vertical", // 垂直排列
        // icon: "circle",
        // itemGap: 31,
        itemHeight: 10,
        itemWidth: 10,
        data: [
          {
            value: 25,
            name: "",
            itemStyle: {
              color: "#0ba5ff",
              borderColor: "#0ba5ff",
              shadowColor: "#0ba5ff", //阴影颜色
              shadowBlur: 10, // 阴影模糊度
              shadowOffsetX: 0, // 阴影水平偏移
              shadowOffsetY: 0, // 阴影垂直偏移
            },
          },
          {
            value: 8,
            name: "",
            itemStyle: {
              color: "#C0E6FF",
              borderColor: "#C0E6FF",
              shadowColor: "#C0E6FF",
              shadowBlur: 10, // 阴影模糊度
              shadowOffsetX: 0, // 阴影水平偏移
              shadowOffsetY: 0, // 阴影垂直偏移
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
          color: "#F5FBFF",
          fontSize: nowSize(12),
          rich: {
            a: {
              verticalAlign: "middle",
            },
          },
          padding: [0, 0, -2, 0], //[上、右、下、左]
        },
      },
      yAxis: {
        show: true,
        type: "category",
        axisTick: {
          show: false, // 这里设置x轴类目分割线不显示
        },
        axisPointer: {
          type: "shadow",
          show: true,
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
        axisLabel: {
          interval: 0,
          textStyle: {
            color: "#D6F6FF", //字体颜色
            fontSize: nowSize(14), //字体大小
          },
        },
        data: ["18-40岁", "41-65岁", "18-40岁", "0-17岁"],
      },
      xAxis: {
        show: true,
        // type:'category',
        // 设置刻度间隔
        interval: 20,
        max: 120,
        name: "",
        nameTextStyle: {
          color: "#E8EEF1",
          fontSize: nowSize(12),
          padding: [0, 0, 0, 10],
        },
        axisLabel: {
          color: "#8CAFBF", // 设置 y 轴刻度值颜色
          fontSize: nowSize(14),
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
            color: "#404343",
            width: 1,
            type: "dashed", //---类型
          },
        },
      },
      series: [
        //蓝色柱子
        {
          // z: 3,
          name: "年龄段分布",
          type: "bar",
          // barGap: "100%",
          // barCategoryGap: '20%', // 设置不同分类之间的间隔为20%
          tooltip: {
            show: true,
          },
          data: [80, 95, 115, 120],
          barWidth: nowSize(20), //重点，控制柱子的粗细
          itemStyle: {
            barBorderRadius: 10,
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(10, 53, 67, 1)", // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: "rgba(89, 210, 255, 1)", // 100% 处的颜色
                },
              ],
              global: false, // 缺省为 false
            },
          },
          //柱子上面的字
          label: {
            show: true,
            position: "right",
            formatter: function (data) {
              return data.value;
            },
            textStyle: {
              //数值样式
              color: "#E8EEF1",
              fontSize: nowSize(12),
              fontFamily: "PangMenZhengDao3",
              textShadowColor: "#1AA4FD", // 阴影颜色
              textShadowBlur: 10, // 阴影模糊度
            },
          },
        },
        // //白色柱子
        // {
        //   // z: 3,
        //   name: "",
        //   type: "bar",
        //   barGap: "10%",
        //   tooltip: {
        //     show: false,
        //   },
        //   data: [120,120,120,120],
        //   barWidth: nowSize(25), //重点，控制柱子的粗细
        //   itemStyle: {
        //     color: {
        //       type: "linear",
        //       x: 0,
        //       y: 0,
        //       x2: 0,
        //       y2: 1,
        //       colorStops: [
        //         {
        //           offset: 0,
        //           color: "rgba(10, 52, 67, 1)", // 0% 处的颜色
        //         },
        //         {
        //           offset: 1,
        //           color: "rgba(10, 52, 67, 1)", // 100% 处的颜色
        //         },
        //       ],
        //       global: false, // 缺省为 false
        //     },
        //   },
        //   //柱子上面的字
        //   label: {
        //     show: false,
        //     position: "top",
        //     // formatter: function (data) {
        //     //   return data.value + "件";
        //     // },
        //     textStyle: {
        //       //数值样式
        //       color: "#E8EEF1",
        //       fontSize: nowSize(12),
        //     },
        //   },
        // },
      ],
    };
    myChart1.setOption(options1);
    myChart2.setOption(options2);
    myChart3.setOption(options3);
    myChart4.setOption(option4);
    myChart1.resize();
    myChart2.resize();
    myChart3.resize();
    myChart4.resize();
  });
});
const nowSize = (val, initWidth = 2560) => {
  return val * (nowClientWidth.value / initWidth);
};
const activeFn = (val) => {
  activevalue.value = val;
};
const getList = () => {
  getjyglList({ code: coding.value }).then((res) => {
    if (res.status == 200) {
      jyazongshuData.value = res.data;
      dayData.value = res.data.day;
      weekData.value = res.data.week;
      monthData.value = res.data.month;
      jyzs.value = jyazongshuData.value.jyzs.toString().split("");
      yrb.value = res.data.yrbPercent
    }
  });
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
    height: 486px;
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
      .title-tab {
        width: 180px;
        height: 18px;
        display: flex;
        position: absolute;
        right: 0;
        top: 5px;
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
    .content-1 {
      width: 380px;
      height: 82px;
      margin: auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      // border: 1px solid red;
      .content-text {
        font-size: 14px;
        color: rgba(0, 234, 255, 1);
      }
      .numzong {
        width: 200px;
        height: 40px;
        display: flex;
        justify-content: center;
        div {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(43, 95, 218, 1);
          color: rgba(129, 211, 248, 1);
          font-weight: 550;
          font-size: 35px;
          line-height: 40px;
          text-align: center;
          margin: 0 5px 0 5px;
        }
      }
      .content-img {
        width: 80px;
        .content-img-1 {
          width: 100%;
          // border: 1px solid red;
          display: flex;
          justify-content: space-between;
          align-content: center;
          .content-img-img {
            width: 7px;
            height: 14px;
            img {
              width: 100%;
              height: 100%;
            }
          }
          .content-img-text1 {
            // width: 10px;
            color: rgba(43, 95, 218, 1);
            font-size: 14px;
          }
          .content-img-text2 {
            color: rgba(43, 95, 218, 1);
            font-size: 14px;
          }
        }
        .content-img-2 {
          width: 100%;
          // border: 1px solid red;
          display: flex;
          justify-content: space-between;
          .content-img-img {
            width: 7px;
            height: 14px;
            img {
              width: 100%;
              height: 100%;
            }
          }
          .content-img-text1 {
            color: rgba(191, 75, 224, 1);
            font-size: 14px;
          }
          .content-img-text2 {
            color: rgba(191, 75, 224, 1);
            font-size: 14px;
          }
        }
      }
    }
    .content-2 {
      width: 300px;
      height: 100px;
      // border: 1px solid red;
      margin: auto;
      display: flex;
      justify-content: space-between;
      .content-2-text-box {
        .content-2-text-box-1 {
          font-size: 15px;
          color: #ffffff;
        }
        .content-2-text-box-2 {
          font-size: 21px;
          color: rgba(245, 117, 80, 1);
          line-height: 53px;
        }
        .content-2-text-box-3 {
          font-size: 15px;
          color: #ffffff;
          span {
            font-size: 12px;
            color: rgba(234, 84, 95, 1);
          }
        }
      }
      #echarts1 {
        width: 100px;
        height: 100px;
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
    .charts-box {
      width: 400px;
      height: 230px;
      margin: auto;
    }
  }
  .solide2 {
    width: 435px;
    height: 230px;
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
    }
    #echarts3 {
      width: 400px;
      height: 190px;
      // border: 1px solid red;
      margin: auto;
    }
  }
  .solide3 {
    width: 435px;
    height: 206px;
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
    }
    #echarts4 {
      width: 400px;
      height: 170px;
      // border: 1px solid red;
      margin: auto;
    }
  }
  .inuput-box {
    position: absolute;
    top: -44px;
  }
}
</style>
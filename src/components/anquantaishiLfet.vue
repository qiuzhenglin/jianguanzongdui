<template>
  <div class="left">
    <div class="solide1">
      <div class="title-box">
        <div class="title-img">风险人员分布</div>
      </div>
      <div id="echarts1"></div>
      <div class="neihuan">
        <div class="neihuan-img">
          <img src="../assets/img/中圈.webp" alt="" />
        </div>
        <div class="img2">
          <img src="../assets/img/办案中心总数@2x.webp" alt="" />
        </div>
      </div>
      <div class="lenged-box">
        <div class="lenged-box-item1">
          <div class="progress-box">
            <div class="progress">
              <div class="progress-img"></div>
            </div>
          </div>
          <div class="txt-box">
            <div class="txt-box-1">600<span>人</span></div>
            <div class="txt-box-1">20<span>%</span></div>
          </div>
        </div>
        <div class="lenged-box-item2">
          <div class="progress-box">
            <div class="progress">
              <div class="progress-img"></div>
            </div>
          </div>
          <div class="txt-box">
            <div class="txt-box-1">600<span>人</span></div>
            <div class="txt-box-1">20<span>%</span></div>
          </div>
        </div>
        <div class="lenged-box-item3">
          <div class="progress-box">
            <div class="progress">
              <div class="progress-img"></div>
            </div>
          </div>
          <div class="txt-box">
            <div class="txt-box-1">600<span>人</span></div>
            <div class="txt-box-1">20<span>%</span></div>
          </div>
        </div>
        <div class="lenged-box-item4">
          <div class="progress-box">
            <div class="progress">
              <div class="progress-img"></div>
            </div>
          </div>
          <div class="txt-box">
            <div class="txt-box-1">600<span>人</span></div>
            <div class="txt-box-1">20<span>%</span></div>
          </div>
        </div>
      </div>
    </div>
    <div class="solide2">
      <div class="title-box">
        <div class="title-img">风险人员趋势</div>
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
      <div id="echarts2"></div>
    </div>
    <div class="solide3">
      <div class="title-box">
        <div class="title-img">关注人员</div>
      </div>
      <div class="content-3">
        <div class="content-3-imgbox">
          <div class="content-3-imgbox-1">72</div>
          <div class="content-3-imgbox-2">总数</div>
          <div class="content-3-imgbox-3">
            <img src="../assets/img/功能室总数@2x.webp" alt="" />
          </div>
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
        <div class="content-3-itembox">
          <div class="content-3-item">
            <div class="content-3-item-text-1">风险人员</div>
            <div class="content-3-item-text-2">36</div>
          </div>
          <div class="content-3-item">
            <div class="content-3-item-text-1">重点人员</div>
            <div class="content-3-item-text-2">2</div>
          </div>
          <div class="content-3-item">
            <div class="content-3-item-text-1">戒具使用</div>
            <div class="content-3-item-text-2">4</div>
          </div>
          <div class="content-3-item">
            <div class="content-3-item-text-1">重病号</div>
            <div class="content-3-item-text-2">3</div>
          </div>
          <div class="content-3-item">
            <div class="content-3-item-text-1">单独关押</div>
            <div class="content-3-item-text-2">4</div>
          </div>
          <div class="content-3-item">
            <div class="content-3-item-text-1">临时固定</div>
            <div class="content-3-item-text-2">3</div>
          </div>
        </div>
        <div class="card-box">
          <div class="example-pagination-block">
            <div class="example-demonstration">
              <div class="card-item-box">
                <div class="user-img">
                  <div class="user-img-1">
                    <img
                      src="../assets/img/104f5a2b-2c63-4cf7-abd5-827e0ae32287.png"
                      alt=""
                    />
                  </div>
                  <div class="user-img-2">张洁</div>
                </div>
                <div class="user-text-box">
                  <div class="user-text-box-title">A101监室</div>
                  <div class="user-text-box-2">
                    <div class="user-text-box-2-1">贩卖毒品案</div>
                    <div class="user-text-box-2-2"></div>
                    <div class="user-text-box-2-3">刑事拘留</div>
                  </div>
                  <div class="user-text-box-3">关押期限：2030-08-09</div>
                  <div class="btn-box">
                    <div class="btn-item">一级风险</div>
                    <div class="btn-item">病</div>
                    <div class="btn-item">单押</div>
                  </div>
                </div>
              </div>
              <div class="card-item-box">
                <div class="user-img">
                  <div class="user-img-1">
                    <img
                      src="../assets/img/104f5a2b-2c63-4cf7-abd5-827e0ae32287.png"
                      alt=""
                    />
                  </div>
                  <div class="user-img-2">张洁</div>
                </div>
                <div class="user-text-box">
                  <div class="user-text-box-title">A101监室</div>
                  <div class="user-text-box-2">
                    <div class="user-text-box-2-1">贩卖毒品案</div>
                    <div class="user-text-box-2-2"></div>
                    <div class="user-text-box-2-3">刑事拘留</div>
                  </div>
                  <div class="user-text-box-3">关押期限：2030-08-09</div>
                  <div class="btn-box">
                    <div class="btn-item">一级风险</div>
                    <div class="btn-item">病</div>
                    <div class="btn-item">单押</div>
                  </div>
                </div>
              </div>
            </div>
            <el-pagination layout="prev, pager, next" :total="1000" />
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
  //   document.getElementById("echarts3").removeAttribute("_echarts_instance_");
  //   document.getElementById("echarts4").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("echarts1"));
  const myChart2 = echarts.init(document.getElementById("echarts2"));
  //   const myChart3 = echarts.init(document.getElementById("echarts3"));
  //   const myChart4 = echarts.init(document.getElementById("echarts4"));
  option1.value = {
    title: {
      text: "",
      subtext: "",
      left: "28%",
      top: "0%",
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
      "rgba(244, 93, 93, 1)",
      "rgba(236, 153, 72, 1)",
      "rgba(246, 211, 36, 1)",
      "rgba(41, 208, 243, 1)",
    ],
    tooltip: {
      trigger: "item",
    },
    legend: {
      z: 10,
      top: "8%",
      left: "36%",
      orient: "vertical", // 垂直排列
      icon: "circle",
      itemGap: nowSize(30),
      itemHeight: nowSize(15),
      itemWidth: nowSize(15),
      data: [
        {
          value: 25,
          name: "一级风险等级",
          itemStyle: {
            borderColor: "rgba(244, 93, 93, 1)",
          },
        },
        {
          value: 8,
          name: "二级风险等级",
          itemStyle: {
            borderColor: "rgba(236, 153, 72, 1)",
          },
        },
        {
          value: 4,
          name: "三级风险等级",
          itemStyle: {
            borderColor: "rgba(246, 211, 36, 1)",
          },
        },
        {
          value: 4,
          name: "一般风险等级",
          itemStyle: {
            borderColor: "rgba(41, 208, 243, 1)",
          },
        },
      ],
      itemStyle: {
        color: "transparent",
        // 间隔
        borderWidth: 2,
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
        padding: [0, 0, -3, 0], //[上、右、下、左]
      },
    },
    series: [
      {
        name: "风险人员分布",
        type: "pie",
        radius: ["90%", "60%"],
        // radius: ['38%', '70%'],
        center: ["20.2%", "50%"],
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
          { value: 8, name: "一级风险等级" },
          { value: 8, name: "二级风险等级" },
          { value: 8, name: "三级风险等级" },
          { value: 8, name: "一般风险等级" },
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
      width: "82%",
      height: "65%",
      top: "22%",
      left: "12%",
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
        name: "一级风险",
        type: "line", // 设置为折线图
        // 启用区域填充
        areaStyle: {
          normal: {
            // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
            // 这里使用渐变色填充，从浅蓝色到深蓝色
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgba(244, 93, 93, 0.5)",
              },
              {
                offset: 1,
                color: "rgba(26,164,253, 0)",
              },
            ]),
          },
        },
        data: [200, 400, 100, 430, 180],
        lineStyle: {
          color: "rgba(244, 93, 93, 1)", // 设置曲线颜色
        },
        // symbol: `image://${url}`,//曲线图的转折处的圆点图片
        symbol: "none", //曲线图的转折处的圆点图片
        symbolOffset: ["0", "0"],
        symbolSize: [nowSize(10), nowSize(10)],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: "rgba(244, 93, 93, 1)",
          },
        },
        smooth: false,
      },
      {
        name: "二级风险",
        type: "line", // 设置为折线图
        // 启用区域填充
        areaStyle: {
          normal: {
            // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
            // 这里使用渐变色填充，从浅蓝色到深蓝色
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgba(236, 153, 72, 0.5)",
              },
              {
                offset: 1,
                color: "rgba(26,164,253, 0)",
              },
            ]),
          },
        },
        data: [300, 600, 900, 390, 650],
        lineStyle: {
          color: "rgba(236, 153, 72, 1)", // 设置曲线颜色
        },
        // symbol: `image://${url}`,//曲线图的转折处的圆点图片
        symbol: "none", //曲线图的转折处的圆点图片
        symbolOffset: ["0", "0"],
        symbolSize: [nowSize(10), nowSize(10)],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: "rgba(236, 153, 72, 1)",
          },
        },
        smooth: false,
      },
      {
        name: "三级风险",
        type: "line", // 设置为折线图
        // 启用区域填充
        areaStyle: {
          normal: {
            // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
            // 这里使用渐变色填充，从浅蓝色到深蓝色
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: "rgba(246, 211, 36, 0.5)",
              },
              {
                offset: 1,
                color: "rgba(26,164,253, 0)",
              },
            ]),
          },
        },
        data: [400, 300, 500, 800, 1000],
        lineStyle: {
          color: "rgba(246, 211, 36, 1)", // 设置曲线颜色
        },
        // symbol: `image://${url}`,//曲线图的转折处的圆点图片
        symbol: "none", //曲线图的转折处的圆点图片
        symbolOffset: ["0", "0"],
        symbolSize: [nowSize(10), nowSize(10)],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: "rgba(246, 211, 36, 1)",
          },
        },
        smooth: false,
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
        top: "0%",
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
        "rgba(244, 93, 93, 1)",
        "rgba(236, 153, 72, 1)",
        "rgba(246, 211, 36, 1)",
        "rgba(41, 208, 243, 1)",
      ],
      tooltip: {
        trigger: "item",
      },
      legend: {
        z: 10,
        top: "8%",
        left: "36%",
        orient: "vertical", // 垂直排列
        icon: "circle",
        itemGap: nowSize(30),
        itemHeight: nowSize(15),
        itemWidth: nowSize(15),
        data: [
          {
            value: 25,
            name: "一级风险等级",
            itemStyle: {
              borderColor: "rgba(244, 93, 93, 1)",
            },
          },
          {
            value: 8,
            name: "二级风险等级",
            itemStyle: {
              borderColor: "rgba(236, 153, 72, 1)",
            },
          },
          {
            value: 4,
            name: "三级风险等级",
            itemStyle: {
              borderColor: "rgba(246, 211, 36, 1)",
            },
          },
          {
            value: 4,
            name: "一般风险等级",
            itemStyle: {
              borderColor: "rgba(41, 208, 243, 1)",
            },
          },
        ],
        itemStyle: {
          color: "transparent",
          // 间隔
          borderWidth: 2,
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
          padding: [0, 0, -3, 0], //[上、右、下、左]
        },
      },
      series: [
        {
          name: "风险人员分布",
          type: "pie",
          radius: ["90%", "60%"],
          // radius: ['38%', '70%'],
          center: ["20.2%", "50%"],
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
            { value: 8, name: "一级风险等级" },
            { value: 8, name: "二级风险等级" },
            { value: 8, name: "三级风险等级" },
            { value: 8, name: "一般风险等级" },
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
        width: "82%",
        height: "65%",
        top: "22%",
        left: "12%",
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
          name: "一级风险",
          type: "line", // 设置为折线图
          // 启用区域填充
          areaStyle: {
            normal: {
              // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
              // 这里使用渐变色填充，从浅蓝色到深蓝色
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(244, 93, 93, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(26,164,253, 0)",
                },
              ]),
            },
          },
          data: [200, 400, 100, 430, 180],
          lineStyle: {
            color: "rgba(244, 93, 93, 1)", // 设置曲线颜色
          },
          // symbol: `image://${url}`,//曲线图的转折处的圆点图片
          symbol: "none", //曲线图的转折处的圆点图片
          symbolOffset: ["0", "0"],
          symbolSize: [nowSize(10), nowSize(10)],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color: "rgba(244, 93, 93, 1)",
            },
          },
          smooth: false,
        },
        {
          name: "二级风险",
          type: "line", // 设置为折线图
          // 启用区域填充
          areaStyle: {
            normal: {
              // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
              // 这里使用渐变色填充，从浅蓝色到深蓝色
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(236, 153, 72, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(26,164,253, 0)",
                },
              ]),
            },
          },
          data: [300, 600, 900, 390, 650],
          lineStyle: {
            color: "rgba(236, 153, 72, 1)", // 设置曲线颜色
          },
          // symbol: `image://${url}`,//曲线图的转折处的圆点图片
          symbol: "none", //曲线图的转折处的圆点图片
          symbolOffset: ["0", "0"],
          symbolSize: [nowSize(10), nowSize(10)],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color: "rgba(236, 153, 72, 1)",
            },
          },
          smooth: false,
        },
        {
          name: "三级风险",
          type: "line", // 设置为折线图
          // 启用区域填充
          areaStyle: {
            normal: {
              // 线性渐变，可以是一个颜色对象，如：{type: 'linear', 0: 'rgba(0,0,0,0)', 1: 'rgba(0,0,0,1)'}
              // 这里使用渐变色填充，从浅蓝色到深蓝色
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(246, 211, 36, 0.5)",
                },
                {
                  offset: 1,
                  color: "rgba(26,164,253, 0)",
                },
              ]),
            },
          },
          data: [400, 300, 500, 800, 1000],
          lineStyle: {
            color: "rgba(246, 211, 36, 1)", // 设置曲线颜色
          },
          // symbol: `image://${url}`,//曲线图的转折处的圆点图片
          symbol: "none", //曲线图的转折处的圆点图片
          symbolOffset: ["0", "0"],
          symbolSize: [nowSize(10), nowSize(10)],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color: "rgba(246, 211, 36, 1)",
            },
          },
          smooth: false,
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
  height: 955px;
  display: flex;
  flex-wrap: wrap;
  align-content: space-between;
  position: relative;
  .solide1 {
    width: 435px;
    height: 206px;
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
        height: 28px;
        display: flex;
        position: absolute;
        right: 0;
        top: -5px;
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
        :nth-child(3) {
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
    #echarts1 {
      width: 100%;
      height: 155px;
      // border: 1px solid red;
      margin-top: 15px;
      background: rgba(0, 12, 42, 0.5);
    }
    .neihuan {
      width: 127px;
      height: 127px;
      // border: 1px solid red;
      border-radius: 50%;
      position: absolute;
      left: 25px;
      top: 65px;
      background: rgba(0, 21, 50, 0.4);
      display: flex;
      justify-content: center;
      align-items: center;
      .neihuan-img {
        width: 90px;
        height: 90px;
        animation: rotate5 4s linear infinite;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .img2 {
        width: 70px;
        height: 70px;
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        margin: auto;
        border-radius: 50%;
        box-shadow: 0 0 1.5vw rgba(31, 105, 185, 0.7254901961) inset;
        display: flex;
        align-items: center;
        justify-content: center;
        img {
          width: 60%;
          height: 60%;
        }
      }
    }
    .lenged-box {
      width: 190px;
      height: 114px;
      position: absolute;
      right: 0;
      top: 71px;
      // border: 1px solid red;
      display: flex;
      flex-wrap: wrap;
      align-content: space-between;
      .lenged-box-item1 {
        width: 100%;
        height: 5px;
        display: flex;
        .progress-box {
          width: 60%;
          height: 5px;
          background: rgba(192, 230, 255, 0.2);
          .progress {
            width: 75%;
            height: 5px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(244, 93, 93, 1) 100%
            );
            position: relative;
            animation: loading-bar-animation 1s linear;
            .progress-img {
              width: 10px;
              height: 10px;
              position: absolute;
              right: 0;
              top: -3px;
              background: rgba(244, 93, 93, 1);
              box-shadow: 0px 0px 10px 5px rgba(244, 93, 93, 1);
              border-radius: 50%;
            }
          }
        }
        .txt-box {
          display: flex;
          align-items: center;
          .txt-box-1 {
            font-size: 14px;
            color: rgba(244, 93, 93, 1);
            font-weight: 600;
            line-height: 5px;
            margin-left: 3px;
            margin-left: 8px;
            span {
              line-height: 5px;
              color: #ffffff;
              font-size: 8px;
              font-weight: normal;
            }
          }
        }
      }
      .lenged-box-item2 {
        width: 100%;
        height: 5px;
        display: flex;
        .progress-box {
          width: 60%;
          height: 5px;
          background: rgba(192, 230, 255, 0.2);
          .progress {
            width: 75%;
            height: 5px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(236, 153, 72, 1) 100%
            );
            position: relative;
            animation: loading-bar-animation 1s linear;
            .progress-img {
              width: 10px;
              height: 10px;
              position: absolute;
              right: 0;
              top: -3px;
              background: rgba(236, 153, 72, 1);
              box-shadow: 0px 0px 10px 5px rgba(236, 153, 72, 1);
              border-radius: 50%;
            }
          }
        }
        .txt-box {
          display: flex;
          align-items: center;
          .txt-box-1 {
            font-size: 14px;
            color: rgba(236, 153, 72, 1);
            font-weight: 600;
            line-height: 5px;
            margin-left: 3px;
            margin-left: 8px;
            span {
              line-height: 5px;
              color: #ffffff;
              font-size: 8px;
              font-weight: normal;
            }
          }
        }
      }
      .lenged-box-item3 {
        width: 100%;
        height: 5px;
        display: flex;
        .progress-box {
          width: 60%;
          height: 5px;
          background: rgba(192, 230, 255, 0.2);
          .progress {
            width: 75%;
            height: 5px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(246, 211, 36, 1) 100%
            );
            position: relative;
            animation: loading-bar-animation 1s linear;
            .progress-img {
              width: 10px;
              height: 10px;
              position: absolute;
              right: 0;
              top: -3px;
              background: rgba(246, 211, 36, 1);
              box-shadow: 0px 0px 10px 5px rgba(246, 211, 36, 1);
              border-radius: 50%;
            }
          }
        }
        .txt-box {
          display: flex;
          align-items: center;
          .txt-box-1 {
            font-size: 14px;
            color: rgba(246, 211, 36, 1);
            font-weight: 600;
            line-height: 5px;
            margin-left: 3px;
            margin-left: 8px;
            span {
              line-height: 5px;
              color: #ffffff;
              font-size: 8px;
              font-weight: normal;
            }
          }
        }
      }
      .lenged-box-item4 {
        width: 100%;
        height: 5px;
        display: flex;
        .progress-box {
          width: 60%;
          height: 5px;
          background: rgba(192, 230, 255, 0.2);
          .progress {
            width: 75%;
            height: 5px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(41, 208, 243, 1) 100%
            );
            position: relative;
            animation: loading-bar-animation 1s linear;
            .progress-img {
              width: 10px;
              height: 10px;
              position: absolute;
              right: 0;
              top: -3px;
              background: rgba(41, 208, 243, 1);
              box-shadow: 0px 0px 10px 5px rgba(41, 208, 243, 1);
              border-radius: 50%;
            }
          }
        }
        .txt-box {
          display: flex;
          align-items: center;
          .txt-box-1 {
            font-size: 14px;
            color: rgba(41, 208, 243, 1);
            font-weight: 600;
            line-height: 5px;
            margin-left: 3px;
            margin-left: 8px;
            span {
              line-height: 5px;
              color: #ffffff;
              font-size: 8px;
              font-weight: normal;
            }
          }
        }
      }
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
      .title-tab {
        width: 180px;
        height: 18px;
        display: flex;
        position: absolute;
        right: -38px;
        top: 3px;
        .title-item {
          width: 60px;
          height: 18px;
          border: 1px solid rgba(26, 192, 235, 0.3);
          background: rgba(35,89,137,1);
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
          background: rgba(35,89,137,1);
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
    #echarts2 {
      width: 400px;
      height: 190px;
      // border: 1px solid red;
      background: rgba(0, 12, 42, 0.5);
      margin: auto;
    }
  }
  .solide3 {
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
    }
    .content-3 {
      width: 100%;
      height: 450px;
      display: flex;
      flex-wrap: wrap;
      box-sizing: border-box;
      .content-3-imgbox {
        width: 120px;
        height: 200px;
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        position: relative;
        margin-top: 20px;
        .content-3-imgbox-1 {
          width: 100%;
          font-weight: 600;
          font-size: 25px;
          color: rgba(0, 234, 255, 1);
          font-style: italic;
          text-align: center;
        }
        .content-3-imgbox-2 {
          width: 100%;
          color: #ffffff;
          font-size: 12px;
          text-align: center;
        }
        .content-3-imgbox-3 {
          width: 100%;
          height: 125px;
          img {
            width: 100%;
            height: 100%;
          }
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
      .content-3-itembox {
        width: 72%;
        height: 200px;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        align-content: space-between;
        margin-top: 20px;
        .content-3-item {
          width: 140px;
          height: 40px;
          display: flex;
          background: linear-gradient(
            180deg,
            rgba(44, 82, 149, 0.05) 0%,
            #2c5295 100%
          );
        }
        .content-3-item-text-1 {
          width: 50%;
          text-align: left;
          box-sizing: border-box;
          padding-left: 10px;
          line-height: 40px;
          font-size: 15px;
          color: #ffffff;
        }
        .content-3-item-text-2 {
          width: 50%;
          text-align: right;
          box-sizing: border-box;
          padding-right: 10px;
          font-size: 25px;
          font-weight: 600;
          color: rgba(245, 154, 35, 1);
          line-height: 40px;
        }
      }
      .card-box {
        width: 100%;
        height: 190px;
        position: relative;
        margin-top: 20px;
        .example-pagination-block {
          .example-demonstration {
            width: 100%;
            display: flex;
            justify-content: space-around;
            .card-item-box {
              width: 47%;
              height: 138px;
              display: flex;
              border: 1px solid rgba(3, 180, 216, 1);
              .user-img {
                width: 50%;
                height: 100%;
                border: 1px solid rgba(3, 180, 216, 1);
                .user-img-1 {
                  width: 100%;
                  height: 110px;
                  img {
                    width: 100%;
                    height: 100%;
                  }
                }
                .user-img-2 {
                  width: 99%;
                  text-align: center;
                  font-size: 15px;
                  color: #ffffff;
                  line-height: 26px;
                  background-color: rgba(14, 76, 120, 1);
                  border: 1px solid rgba(3, 180, 216, 1);
                }
              }
              .user-text-box {
                width: 50%;
                box-sizing: border-box;
                padding: 0 3px 0px 3px;
                height: 100%;
                background: rgba(3, 29, 69, 1);
                .user-text-box-title {
                  font-size: 12px;
                  color: #ffffff;
                  font-weight: 600;
                  margin-top: 15px;
                }
                .user-text-box-2 {
                  display: flex;
                  width: 100%;
                  justify-content: space-between;
                  align-items: center;
                  margin-top: 25px;
                  .user-text-box-2-1 {
                    font-size: 10px;
                    color: #ccc;
                  }
                  .user-text-box-2-2 {
                    // line-height: 5px;
                    height: 9px;
                    border-left: 1px solid #ccc;
                  }
                  .user-text-box-2-3 {
                    font-size: 10px;
                    color: #ccc;
                  }
                }
                .user-text-box-3 {
                  width: 100%;
                  font-size: 8px;
                  color: #ffffff;
                  font-weight: 550;
                  margin-top: 10px;
                }
                .btn-box {
                  width: 100%;
                  display: flex;
                  justify-content: space-around;
                  margin-top: 25px;
                  .btn-item {
                    background: red;
                    color: #ffffff;
                    border-radius: 3px;
                    font-size: 10px;
                    line-height: 18px;
                    padding: 0 3px 0 3px;
                  }
                }
              }
            }
          }
          .el-pagination {
            width: 322px;
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            margin: auto;
            background-color: transparent;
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
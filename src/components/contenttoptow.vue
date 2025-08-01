<template>
  <div class="contenttoptow">
    <div class="contenttoptow-item">
      <div class="contenttoptow-item-img">
        <img src="../assets/img/全所羁押数@2x.webp" alt="" />
      </div>
      <div class="contenttoptow-item-box">
        <div class="text1">全所羁押数</div>
        <div class="text2">8060</div>
      </div>
    </div>
    <div class="contenttoptow-item">
      <div class="contenttoptow-item-img">
        <img src="../assets/img/民警辅警@2x.webp" alt="" />
      </div>
      <div class="contenttoptow-item-box">
        <div class="text1">民警/辅警数</div>
        <div class="text2">56<span>/120</span></div>
      </div>
    </div>
    <div class="contenttoptow-item">
      <div id="myecharts1"></div>
      <div class="contenttoptow-item-box">
        <div class="text1">警押比</div>
        <div class="text2">36%</div>
      </div>
    </div>
    <div class="contenttoptow-item">
      <div class="contenttoptow-item-img">
        <img src="../assets/img/外籍人员@2x.webp" alt="" />
      </div>
      <div class="contenttoptow-item-box">
        <div class="text1">外籍人员</div>
        <div class="text2">1060</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as echarts from "echarts";
const nowClientWidth = ref(document.documentElement.clientWidth);
const option1 = ref({});
onMounted(() => {
  document.getElementById("myecharts1").removeAttribute("_echarts_instance_");
  const myChart1 = echarts.init(document.getElementById("myecharts1"));
  option1.value = {
    title: {
      text: "%",
      subtext: "",
      left: "42%",
      top: "30%",
      textAlign: "center",
      textStyle: {
        fontSize: nowSize(25),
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
    color: ["rgba(42, 134, 255, 1)", "rgba(60,97,129,1)"],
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
            value: 25,
            name: "男",
            label: {
              color: "rgba(2, 169, 188, 1)",
            },
          },
          {
            value: 75,
            name: "女",
            label: {
              color: "rgba(85, 254, 180, 1)",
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
      title: {
        text: "85%",
        subtext: "押容比",
        left: "46%",
        top: "25%",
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
    myChart1.setOption(options1);
    myChart1.resize();
  });
});
const nowSize = (val, initWidth = 2560) => {
  return val * (nowClientWidth.value / initWidth);
};
</script>

<style lang="scss" scoped>
.contenttoptow {
  width: 674px;
  height: 72px;
  display: flex;
  justify-content: space-between;
  .contenttoptow-item {
    width: 158px;
    height: 72px;
    background-image: url("../assets/img/指标卡@2x.webp");
    background-size: 100% 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    #myecharts1 {
      width: 54px;
      height: 54px;
      margin-left: 11px;
    }
    .contenttoptow-item-img {
      width: 54px;
      height: 52px;
      margin-left: 11px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .contenttoptow-item-box {
      width: 79px;
      height: 52px;
      margin-left: 12px;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      .text1 {
        width: 79px;
        font-weight: normal;
        font-size: 12px;
        color: #99bce0;
      }
      .text2 {
        width: 79px;
        font-weight: bold;
        font-size: 18px;
        color: #f6feff;
        span {
          font-weight: bold;
          font-size: 12px;
          color: #eef7f8;
        }
      }
    }
  }
}
</style>
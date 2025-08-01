<template>
  <div class="jydt">
    <!-- 设备态势 -->
    <Header class="header"></Header>
    <Left class="left"></Left>
    <Right class="right"></Right>
    <Bottom class="bottom"></Bottom>
    <!-- <contentTop class="content-top"></contentTop> -->
    <div class="title">北京监管总队数字孪生平台</div>
    <div class="left-img">
      <img src="../assets/img/左边框@2x.webp" alt="" />
    </div>
    <div class="bottom-img">
      <img src="../assets/img/底部标题@2x.webp" alt="" />
      <img src="../assets/img/装饰-左下@2x.webp" alt="" class="bottom-icon1" />
      <img src="../assets/img/装饰-右下@2x.webp" alt="" class="bottom-icon2" />
    </div>
    <div class="right-img">
      <img src="../assets/img/右边框@2x.webp" alt="" />
    </div>
    <div class="user-box">
      <div class="user-img">
        <img src="../assets/img/用户头像@2x.webp" alt="" />
      </div>
      <div class="user-text">张警官</div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch, provide } from "vue";
import { getList } from "../utils/api";
import {
  Config,
  Flags,
  PixelStreaming,
} from "@epicgames-ps/lib-pixelstreamingfrontend-ue5.2";
import {
  Application,
  PixelStreamingApplicationStyle,
} from "@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.2";
import Header from "../components/header.vue";
import Left from "../components/devicesituationLeft.vue";
import Right from "../components/devicesituationRight.vue";
import Bottom from "../components/bottom.vue";
import contentTop from "../components/contenttop.vue";
onMounted(() => {
  // initUrl();
  // initPixel();
  getList({ code: "" }).then((res) => {
    console.log(res);
  });
});
const initUrl = () => {
  console.log(config.ip);
  const urlParams = new URLSearchParams(window.location.search);
  // console.log("这是我的ip", "ws://" + config.ip + ":" + config.port);
  // urlParams.set("ss", "ws://" + config.ip + ":" + config.port);
  urlParams.set("ss", "ws://" + config.ip + ":" + config.port);
  // urlParams.set("ss", "ws://" + config.ip + ":" + 5173 + "/socketmap");
  window.history.replaceState(
    {},
    "",
    urlParams.toString() !== ""
      ? `${location.pathname}?${urlParams}`
      : `${location.pathname}`
  );
};
//挂载像素流
const initPixel = () => {
  let st = null;
  const PixelStreamingApplicationStyles = new PixelStreamingApplicationStyle();
  PixelStreamingApplicationStyles.applyStyleSheet();
  // Create a config object
  const config = new Config({ useUrlParams: true });
  window.stConfig = config;
  // 鼠标浮现
  config.setFlagEnabled(Flags.HoveringMouseMode, true);
  // config.setFlagEnabled(Flags.MouseInput, true);
  // 启用f1-f12按键
  config.setFlagEnabled(Flags.SuppressBrowserKeys, false);
  // 自动连接
  config.setFlagEnabled(Flags.AutoConnect, true);
  // 自动播放
  config.setFlagEnabled(Flags.AutoPlayVideo, true);
  // // 开始循环播放
  config.setFlagEnabled(Flags.StartVideoMuted, true);

  // Create a Native DOM delegate instance that implements the Delegate interface class
  const stream = new PixelStreaming(config);
  st = stream;
  // 将像素流挂载到window
  window.st = st;
  const application = new Application({
    stream,
    onColorModeChanged: (isLightMode) =>
      PixelStreamingApplicationStyles.setColorMode(isLightMode),
  });
  stream.addResponseEventListener("handle_responses", myHandleResponseFunction);
  // const appEl = document.getElementById('app');
  const playerUI = document.getElementById("playerUI");
  const appEl = document.body;
  // 将播放元素节点添加到页面
  if (!playerUI) appEl.appendChild(application.rootElement);
  //设置地图铺满全屏
  document.getElementById("streamingVideo").style.objectFit = "cover";
  //这个也可以设置地图铺满全屏
  // document.getElementById('streamingVideo').style.height = ''
  // document.getElementById('playerUI').style.overflowY = 'hidden'
  //隐藏wifi
  document.getElementById("connection").style.display = "none";
  document.getElementById("streamingVideo").muted = true;
  document.getElementById("streamingVideo").autoplay = true;
  let video_btn = document.getElementById("playOverlay");
  video_btn.click();
  video_btn.style.display = "none";
};
//调用myHandleResponseFunction监控ue发送过来的消息
const myHandleResponseFunction = (response) => {};
</script>

<style lang="scss" scoped>
@keyframes slide {
  0% {
    transform: translateX(-100%);
  }

  80% {
    transform: translateX(1.25rem);
  }

  100% {
    transform: translateX(0);
  }
}
@keyframes slide2 {
  0% {
    transform: translateX(100%);
  }

  80% {
    transform: translateX(-1.25rem);
  }

  100% {
    transform: translateX(0);
  }
}
@keyframes fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
.jydt {
  // width: 100vw;
  // height: 100vh;
  // background-image: url("../assets/img/大屏标题@2x.webp");
  // background-size: 100% 100%;
  // width: 0px;
  position: relative;
  .header {
    width: 100vw;
    position: absolute;
    top: 0px;
    right: -1920px;
    animation: fade 3s;
  }
  .left {
    position: absolute;
    top: 95px;
    left: 59px;
    animation-name: slide;
    animation-duration: 1.5s; // 新增
    // z-index: 1;
  }
  .right {
    position: absolute;
    top: 95px;
    right: -1861px;
    animation-name: slide2;
    animation-duration: 1.5s; // 新增
    // z-index: 1;
  }
  .bottom {
    width: 100vw;
    position: absolute;
    bottom: -100vh;
    right: -1920px;
    z-index: -1;
    animation: fade 3s;
  }
  .content-top {
    position: absolute;
    top: 150px;
    z-index: -1;
    animation: fade 3s;
  }
  .title {
    width: 100vw;
    height: 120px;
    // border: 1px solid red;
    text-align: center;
    background: linear-gradient(180deg, #ffffff 35%, #c0f0ff 48%, #63adf8 70%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-size: 35px;
    line-height: 110px;
    // letter-spacing: 10px;
    font-weight: 600;
    position: absolute;
    top: 0;
    right: -1920px;
    // animation: fade 0.1s;
    z-index: -2;
  }
  .left-img {
    width: 46px;
    height: 932px;
    animation: fade 3s;
    position: absolute;
    top: 120px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  .bottom-img {
    width: 100vw;
    height: 28px;
    position: absolute;
    bottom: -100vh;
    right: -1920px;
    animation: fade 3s;
    img {
      width: 100%;
      height: 100%;
    }
    .bottom-icon1 {
      width: 27px;
      height: 27px;
      position: absolute;
      top: -3px;
      right: 1887px;
    }
    .bottom-icon2 {
      width: 27px;
      height: 27px;
      position: absolute;
      top: -3px;
      right: 5px;
    }
  }
  .right-img {
    width: 46px;
    height: 932px;
    animation: fade 3s;
    position: absolute;
    right: -1920px;
    top: 120px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  .user-box {
    width: 50px;
    position: absolute;
    right: -1920px;
    top: 0px;
    animation: fade 3s;
    .user-img {
      width: 50px;
      height: 50px;
      img {
        width: 100%;
        height: 100%;
      }
    }
    .user-text{
      font-size: 14px;
      color: #ffffff;
    }
  }
}
</style>
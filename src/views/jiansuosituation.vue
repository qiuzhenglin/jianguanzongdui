<template>
  <div class="jsgk">
    <!-- 监所概况 -->
    <Header></Header>
    <Left class="left"></Left>
    <Right class="right"></Right>
    <Bottom class="bottom"></Bottom>
    <contentTop class="content-top"></contentTop>
    <contenttoptow class="contenttoptow"></contenttoptow>
  </div>
</template>

<script setup>
import { onMounted, ref, watch, provide } from "vue";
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
import Left from "../components/leftTow.vue";
import Right from "../components/rightTow.vue";
import Bottom from "../components/bottom.vue";
import contentTop from "../components/contenttop.vue";
import contenttoptow from '../components/contenttoptow.vue'
onMounted(() => {
  initUrl()
  initPixel()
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
.jsgk {
  width: 100vw;
  height: 100vh;
  background-image: url("../assets/img/大屏标题@2x.webp");
  background-size: 100% 100%;
  position: relative;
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
    right: 59px;
    animation-name: slide2;
    animation-duration: 1.5s; // 新增
    // z-index: 1;
  }
  .bottom {
    position: absolute;
    bottom: 0;
    z-index: -1;
    animation: fade 3s;
  }
  .content-top {
    position: absolute;
    top: 240px;
    z-index: -1;
    animation: fade 3s;
  }
  .contenttoptow{
    position: absolute;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    top: -700px;
    animation: fade 1s;
  }
}
</style>
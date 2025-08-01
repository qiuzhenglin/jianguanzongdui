<template>
  <div class="header">
    <!-- 头部 -->
    <img src="../assets/img/大标题@2x.webp" alt="" />
    <img src="../assets/img/装饰-左上@2x.webp" alt="" class="header-icon" />
    <!-- <div>北京监管总队数字孪生平台</div> -->
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
@keyframes fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
.header {
  width: 100%;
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
  position: relative;
  img {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: -2;
  }
  .header-icon {
    width: 27px;
    height: 27px;
    position: absolute;
    left: 5px;
    top: 8px;
  }
}
</style>
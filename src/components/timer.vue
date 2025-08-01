<template>
  <div>
    <!-- 时间 -->
    <div class="time">
      <div class="timer3">{{ week }}</div>
      <div class="timer1">{{ timer }}</div>
      <div class="timer2">{{ year }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getTimer } from "../utils/date";
const timer = ref(getTimer().timerString);
const year = ref(getTimer().yearSting);
const week = ref(getTimer().dayOfWeek);
onMounted(() => {
  setInterval(() => {
    timer.value = getTimer().timerString;
    year.value = getTimer().yearSting;
    week.value = getTimer().dayOfWeek;
  }, 1000);
});
</script>

<style lang="scss" scoped>
.time {
  width: 220px;
  height: 21px;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  // background-color: #fff;
  position: absolute;
  right: 30px;
  top: -44.5px;
  .timer2 {
    font-weight: normal;
    font-size: 14px;
    // color: rgba(113, 134, 163, 1);
    color: #ffffff;
  }
  .timer1 {
    font-weight: normal;
    font-size: 14px;
    // color: rgba(113, 134, 163, 1);
    color: #ffffff;
  }
  .timer3 {
    font-weight: normal;
    font-size: 14px;
    // color: rgba(113, 134, 163, 1);
    color: #ffffff;
  }
}
</style>
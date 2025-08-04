<template>
  <div class="input-jiansuo">
    <el-select v-model="inputval" clearable placeholder="北京市监管总队/北京市拘留所" class="select">
      <el-option
        v-for="item in slectOption"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, defineProps, watch, defineEmits } from "vue";
import useUserInfoStore from "@/store/store"; //引入仓库
import { storeToRefs } from "pinia"; //引入pinia转换
const userInfoStore = useUserInfoStore();
const { slectOption, inputval,coding } = storeToRefs(userInfoStore); // 响应式数据
</script>

<style lang="scss" scoped>
::v-deep .el-select__wrapper {
  background: rgba(4, 18, 44, 1);
  border: 1px solid rgba(66, 131, 220, 0.8);
  box-shadow: none;
  span {
    color: #cdfbfe;
    font-size: 14px;
  }
}
::v-deep .el-icon svg {
  width: 12px;
  height: 8px;
  background-image: url('../assets/img/下拉箭头@2x.webp');
  background-size: 100% 100%;
}
::v-deep .el-select__wrapper:hover {
  box-shadow: none;
}

.input-jiansuo {
  width: 435px;
  height: 32px;
  .select {
    width: 435px;
    height: 32px;
  }
}
</style>
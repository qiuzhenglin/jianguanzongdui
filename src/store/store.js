import { defineStore } from "pinia";
const useUserInfoStore = defineStore("assListInfo", {
  // defineStore('assListInfo',{})  assListInfo就是这个仓库的名称name
  state: () => ({
    // 监控列表弹窗
    popoverShow: false,
    btnvalue: "2",
    // 所编码
    coding:'110000121',
    slectOption: [
      {
        value: "北京市监管总队/北京市拘留所",
        label: "北京市监管总队/北京市拘留所",
      },
      {
        value: "北京市监管总队/北京市第二看守所",
        label: "北京市监管总队/北京市第二看守所",
      },
      {
        value: "北京市监管总队/北京市第三看守所",
        label: "北京市监管总队/北京市第三看守所",
      },
    ],
    inputval: "北京市监管总队/北京市拘留所",
    contentBtnShow1: true,
    contentBtnShow2: false,
  }),
});

export default useUserInfoStore;

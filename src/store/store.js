import { defineStore } from "pinia";
const useUserInfoStore = defineStore("assListInfo", {
  // defineStore('assListInfo',{})  assListInfo就是这个仓库的名称name
  state: () => ({
    // 主页show
    btnvalue: "2",
    slectOption: [
      {
        value: "全部",
        label: "全部",
      },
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
    inputval: "",
    contentBtnShow1: true,
    contentBtnShow2: false,
  }),
});

export default useUserInfoStore;

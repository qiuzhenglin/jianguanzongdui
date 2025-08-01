function getTimer() {
  const days = [
    "星期日",
    "星期一",
    "星期二",
    "星期三",
    "星期四",
    "星期五",
    "星期六",
  ];
  const date = new Date();
  const dayOfWeek = days[date.getDay()];
  const year = date.getFullYear();
  const month = ("0" + (date.getMonth() + 1)).slice(-2); // 月份从0开始，因此需要加1
  const day = ("0" + date.getDate()).slice(-2);
  const hours = ("0" + date.getHours()).slice(-2);
  const minutes = ("0" + date.getMinutes()).slice(-2);
  const seconds = ("0" + date.getSeconds()).slice(-2);
  const timerString = `${hours}:${minutes}:${seconds}`;
  const yearSting = `${year}年${month}月${day}日`;
  const timernum =  Number(`${hours}.${minutes}`)
  return { timerString, yearSting, dayOfWeek,timernum };
}
export { getTimer };

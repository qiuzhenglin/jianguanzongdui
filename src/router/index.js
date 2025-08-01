const Routes = [
    {
        path: "/home",
        name: "home",
        component: () => import("../views/home.vue"),
    },
    {
        path: "/jiansuosituation",
        name: "jiansuosituation",
        component: () => import("../views/jiansuosituation.vue"),
    },
    {
        path: "/",
        name: "anquansituation",
        component: () => import("../views/anquansituation.vue"),
    },
    {
        path: "/devicesituation",
        name: "devicesituation",
        component: () => import("../views/devicesituation.vue"),
    },
    {
        path: "/shishiyulanweb",
        name: "shishiyulanweb",
        component: () => import("../components/shishiyulanweb.vue"),
    },
];
export default Routes
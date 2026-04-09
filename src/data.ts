export interface Task {
  id: string;
  project: string;
  name: string;
  status: string;
  startDate: string;
  endDate: string;
  manpower: number;
}

export const tasks: Task[] = [
  {
    id: "1",
    project: "经营数智",
    name: "健康诊断看板AI总结功能",
    status: "UAT验证中",
    startDate: "2026-04-08",
    endDate: "2026-04-10",
    manpower: 0.50,
  },
  {
    id: "2",
    project: "经营数智",
    name: "经营指标线上化流程",
    status: "UAT验证中",
    startDate: "2026-04-09",
    endDate: "2026-04-10",
    manpower: 0.50,
  },
  {
    id: "3",
    project: "经营数智",
    name: "经营简报功能优化",
    status: "未开始",
    startDate: "2026-04-13",
    endDate: "2026-04-15",
    manpower: 0.60,
  },
  {
    id: "4",
    project: "经营数智",
    name: "指标流程管理看板",
    status: "未开始",
    startDate: "2026-04-22",
    endDate: "2026-04-23",
    manpower: 0.30,
  },
  {
    id: "5",
    project: "经营数智",
    name: "指标新增、变更、退出流程优化",
    status: "未开始",
    startDate: "2026-04-20",
    endDate: "2026-04-22",
    manpower: 0.30,
  },
  {
    id: "6",
    project: "经营数智",
    name: "经管微应用切丰声next",
    status: "未开始",
    startDate: "2026-04-20",
    endDate: "2026-04-30",
    manpower: 0.70,
  },
  {
    id: "7",
    project: "经营数智",
    name: "14个经营单元健康经营诊断1期",
    status: "未开始",
    startDate: "2026-04-15",
    endDate: "2026-04-17",
    manpower: 0.70,
  },
  {
    id: "8",
    project: "岗位工作台-一号位",
    name: "内部数据-呈报邮管",
    status: "UAT验证中",
    startDate: "2026-04-07",
    endDate: "2026-04-09",
    manpower: 0.33,
  },
  {
    id: "9",
    project: "岗位工作台-一号位",
    name: "岗位工作台嵌入丰和系统",
    status: "未开始",
    startDate: "2026-04-16",
    endDate: "2026-04-17",
    manpower: 0.40,
  },
  {
    id: "10",
    project: "小件组织",
    name: "亿元激励榜",
    status: "已完成",
    startDate: "2026-04-01",
    endDate: "2026-04-03",
    manpower: 1.00,
  },
  {
    id: "11",
    project: "小件组织",
    name: "收入增速龙虎榜",
    status: "UAT验证中",
    startDate: "2026-04-07",
    endDate: "2026-04-09",
    manpower: 0.33,
  },
  {
    id: "12",
    project: "大件组织",
    name: "大件运营诊断需求-指标关系图",
    status: "UAT验证中",
    startDate: "2026-04-07",
    endDate: "2026-04-09",
    manpower: 0.33,
  },
  {
    id: "13",
    project: "大件组织",
    name: "大件运营诊断需求-折线图优化&表格支持下钻",
    status: "未开始",
    startDate: "2026-04-13",
    endDate: "2026-04-14",
    manpower: 0.50,
  },
  {
    id: "14",
    project: "经营数智",
    name: "经营日报功能优化",
    status: "未开始",
    startDate: "2026-04-28",
    endDate: "2026-04-30",
    manpower: 0.40,
  },
  {
    id: "15",
    project: "经营数智",
    name: "14个经营单元健康经营诊断2期",
    status: "未开始",
    startDate: "2026-04-30",
    endDate: "2026-05-05",
    manpower: 0.50,
  },
  {
    id: "16",
    project: "经营数智",
    name: "14个经营单元健康经营诊断3期",
    status: "未开始",
    startDate: "2026-05-18",
    endDate: "2026-05-21",
    manpower: 1.00,
  },
  {
    id: "17",
    project: "经营数智",
    name: "经管智能体",
    status: "未开始",
    startDate: "2026-05-06",
    endDate: "2026-05-08",
    manpower: 1.00,
  },
  {
    id: "18",
    project: "万象方",
    name: "万象方BI工具-MVP版本",
    status: "未开始",
    startDate: "2026-05-11",
    endDate: "2026-05-15",
    manpower: 1.00,
  },
];

export const projectColors: Record<string, string> = {
  "经营数智": "#3b82f6", // blue-500
  "岗位工作台-一号位": "#10b981", // emerald-500
  "小件组织": "#f59e0b", // amber-500
  "大件组织": "#8b5cf6", // violet-500
  "万象方": "#ec4899", // pink-500
};

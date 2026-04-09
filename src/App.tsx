import { useState, useMemo } from "react";
import { 
  format, 
  addDays, 
  differenceInDays, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameDay, 
  parseISO,
  isWithinInterval,
  startOfDay
} from "date-fns";
import { zhCN } from "date-fns/locale";
import { Calendar, AlertCircle, Info } from "lucide-react";
import { motion } from "motion/react";
import { tasks, projectColors, Task } from "./data";
import { cn } from "./lib/utils";

const THRESHOLD = 1.0;
const COLUMN_WIDTH = 24; // Increased slightly as the range is shorter

export default function App() {
  const [startDate] = useState(new Date(2026, 3, 1)); // April 1, 2026
  const [endDate] = useState(new Date(2026, 4, 17)); // May 17, 2026

  const days = useMemo(() => {
    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [startDate, endDate]);

  const projects = useMemo<Record<string, Task[]>>(() => {
    const groups: Record<string, Task[]> = {};
    tasks.forEach(task => {
      if (!groups[task.project]) groups[task.project] = [];
      groups[task.project].push(task);
    });
    return groups;
  }, []);

  const dailyManpower = useMemo(() => {
    return days.map(day => {
      const dayStart = startOfDay(day);
      const total = tasks.reduce((sum, task) => {
        const start = startOfDay(parseISO(task.startDate));
        const end = startOfDay(parseISO(task.endDate));
        if (isWithinInterval(dayStart, { start, end })) {
          return sum + task.manpower;
        }
        return sum;
      }, 0);
      return { date: day, total };
    });
  }, [days]);

  const conflictDays = dailyManpower.filter(d => d.total > THRESHOLD);

  return (
    <div className="h-screen bg-slate-50 p-2 font-sans text-slate-900 flex flex-col overflow-hidden">
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header */}
        <header className="px-4 py-3 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-50 rounded-lg">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800">经营数智测试资源甘特图</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {Object.entries(projectColors).map(([project, color]) => (
                <div key={project} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-[10px] font-medium text-slate-600">{project}</span>
                </div>
              ))}
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="text-[10px] font-medium text-slate-600">资源冲突 (人力 &gt; {THRESHOLD})</span>
              </div>
            </div>
          </div>
        </header>

        {/* Gantt Chart Container */}
        <div className="flex-1 overflow-auto relative">
          <div className="min-w-max">
            {/* Timeline Header */}
            <div className="sticky top-0 z-30 flex border-b border-slate-100 bg-white">
              <div className="w-48 flex-shrink-0 border-r border-slate-200 p-3 font-semibold text-slate-500 text-[10px] bg-slate-50/50">
                项目名称 / 资源投入
              </div>
              <div className="flex flex-col">
                {/* Months */}
                <div className="flex border-b border-slate-200 bg-slate-50/50">
                  <div className="flex">
                    {Array.from(new Set(days.map(d => format(d, "yyyy-MM")))).map(monthStr => {
                      const monthDays = days.filter(d => format(d, "yyyy-MM") === monthStr);
                      return (
                        <div 
                          key={monthStr}
                          className="border-r border-slate-200 px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider"
                          style={{ width: monthDays.length * COLUMN_WIDTH }}
                        >
                          {format(parseISO(`${monthStr}-01`), "yyyy年 M月", { locale: zhCN })}
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* Days */}
                <div className="flex bg-slate-50/50">
                  {days.map(day => (
                    <div 
                      key={day.toISOString()} 
                      className={cn(
                        "h-8 flex items-center justify-center text-[8px] font-medium border-r border-slate-100",
                        [0, 6].includes(day.getDay()) ? "bg-slate-100/50 text-slate-400" : "text-slate-500"
                      )}
                      style={{ width: COLUMN_WIDTH }}
                    >
                      {format(day, "dd")}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tasks Grid */}
            <div className="relative">
              {/* Vertical Grid Lines */}
              <div className="absolute inset-0 flex pointer-events-none" style={{ left: 192 }}>
                {days.map(day => (
                  <div 
                    key={day.toISOString()} 
                    className={cn(
                      "border-r border-slate-50",
                      [0, 6].includes(day.getDay()) && "bg-slate-50/10"
                    )} 
                    style={{ width: COLUMN_WIDTH }}
                  />
                ))}
              </div>

              {/* Rows grouped by project */}
              {(Object.entries(projects) as [string, Task[]][]).map(([project, projectTasks]) => (
                <div key={project} className="border-b border-slate-100">
                  <div className="flex items-center bg-slate-50/20 px-3 py-1 border-l-4" style={{ borderColor: projectColors[project] }}>
                    <span className="text-[10px] font-bold text-slate-700">{project}</span>
                  </div>
                  {projectTasks.map(task => {
                    const start = parseISO(task.startDate);
                    const end = parseISO(task.endDate);
                    const offset = differenceInDays(start, startDate);
                    const duration = differenceInDays(end, start) + 1;

                    return (
                      <div key={task.id} className="flex group hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0">
                        <div className="w-48 flex-shrink-0 border-r border-slate-200 p-2 pl-6 text-[10px] text-slate-600 truncate">
                          {task.name}
                        </div>
                        <div className="relative h-9 flex items-center">
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="absolute h-5 rounded shadow-sm flex items-center px-2 text-[9px] font-bold text-white overflow-hidden whitespace-nowrap"
                            style={{ 
                              left: offset * COLUMN_WIDTH + 2, 
                              width: Math.max(duration * COLUMN_WIDTH - 4, 2),
                              backgroundColor: projectColors[project],
                              boxShadow: `0 2px 6px ${projectColors[project]}30`
                            }}
                          >
                            {task.manpower}
                          </motion.div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Resource Summary Chart */}
            <div className="sticky bottom-0 z-30 bg-white border-t border-slate-200 pt-2 pb-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
              <div className="flex">
                <div className="w-48 flex-shrink-0 px-4 py-2 text-[10px] font-bold text-slate-500">
                  总资源投入 (人力)
                </div>
                <div className="flex items-end h-20 gap-0">
                  {dailyManpower.map((d, i) => (
                    <div key={i} className="flex flex-col items-center justify-end group relative" style={{ width: COLUMN_WIDTH }}>
                      <div 
                        className={cn(
                          "rounded-t-sm transition-all duration-300",
                          d.total > THRESHOLD ? "bg-red-500" : "bg-blue-500"
                        )}
                        style={{ 
                          height: `${Math.min(d.total * 40, 80)}px`,
                          width: Math.max(COLUMN_WIDTH - 8, 2)
                        }}
                      />
                      <span className={cn(
                        "text-[7px] mt-0.5 font-bold",
                        d.total > THRESHOLD ? "text-red-500" : "text-blue-600"
                      )}>
                        {d.total.toFixed(1)}
                      </span>
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-1 hidden group-hover:block z-50">
                        <div className="bg-slate-800 text-white text-[9px] py-0.5 px-1.5 rounded whitespace-nowrap shadow-lg">
                          {format(d.date, "yyyy-MM-dd", { locale: zhCN })}: {d.total.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

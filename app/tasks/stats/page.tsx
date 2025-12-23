import TasksStatsChart from "@/components/TasksStatsChart";

export default function TaskStatsPage() {
  return (
    <div className="p-6 bg-white">
      <h1 className="text-2xl text-gray-700 font-bold mb-4">
        Görev İstatistikleri
      </h1>

      <div className="mb-10">
        <h2 className="text-lg text-gray-700 font-semibold mb-2">
          Kendi Görevlerim
        </h2>
        <TasksStatsChart userScope="user" />
      </div>

      <div>
        <h2 className="text-lg text-gray-700 font-semibold mb-2">
          Tüm Görevler (Global)
        </h2>
        <TasksStatsChart userScope="global" />
      </div>
    </div>
  );
}

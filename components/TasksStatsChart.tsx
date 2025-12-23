"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { getUserTaskStats, getGlobalTaskStats, TaskStats } from "@/lib/axios";

interface TasksStatsChartProps {
  userScope?: "user" | "global"; // default: user
}

const TasksStatsChart: React.FC<TasksStatsChartProps> = ({
  userScope = "user",
}) => {
  const [data, setData] = useState<TaskStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const stats =
          userScope === "global"
            ? await getGlobalTaskStats()
            : await getUserTaskStats();

        setData(stats);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Bilinmeyen bir hata oluştu");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [userScope]);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p className="text-red-500">Hata: {error}</p>;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {" "}
      {/* Maksimum genişlik ve ortalama */}
      <ResponsiveContainer width="100%" height={300}>
        {" "}
        {/* Daha kompakt yükseklik */}
        <BarChart
          data={data}
          margin={{ top: 10, right: 20, left: 10, bottom: 20 }} // Kenar boşlukları küçültüldü
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />{" "}
          {/* Dikey çizgileri kaldırdık */}
          <XAxis
            dataKey="category"
            interval={0}
            angle={-15}
            textAnchor="end"
          />{" "}
          {/* Kategori isimleri daha okunaklı */}
          <YAxis />
          <Tooltip />
          <Legend verticalAlign="top" height={36} />{" "}
          {/* Legend yukarı taşındı */}
          <Bar dataKey="completed" stackId="a" fill="#4ade80" />
          <Bar dataKey="incomplete" stackId="a" fill="#f87171" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TasksStatsChart;

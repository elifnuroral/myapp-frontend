"use client";
import { Task } from "@/types/task";
import { Pencil, Trash2, Clock, Tag } from "lucide-react"; // ✅ Modern ikon seti (lucide-react)
import React from "react";

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  // ✅ Duruma göre renk belirle
  const statusColors: Record<NonNullable<Task["status"]>, string> = {
    PENDING: "border-yellow-400",
    IN_PROGRESS: "border-blue-500",
    COMPLETED: "border-green-500",
  };

  const statusLabels: Record<NonNullable<Task["status"]>, string> = {
    PENDING: "Beklemede",
    IN_PROGRESS: "Devam Ediyor",
    COMPLETED: "Tamamlandı",
  };

  const borderColor = statusColors[task.status ?? "PENDING"];
  const statusText = statusLabels[task.status ?? "PENDING"];

  return (
    <div
      className={`bg-white shadow-md rounded-xl border-l-4 ${borderColor} p-4 transition hover:shadow-lg hover:scale-[1.01] duration-200 max-h-28 0overflow-hidden max-w-2xl`}
    >
      <div className="flex justify-between items-start">
        {/* Başlık + Açıklama */}
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>
          <p className="text-gray-600  text-sm line-clamp-1">
            {task.description}
          </p>

          <div className="flex flex-wrap gap-3 text-sm text-gray-500 mt-3">
            {/* Kategori */}
            {task.category && (
              <div className="flex items-center gap-1">
                <Tag size={14} className="text-gray-400" />
                <span>{task.category}</span>
              </div>
            )}

            {/* Durum */}
            <div
              className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                task.status === "COMPLETED"
                  ? "bg-green-100 text-green-700"
                  : task.status === "IN_PROGRESS"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {statusText}
            </div>

            {/* Bitiş tarihi */}
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Clock size={14} className="text-gray-400" />
                <span>
                  {task.dueDate} {task.dueTime ?? ""}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Aksiyon butonları */}
        <div className="flex gap-2 ml-4">
          <button
            onClick={onEdit}
            className="p-2 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-200 transition"
            title="Düzenle"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={onDelete}
            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
            title="Sil"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

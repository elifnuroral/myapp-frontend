"use client";
import { Task } from "@/types/task";
import { Pencil, Trash2, Clock, Tag, User, Paperclip } from "lucide-react";
import React, { useState } from "react";

import UploadAttachment from "@/components/attachments/UploadAttachment";
import AttachmentList from "@/components/attachments/AttachmentList";

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  showUser?: boolean;
  onAttachmentUploaded?: () => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  showUser = false,
  onAttachmentUploaded,
}: TaskCardProps) {
  const [showAttachments, setShowAttachments] = useState(false);

  /* ---------------- STATUS ---------------- */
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

  /* ---------------- DUE DATE UYARI ---------------- */
  let dueWarningText: string | null = null;
  let dueWarningClass = "";

  if (task.dueDate && task.status !== "COMPLETED") {
    const now = new Date();
    const dueDateTime = new Date(`${task.dueDate}T${task.dueTime ?? "23:59"}`);

    const diffMs = dueDateTime.getTime() - now.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours < 0) {
      dueWarningText = "Süresi geçti";
      dueWarningClass = "text-red-600";
    } else if (diffHours <= 24) {
      dueWarningText = "1 günden az kaldı";
      dueWarningClass = "text-yellow-600";
    }
  }

  return (
    <div
      className={`bg-white shadow-md rounded-xl border-l-4 ${borderColor} p-4 transition hover:shadow-lg duration-200 max-w-2xl`}
    >
      <div className="flex justify-between items-start">
        {/* SOL */}
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>

          {showUser && task.user && (
            <div className="mt-1 inline-flex items-center gap-2 bg-purple-50 text-purple-700 text-xs font-medium px-2 py-1 rounded-md">
              <User size={14} />
              <span>{task.user.email}</span>
            </div>
          )}

          <p className="text-gray-600 text-sm line-clamp-1 mt-2">
            {task.description}
          </p>

          <div className="flex flex-wrap gap-3 text-sm text-gray-500 mt-3">
            {task.category && (
              <div className="flex items-center gap-1">
                <Tag size={14} />
                <span>{task.category}</span>
              </div>
            )}

            {/* STATUS */}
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

            {/* TARİH (AYNEN KALDI) */}
            {task.dueDate && (
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>
                  {task.dueDate} {task.dueTime ?? ""}
                </span>

                {/* UYARI YAZISI */}
                {dueWarningText && (
                  <span
                    className={`ml-2 text-xs font-semibold ${dueWarningClass}`}
                  >
                    ({dueWarningText})
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SAĞ */}
        <div className="flex gap-2 ml-4">
          <button
            onClick={onEdit}
            className="p-2 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={onDelete}
            className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* ATTACHMENTS */}
      <div className="mt-4 border-t pt-3">
        <button
          onClick={() => setShowAttachments(!showAttachments)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
        >
          <Paperclip size={16} />
          Ekler {showAttachments ? "▲" : "▼"}
        </button>

        {showAttachments && (
          <div className="mt-3 space-y-3">
            <UploadAttachment
              taskId={task.id}
              onUploaded={onAttachmentUploaded}
            />
            <AttachmentList taskId={task.id} />
          </div>
        )}
      </div>
    </div>
  );
}

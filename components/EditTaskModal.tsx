"use client";
import React, { useState, useEffect } from "react";
import InputField from "@/components/InputField";

interface Task {
  id: number;
  title: string;
  description: string;
  category?: string;
  status?: string;
  dueDate?: string;
  dueTime?: string;
}

interface EditTaskModalProps {
  task: Task;
  onClose: () => void;
  onSave: (e: React.FormEvent) => void;
  onChange: (key: keyof Task, value: string) => void;
}

export default function EditTaskModal({
  task,
  onClose,
  onSave,
  onChange,
}: EditTaskModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white/30 backdrop-blur-sm transition-opacity duration-300">
      <div
        className={`bg-white rounded-2xl shadow-xl p-6 w-full max-w-md transform transition-all duration-300 ${
          isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">Görevi Düzenle</h2>

        <form onSubmit={onSave}>
          {/* Başlık */}
          <InputField
            label="Başlık"
            name="title"
            value={task.title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder="Görev başlığı"
            required
          />

          {/* Açıklama */}
          <InputField
            label="Açıklama"
            name="description"
            value={task.description}
            onChange={(e) => onChange("description", e.target.value)}
            placeholder="Görev açıklaması"
            textarea
            required
          />

          {/* Kategori */}
          <InputField
            label="Kategori"
            name="category"
            value={task.category ?? ""}
            onChange={(e) => onChange("category", e.target.value)}
            placeholder="Kategori adı"
          />

          {/* Durum */}
          <label className="block text-gray-700 font-semibold mb-1">
            Durum
          </label>
          <select
            name="status"
            value={task.status ?? "PENDING"}
            onChange={(e) => onChange("status", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 text-gray-900 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
          >
            <option value="PENDING">Beklemede</option>
            <option value="IN_PROGRESS">Devam Ediyor</option>
            <option value="COMPLETED">Tamamlandı</option>
          </select>

          {/* Tarih */}
          <InputField
            label="Bitiş Tarihi"
            type="date"
            name="dueDate"
            value={task.dueDate ?? ""}
            onChange={(e) => onChange("dueDate", e.target.value)}
          />

          {/* Saat */}
          <InputField
            label="Bitiş Saati"
            type="time"
            name="dueTime"
            value={task.dueTime ?? ""}
            onChange={(e) => onChange("dueTime", e.target.value)}
          />

          {/* Butonlar */}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

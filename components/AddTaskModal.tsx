"use client";
import React, { useState, useEffect } from "react";
import InputField from "@/components/InputField"; // ✅ Import ettik
import { Task } from "@/types/task";

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (task: Task) => void;
  token: string;
}

export default function AddTaskModal({
  onClose,
  onAdd,
  token,
}: AddTaskModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    category: "",
    status: "PENDING",
    dueDate: "",
    dueTime: "",
  });

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3001/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newTask),
      });

      const data = await res.json();
      onAdd(data);
      handleClose();
    } catch (err) {
      console.error("Görev eklenemedi:", err);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white/30 backdrop-blur-sm transition-opacity duration-300">
      <div
        className={`bg-white rounded-2xl shadow-xl p-6 w-full max-w-md transform transition-all duration-300 ${
          isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Yeni Görev Ekle
        </h2>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Başlık"
            name="title"
            value={newTask.title}
            onChange={handleChange}
            placeholder="Görev başlığı"
            required
          />

          <InputField
            label="Açıklama"
            name="description"
            value={newTask.description}
            onChange={handleChange}
            placeholder="Görev açıklaması"
            textarea
            required
          />

          <InputField
            label="Kategori"
            name="category"
            value={newTask.category}
            onChange={handleChange}
            placeholder="Kategori adı"
          />

          <label className="block text-gray-700 font-semibold mb-1">
            Durum
          </label>
          <select
            name="status"
            value={newTask.status}
            onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 text-gray-900 focus:ring-2 focus:ring-green-500 focus:outline-none"
          >
            <option value="PENDING">Beklemede</option>
            <option value="IN_PROGRESS">Devam Ediyor</option>
            <option value="COMPLETED">Tamamlandı</option>
          </select>

          <InputField
            label="Bitiş Tarihi"
            type="date"
            name="dueDate"
            value={newTask.dueDate}
            onChange={handleChange}
          />

          <InputField
            label="Bitiş Saati"
            type="time"
            name="dueTime"
            value={newTask.dueTime}
            onChange={handleChange}
          />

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
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

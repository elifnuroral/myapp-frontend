"use client";
import React, { useState, useEffect } from "react";
import InputField from "@/components/InputField";
import { Task } from "@/types/task";
import DropdownSmall from "./ui/DropdownSmall";

/* =======================
   TYPES
======================= */

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (task: Task) => void;
  token: string;
}

interface User {
  id: number;
  email: string;
}

type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

/* =======================
   COMPONENT
======================= */

export default function AddTaskModal({
  onClose,
  onAdd,
  token,
}: AddTaskModalProps) {
  /* =======================
     ROLE
  ======================= */
  const role =
    typeof window !== "undefined" ? localStorage.getItem("role") : null;

  /* =======================
     ANİMASYON
  ======================= */
  const [isVisible, setIsVisible] = useState(false);

  /* =======================
     ADMIN → USERS
  ======================= */
  const [users, setUsers] = useState<User[]>([]);
  const [assignedUserId, setAssignedUserId] = useState<number | null>(null);

  /* =======================
     FORM STATE (HER ZAMAN STRING)
  ======================= */
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    category: "",
    status: "PENDING" as TaskStatus,
    dueDate: "",
    dueTime: "",
  });

  /* =======================
     MODAL AÇILIŞ
  ======================= */
  useEffect(() => {
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  /* =======================
     ADMIN → USERS GETİR
  ======================= */
  useEffect(() => {
    if (role === "admin") {
      fetch("http://localhost:3001/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data: User[]) => setUsers(data))
        .catch(() => console.error("Kullanıcılar alınamadı"));
    }
  }, [role, token]);

  /* =======================
     HANDLERS
  ======================= */
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 200);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  /* =======================
     SUBMIT
  ======================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      title: newTask.title,
      description: newTask.description,
      category: newTask.category || undefined,
      status: newTask.status,
      dueDate: newTask.dueDate || undefined,
      dueTime: newTask.dueTime || undefined,
      ...(role === "admin" && assignedUserId ? { assignedUserId } : {}),
    };

    try {
      const res = await fetch("http://localhost:3001/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data: Task = await res.json();
      onAdd(data);
      handleClose();
    } catch (err) {
      console.error("Görev eklenemedi:", err);
    }
  };

  /* =======================
     JSX
  ======================= */
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/30 backdrop-blur-sm">
      <div
        className={`bg-white rounded-2xl shadow-xl p-6 w-full max-w-md transform transition-all duration-300 ${
          isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Yeni Görev Ekle
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <InputField
            label="Başlık"
            name="title"
            value={newTask.title}
            onChange={handleChange}
            required
          />

          <InputField
            label="Açıklama"
            name="description"
            value={newTask.description}
            onChange={handleChange}
            textarea
            required
          />

          <InputField
            label="Kategori"
            name="category"
            value={newTask.category}
            onChange={handleChange}
          />

          {/* 👑 ADMIN */}
          {role === "admin" && (
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Görevi Atanacak Kullanıcı
              </label>

              <select
                className="w-full border rounded-lg p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                value={assignedUserId ?? ""}
                onChange={(e) => setAssignedUserId(Number(e.target.value))}
              >
                <option value="" className="text-gray-700">
                  Kullanıcı Seç
                </option>

                {users.map((u) => (
                  <option key={u.id} value={u.id} className="text-gray-700">
                    {u.email}
                  </option>
                ))}
              </select>
            </div>
          )}

          <DropdownSmall
            label="Durum"
            value={newTask.status}
            options={["PENDING", "IN_PROGRESS", "COMPLETED"]}
            onChange={(v) =>
              setNewTask((prev) => ({
                ...prev,
                status: v as TaskStatus,
              }))
            }
          />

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

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 bg-gray-300 rounded-lg"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

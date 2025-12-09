"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";

import EditTaskModal from "@/components/EditTaskModal";
import AddTaskModal from "@/components/AddTaskModal";
import TaskCard from "@/components/tasks/TaskCard";

import { Task } from "@/types/task";
import { parseDate } from "@/utils/date";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Dropdown from "@/components/ui/Dropdown";

const isUpcoming = (task: Task, days: number) => {
  const taskDate = parseDate(task.dueDate, task.dueTime);
  if (!taskDate) return false;

  const now = new Date();
  const limit = new Date();
  limit.setDate(limit.getDate() + days);

  return taskDate >= now && taskDate <= limit;
};

export default function TasksPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // 📌 TOKEN YOKSA LOGIN SAYFASINA AT
  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token, router]);

  // 📌 Kategorileri backend’den çek
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/tasks/categories", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("Kategori response:", data);

        // Eğer array değilse hata vermesin
        if (Array.isArray(data)) {
          setCategories(data);
        } else {
          console.error("Kategori yanıtı array değil:", data);
        }
      } catch (err) {
        console.error("Kategori listesi alınamadı:", err);
      }
    };

    if (token) fetchCategories();
  }, [token]);

  // 📌 Filtreye göre görevleri çek
  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();

      if (selectedCategory) {
        params.append("category", selectedCategory);
      }

      if (selectedStatus) {
        params.append("status", selectedStatus);
      }

      const res = await api.get(`/api/tasks?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // 🔥 Search çalışması için HER İKİ STATEİ doldur
      setTasks(res.data);
      setAllTasks(res.data); // <-- BUNU EKLEMEN YETERLİ
    } catch (err) {
      console.error("Görevler alınamadı:", err);
    }
  };

  // 📌 Sayfa ilk açıldığında görevleri getir
  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  // 📌 Filtre değişince otomatik görevleri getir
  useEffect(() => {
    if (token) fetchTasks();
  }, [selectedCategory, selectedStatus]);

  const upcomingTasks = tasks.filter((task) => isUpcoming(task, 3));

  const handleDelete = async (id: number) => {
    await api.delete(`/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTask) return;

    const res = await api.put(`/api/tasks/${editingTask.id}`, editingTask, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks(tasks.map((t) => (t.id === editingTask.id ? res.data : t)));
    setShowEditModal(false);
    setEditingTask(null);
  };

  const handleTaskAdded = (newTask: Task) => {
    setTasks([...tasks, newTask]);
  };

  const handleSearch = (value: string) => {
    if (!value.trim()) {
      setTasks(allTasks); // Arama boşsa tüm görevleri getir
      return;
    }

    const filtered = allTasks.filter((t: Task) =>
      t.title.toLowerCase().includes(value.toLowerCase())
    );

    setTasks(filtered);
  };

  return (
    <DashboardLayout
      onSearch={handleSearch}
      onNewTask={() => setShowAddModal(true)} // ⭐ Modal burada açılıyor
    >
      <div className="min-h-screen bg-gray-100  flex justify-start">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 🔵 Sol Panel: Yaklaşan Görevler */}
          <aside className="md:col-span-1 bg-white shadow-lg rounded-xl p-5 h-fit sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Yaklaşan Görevler
            </h2>

            {upcomingTasks.length === 0 ? (
              <p className="text-gray-500 text-sm">
                Yaklaşan görev bulunmuyor.
              </p>
            ) : (
              <ul
                className="
  space-y-3 
  max-h-36
  overflow-y-auto 
  pr-2 
    scrollbar 
    scrollbar-thin 
    scrollbar-track-transparent 
    scrollbar-thumb-purple-300 
    hover:scrollbar-thumb-purple-400 
    scrollbar-thumb-rounded-xl"
              >
                {upcomingTasks.map((task) => (
                  <li
                    key={task.id}
                    className="
                    p-3 rounded-lg bg-blue-50 border border-blue-200
                    cursor-pointer transition-all duration-200
                    hover:scale-[1.03] hover:shadow-md hover:bg-blue-100
                  "
                  >
                    <p className="font-semibold text-purple-700">
                      {task.title}
                    </p>

                    {task.dueDate && (
                      <p className="text-xs text-gray-600 mt-1">
                        {task.dueDate} {task.dueTime ?? ""}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </aside>

          {/* 🔴 Sağ Panel */}
          <section className="md:col-span-2 max-w5/3 ">
            <div className="flex items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Görevlerim</h1>
            </div>

            {/* 🔽 MODERN FİLTRE BAR */}
            <div className="flex items-center gap-6 mb-6">
              {/* Kategori */}
              <Dropdown
                label="Kategori"
                value={selectedCategory}
                options={categories}
                onChange={(v) => setSelectedCategory(v)}
              />

              {/* Durum */}
              <Dropdown
                label="Durum"
                value={selectedStatus}
                options={["PENDING", "IN_PROGRESS", "COMPLETED"]}
                onChange={(v) => setSelectedStatus(v)}
              />

              {/* Temizle */}
              <button
                onClick={() => {
                  setSelectedCategory("");
                  setSelectedStatus("");
                }}
                className="text-gray-600 hover:text-purple-700 hover:underline transition"
              >
                Temizle
              </button>
            </div>

            {/* Görev Listesi */}
            <ul className="space-y-4 w-4/6">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => openEditModal(task)}
                  onDelete={() => handleDelete(task.id)}
                />
              ))}
            </ul>
          </section>
        </div>

        {/* Modals */}
        {showEditModal && editingTask && (
          <EditTaskModal
            task={editingTask}
            onClose={() => setShowEditModal(false)}
            onSave={handleEditSubmit}
            onChange={(key, value) =>
              setEditingTask({ ...editingTask, [key]: value })
            }
          />
        )}

        {showAddModal && (
          <AddTaskModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleTaskAdded}
            token={token!}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

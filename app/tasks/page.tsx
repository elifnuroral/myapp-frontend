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

/* =======================
   Yaklaşan görev helper
======================= */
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

  /* =======================
     STATE
  ======================= */
  const [mounted, setMounted] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<"admin" | "user" | null>(null);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [userId, setUserId] = useState<number | null>(null);

  /* =======================
     MOUNT + AUTH
  ======================= */
  useEffect(() => {
    setMounted(true);

    const t = localStorage.getItem("token");
    const r = localStorage.getItem("role") as "admin" | "user" | null;

    setToken(t);
    setRole(r);

    if (!t) router.push("/login");
  }, [router]);

  useEffect(() => {
    setMounted(true);

    const t = localStorage.getItem("token");
    const r = localStorage.getItem("role") as "admin" | "user" | null;
    const uid = localStorage.getItem("userId");

    setToken(t);
    setRole(r);
    if (uid) setUserId(Number(uid));

    if (!t) router.push("/login");
  }, [router]);

  /* =======================
     KATEGORİLER (USER)
  ======================= */
  useEffect(() => {
    if (!token || role !== "user") return;

    api
      .get("/api/tasks/categories", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (Array.isArray(res.data)) setCategories(res.data);
      })
      .catch(() => {});
  }, [token, role]);

  /* =======================
     TASK FETCH
  ======================= */
  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();

      if (selectedCategory) params.append("category", selectedCategory);
      if (selectedStatus) params.append("status", selectedStatus);

      const res = await api.get(`/api/tasks?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTasks(res.data);
      setAllTasks(res.data);
    } catch (err) {
      console.error("Görevler alınamadı:", err);
    }
  };

  useEffect(() => {
    if (token && role) fetchTasks();
  }, [token, role, selectedCategory, selectedStatus]);

  useEffect(() => {
    if (!token) return;

    api
      .get("/api/tasks/categories", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (Array.isArray(res.data)) setCategories(res.data);
      })
      .catch(() => {});
  }, [token]);

  /* =======================
     UPCOMING (USER)
  ======================= */
  const upcomingTasks = tasks.filter(
    (t) => t.status !== "COMPLETED" && isUpcoming(t, 3)
  );

  /* =======================
     CRUD
  ======================= */
  const handleDelete = async (id: number) => {
    await api.delete(`/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks((prev) => prev.filter((t) => t.id !== id));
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

    setTasks((prev) =>
      prev.map((t) => (t.id === editingTask.id ? res.data : t))
    );

    setShowEditModal(false);
    setEditingTask(null);
  };

  const handleTaskAdded = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
    setAllTasks((prev) => [task, ...prev]);
  };

  const handleSearch = (value: string) => {
    if (!value.trim()) {
      setTasks(allTasks);
      return;
    }

    setTasks(
      allTasks.filter((t) =>
        t.title.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  /* =======================
     HYDRATION GUARD
  ======================= */
  if (!mounted || !role) {
    return (
      <DashboardLayout>
        <div className="min-h-screen flex items-center justify-center text-gray-500">
          Yükleniyor...
        </div>
      </DashboardLayout>
    );
  }

  /* =======================
     RENDER
  ======================= */
  return (
    <DashboardLayout
      onSearch={handleSearch}
      onNewTask={() => setShowAddModal(true)}
    >
      <div className="min-h-screen bg-gray-100 flex justify-start">
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* ASIDE – HER ZAMAN VAR (HYDRATION SAFE) */}
          <aside className="md:col-span-1">
            {(role === "user" || role === "admin") && (
              <div className="bg-white shadow-lg rounded-xl p-5 h-fit sticky top-24">
                <h2 className="text-xl text-gray-700 font-bold mb-4">
                  Yaklaşan Görevler
                </h2>

                {upcomingTasks.length === 0 ? (
                  <p className="text-gray-500 text-sm">Yaklaşan görev yok.</p>
                ) : (
                  <ul className="space-y-3 max-h-36 overflow-y-auto pr-2">
                    {upcomingTasks.map((task) => (
                      <li
                        key={task.id}
                        className="p-3 bg-blue-50 rounded-lg border border-blue-200"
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
              </div>
            )}
          </aside>

          {/* TASK LIST */}
          <section className="md:col-span-2">
            <h1 className="text-3xl text-black font-bold mb-6">
              {role === "admin" ? "Admin Panel – Tüm Görevler" : "Görevlerim"}
            </h1>

            {(role === "user" || role === "admin") && (
              <div className="flex gap-6 mb-6">
                <Dropdown
                  label="Kategori"
                  value={selectedCategory}
                  options={categories}
                  onChange={setSelectedCategory}
                />
                <Dropdown
                  label="Durum"
                  value={selectedStatus}
                  options={["PENDING", "IN_PROGRESS", "COMPLETED"]}
                  onChange={setSelectedStatus}
                />
                <button
                  onClick={() => {
                    setSelectedCategory("");
                    setSelectedStatus("");
                  }}
                  className="text-gray-600 hover:text-purple-700 hover:underline"
                >
                  Temizle
                </button>
              </div>
            )}

            <ul className="space-y-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => openEditModal(task)}
                  onDelete={() => handleDelete(task.id)}
                  showUser={role === "admin"}
                />
              ))}
            </ul>
          </section>
        </div>

        {/* MODALS */}
        {showEditModal && editingTask && (
          <EditTaskModal
            task={editingTask}
            onClose={() => setShowEditModal(false)}
            onSave={handleEditSubmit}
            onChange={(k, v) => setEditingTask({ ...editingTask, [k]: v })}
          />
        )}

        {showAddModal && token && (
          <AddTaskModal
            onClose={() => setShowAddModal(false)}
            onAdd={handleTaskAdded}
            token={token}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

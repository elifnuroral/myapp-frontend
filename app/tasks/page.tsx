"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import EditTaskModal from "@/components/EditTaskModal";
import AddTaskModal from "@/components/AddTaskModal"; // ✅ Yeni modal importu
import TaskCard from "@/components/tasks/TaskCard";
import { Task } from "@/types/task";

export default function TasksPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false); // ✅ yeni state

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }

    const fetchTasks = async () => {
      const res = await api.get("/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    };

    fetchTasks();
  }, [router, token]); //token eklendi

  // Görev silme
  const handleDelete = async (id: number) => {
    await api.delete(`/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Düzenleme modalını aç
  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  // Düzenlemeyi kaydet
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

  // Yeni görev eklendiğinde listeye ekle
  const handleTaskAdded = (newTask: Task) => {
    setTasks([...tasks, newTask]);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <div className="flex items-center justify-between w-full max-w-3xl mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Görevlerim</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Yeni Görev Ekle
        </button>
      </div>

      {/* Görev listesi */}
      <ul className="space-y-4 w-full max-w-3xl">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task} // ✅ doğru olan
            onEdit={() => openEditModal(task)}
            onDelete={() => handleDelete(task.id)}
          />
        ))}
      </ul>

      {/* ✏️ Düzenleme Modalı */}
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

      {/* ➕ Yeni Görev Modalı */}
      {showAddModal && (
        <AddTaskModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleTaskAdded}
          token={token!}
        />
      )}
    </main>
  );
}

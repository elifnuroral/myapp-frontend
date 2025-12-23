"use client";

import api from "@/lib/axios";
import { useCallback, useEffect, useState } from "react";
import { Download, Trash2, FileText } from "lucide-react";
import { FileImage, FileType } from "lucide-react";

interface Attachment {
  id: number;
  originalName: string;
  fileSize: number;
  uploadDate: string;
}

interface AttachmentListProps {
  taskId: number;
}

export default function AttachmentList({ taskId }: AttachmentListProps) {
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [loading, setLoading] = useState(true);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const fetchAttachments = useCallback(async () => {
    try {
      const res = await api.get(`/tasks/${taskId}/attachments`);
      setAttachments(res.data);
    } catch {
      console.error("Attachment fetch error");
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  const handleDelete = async (id: number) => {
    if (!confirm("Bu dosyayı silmek istiyor musun?")) return;

    try {
      await api.delete(`/tasks/attachments/${id}`);
      setAttachments((prev) => prev.filter((file) => file.id !== id));
    } catch {
      alert("Bu dosyayı silme yetkin yok");
    }
  };

  const handleDownload = async (id: number, filename: string) => {
    try {
      const res = await api.get(`/tasks/attachments/${id}/download`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert("Dosya indirilemedi");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAttachments();
  }, [fetchAttachments]);

  if (loading) {
    return <p className="text-sm text-gray-400">Yükleniyor...</p>;
  }

  if (attachments.length === 0) {
    return <p className="text-sm text-gray-400">Henüz dosya yok</p>;
  }

  const getFileIcon = (filename: string) => {
    const ext = filename.split(".").pop()?.toLowerCase();

    if (!ext) return <FileText size={16} />;

    if (ext === "pdf") {
      return <FileType size={16} className="text-red-600" />;
    }

    if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
      return <FileImage size={16} className="text-blue-600" />;
    }

    return <FileText size={16} className="text-gray-600" />;
  };

  return (
    <ul className="space-y-2 mt-2">
      {attachments.map((file) => (
        <li
          key={file.id}
          className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-md"
        >
          <div className="flex items-center gap-2">
            {getFileIcon(file.originalName)}

            <div className="flex flex-col text-sm text-gray-700 max-w-[220px]">
              <span className="truncate font-medium">{file.originalName}</span>
              <span className="text-xs text-gray-400">
                {formatFileSize(file.fileSize)} • {formatDate(file.uploadDate)}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleDownload(file.id, file.originalName)}
              className="text-blue-600 hover:text-blue-800"
              title="İndir"
            >
              <Download size={16} />
            </button>

            <button
              onClick={() => handleDelete(file.id)}
              className="text-red-600 hover:text-red-800"
              title="Sil"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

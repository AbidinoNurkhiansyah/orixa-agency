"use client";

import { useEffect, useState } from "react";
import { JobTimeline } from "@/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { timelineService } from "@/services/timeline-service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface TimelineFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jobId: number;
  timelineToEdit?: JobTimeline | null;
  role: "ADMIN" | "AGENCY" | "TALENT" | "PIC";
}

export function TimelineFormModal({ open, onOpenChange, jobId, timelineToEdit, role }: TimelineFormModalProps) {
  const queryClient = useQueryClient();
  const isAgency = role === "AGENCY" || role === "PIC";
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    due_date: "",
    assigned_role: "TALENT",
  });

  useEffect(() => {
    if (timelineToEdit) {
      setFormData({
        title: timelineToEdit.title || "",
        description: timelineToEdit.description || "",
        due_date: timelineToEdit.due_date ? new Date(timelineToEdit.due_date).toISOString().split('T')[0] : "",
        assigned_role: timelineToEdit.assigned_role || "TALENT",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        due_date: "",
        assigned_role: "TALENT",
      });
    }
  }, [timelineToEdit, open]);

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      if (timelineToEdit) {
        return timelineService.update(timelineToEdit.job_timeline_id, data, isAgency);
      }
      return timelineService.create(jobId, data, isAgency);
    },
    onSuccess: () => {
      toast.success(timelineToEdit ? "Timeline berhasil diubah!" : "Timeline berhasil dibuat!");
      queryClient.invalidateQueries({ queryKey: ["client-job"] });
      queryClient.invalidateQueries({ queryKey: ["admin-job"] });
      queryClient.invalidateQueries({ queryKey: ["agency-job"] });
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Gagal menyimpan timeline.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) {
      toast.error("Judul wajib diisi.");
      return;
    }
    mutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{timelineToEdit ? "Edit Task Timeline" : "Buat Task Timeline"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Judul Task</Label>
            <Input
              id="title"
              placeholder="Contoh: Posting Video TikTok"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi</Label>
            <Textarea
              id="description"
              placeholder="Jelaskan detail dari task ini..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="resize-none"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="due_date">Tenggat Waktu (Opsional)</Label>
            <Input
              id="due_date"
              type="date"
              value={formData.due_date}
              onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
            />
          </div>

          {role === "ADMIN" && (
            <div className="space-y-2">
              <Label htmlFor="assigned_role">Tugaskan Kepada (Role)</Label>
              <Select 
                value={formData.assigned_role} 
                onValueChange={(val) => setFormData({ ...formData, assigned_role: val })}
              >
                <SelectTrigger className="cursor-pointer">
                  <SelectValue placeholder="Pilih Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TALENT" className="cursor-pointer">TALENT</SelectItem>
                  <SelectItem value="ADMIN" className="cursor-pointer">ADMIN ORIXA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="pt-4 flex justify-end gap-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              disabled={mutation.isPending} 
              className="cursor-pointer bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:bg-transparent dark:border-slate-700 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white transition-colors"
            >
              Batal
            </Button>
            <Button 
              type="submit" 
              disabled={mutation.isPending} 
              className="cursor-pointer bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition-colors border border-transparent"
            >
              {mutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {timelineToEdit ? "Simpan Perubahan" : "Buat Task"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LogoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LogoutDialog({ isOpen, onClose, onConfirm }: LogoutDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-white dark:bg-slate-950 rounded-2xl shadow-2xl border border-white/10 p-6 space-y-4 animate-in zoom-in-95 duration-200">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 mb-2">
            <LogOut className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold">Konfirmasi Keluar</h3>
          <p className="text-sm text-muted-foreground">
            Apakah Anda yakin ingin mengakhiri sesi ini? Anda harus login kembali untuk mengakses dashboard.
          </p>
        </div>
        <div className="flex items-center gap-3 pt-2">
          <Button 
            variant="outline" 
            className="flex-1 rounded-xl hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 border-slate-200 dark:border-slate-800 cursor-pointer"
            onClick={onClose}
          >
            Batal
          </Button>
          <Button 
            variant="destructive" 
            className="flex-1 rounded-xl bg-red-600 hover:bg-red-700 cursor-pointer"
            onClick={onConfirm}
          >
            Ya, Keluar
          </Button>
        </div>
      </div>
    </div>
  );
}

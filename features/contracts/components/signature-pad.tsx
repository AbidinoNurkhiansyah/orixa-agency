'use client';

import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Button } from '@/components/ui/button';
import { PenTool, Trash2, Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface SignaturePadProps {
  onSign: (base64Image: string) => Promise<void>;
  title?: string;
}

export function SignaturePad({ onSign, title = "Tanda Tangan Digital" }: SignaturePadProps) {
  const padRef = useRef<SignatureCanvas>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);

  const handleClear = () => {
    padRef.current?.clear();
    setIsEmpty(true);
  };

  const handleEnd = () => {
    setIsEmpty(padRef.current?.isEmpty() ?? true);
  };

  const handleSubmit = async () => {
    if (padRef.current?.isEmpty()) {
      toast.error('Tanda tangan tidak boleh kosong.');
      return;
    }

    try {
      setIsSubmitting(true);
      // Generate standard PNG base64 string
      const base64Image = padRef.current?.getCanvas().toDataURL('image/png');
      if (base64Image) {
        await onSign(base64Image);
      }
    } catch (error) {
      console.error(error);
      toast.error('Gagal mengirimkan tanda tangan.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
          <PenTool className="w-4 h-4 text-primary" /> {title}
        </h3>
        <span className="text-xs text-muted-foreground">Area gambar interaktif</span>
      </div>

      <div className="relative border-2 border-dashed border-primary/20 rounded-xl bg-muted/20 overflow-hidden transition-all hover:bg-muted/30 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 group">
        <SignatureCanvas 
          ref={padRef}
          onEnd={handleEnd}
          penColor="black"
          canvasProps={{
            className: "w-full h-48 cursor-crosshair sm:h-64",
            style: { width: '100%', touchAction: 'none' } 
          }}
        />
        
        {isEmpty && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover:opacity-30 transition-opacity">
            <span className="text-sm font-medium text-muted-foreground select-none">
              Goreskan tanda tangan di sini
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-2">
        <Button 
          type="button" 
          variant="outline" 
          onClick={handleClear}
          disabled={isSubmitting || isEmpty}
          className="text-muted-foreground hover:text-destructive w-full sm:w-auto"
        >
          <Trash2 className="w-4 h-4 mr-2" /> Hapus Coretan
        </Button>
        <Button 
          type="button" 
          onClick={handleSubmit} 
          disabled={isSubmitting || isEmpty}
          className="bg-primary shadow-md shadow-primary/20 w-full sm:w-auto"
        >
          {isSubmitting ? (
            <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Memproses...</>
          ) : (
            <><Check className="w-4 h-4 mr-2" /> Terapkan & Setujui</>
          )}
        </Button>
      </div>
    </div>
  );
}

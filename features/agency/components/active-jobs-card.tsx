import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function ActiveJobsCard() {
  return (
    <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Job Aktif Terkini</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-xl shadow-lg">
                  {i === 1 ? '🎬' : i === 2 ? '📸' : '📱'}
                </div>
                <div>
                  <h3 className="font-semibold">Kampanye Video Produk #{1024 + i}</h3>
                  <p className="text-sm text-slate-500">Talent: Creative Studio X</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge variant="outline" className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                  RUNNING
                </Badge>
                <div className="text-xs text-slate-500">Update 2 jam yang lalu</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// 'use client';

// import * as React from 'react';
// import { useSession, signOut } from 'next-auth/react';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogTitle,
// } from '@/components/ui/alert-dialog';
// import { Timer, LogOut, ShieldAlert } from 'lucide-react';

// const IDLE_THRESHOLD = 20000; // 20 seconds of inactivity before showing popup
// const WARNING_DURATION = 20; // 20 seconds countdown in popup

// export function SessionTimeout() {
//   const { data: session } = useSession();
//   const [isWarningOpen, setIsWarningOpen] = React.useState(false);
//   const [countdown, setCountdown] = React.useState(WARNING_DURATION);
//   const idleTimerRef = React.useRef<NodeJS.Timeout | null>(null);
//   const countdownTimerRef = React.useRef<NodeJS.Timeout | null>(null);

//   const handleLogout = React.useCallback(() => {
//     signOut({ callbackUrl: '/auth/client' });
//   }, []);

//   const resetIdleTimer = React.useCallback(() => {
//     if (isWarningOpen) return;

//     if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

//     idleTimerRef.current = setTimeout(() => {
//       setIsWarningOpen(true);
//       setCountdown(WARNING_DURATION);
//     }, IDLE_THRESHOLD);
//   }, [isWarningOpen]);

//   // Activity listeners
//   React.useEffect(() => {
//     if (!session) return;

//     const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    
//     const activityHandler = () => resetIdleTimer();

//     events.forEach(event => {
//       window.addEventListener(event, activityHandler);
//     });

//     // Initial timer start
//     resetIdleTimer();

//     return () => {
//       events.forEach(event => {
//         window.removeEventListener(event, activityHandler);
//       });
//       if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
//     };
//   }, [session, resetIdleTimer]);

//   // Countdown logic when warning is open
//   React.useEffect(() => {
//     if (isWarningOpen && countdown > 0) {
//       countdownTimerRef.current = setTimeout(() => {
//         setCountdown(prev => prev - 1);
//       }, 1000);
//     } else if (isWarningOpen && countdown === 0) {
//       handleLogout();
//     }

//     return () => {
//       if (countdownTimerRef.current) clearTimeout(countdownTimerRef.current);
//     };
//   }, [isWarningOpen, countdown, handleLogout]);

//   const stayLoggedIn = () => {
//     setIsWarningOpen(false);
//     resetIdleTimer();
//   };

//   if (!session) return null;

//   const progressValue = (countdown / WARNING_DURATION) * 100;

//   return (
//     <AlertDialog open={isWarningOpen} onOpenChange={setIsWarningOpen}>
//       <AlertDialogContent className="sm:max-w-[420px] rounded-[32px] border-none shadow-2xl bg-white dark:bg-[#0f1117] p-0 overflow-hidden">
//         <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100 dark:bg-white/5">
//            <div 
//              className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-1000 ease-linear"
//              style={{ width: `${progressValue}%` }}
//            />
//         </div>
        
//         <div className="p-8">
//           <div className="flex flex-col items-center text-center mb-8">
//             <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center mb-4">
//               <ShieldAlert className="w-8 h-8 text-primary shadow-sm" />
//             </div>
//             <AlertDialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
//               Sesi Hampir Berakhir
//             </AlertDialogTitle>
//             <AlertDialogDescription className="text-slate-500 dark:text-slate-400 font-medium px-4">
//               Anda tidak beraktivitas. Demi keamanan, sesi Anda akan segera ditutup.
//             </AlertDialogDescription>
//           </div>

//           <div className="bg-slate-50 dark:bg-white/5 rounded-[24px] p-6 mb-8 text-center border border-slate-100 dark:border-white/5">
//             <div className="flex flex-col items-center gap-1">
//               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Logout Otomatis Dalam</span>
//               <div className="flex items-baseline gap-1.5">
//                 <span className="text-6xl font-black text-slate-900 dark:text-white tabular-nums tracking-tighter">
//                   {countdown}
//                 </span>
//                 <span className="text-sm font-bold text-slate-400">detik</span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-3">
//             <button
//               onClick={stayLoggedIn}
//               className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer"
//             >
//               Lanjutkan Sesi
//             </button>
//             <button
//               onClick={handleLogout}
//               className="w-full h-12 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
//             >
//               <LogOut className="w-4 h-4" /> Keluar Sekarang
//             </button>
//           </div>
//         </div>
//       </AlertDialogContent>
//     </AlertDialog>
//   );
// }

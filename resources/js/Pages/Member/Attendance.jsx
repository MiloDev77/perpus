import MemberLayout from '@/Layouts/MemberLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState, useRef, useCallback, useEffect } from 'react';

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    approved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    declined: 'bg-red-500/15 text-red-400 border-red-500/20',
};

const statusLabels = {
    pending: 'Menunggu Verifikasi',
    approved: 'Disetujui',
    declined: 'Ditolak',
};

export default function Attendance({ attendances, todayAttendance }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [cameraReady, setCameraReady] = useState(false);
    const [capturedPhoto, setCapturedPhoto] = useState(null);
    const [location, setLocation] = useState({ latitude: null, longitude: null });
    const [locationError, setLocationError] = useState('');
    const [cameraError, setCameraError] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        photo: '',
        latitude: '',
        longitude: '',
    });

    // Start camera
    const startCamera = useCallback(async () => {
        try {
            setCameraError('');
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
                audio: false,
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
                videoRef.current.onloadedmetadata = () => setCameraReady(true);
            }
        } catch (err) {
            setCameraError('Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.');
        }
    }, []);

    // Get location
    const getLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation tidak didukung browser ini.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                setLocation({ latitude: lat, longitude: lng });
                setData(prev => ({ ...prev, latitude: lat, longitude: lng }));
                setLocationError('');
            },
            (err) => {
                setLocationError('Tidak dapat mendapatkan lokasi. Pastikan izin lokasi diberikan.');
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }, []);

    // Capture photo
    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const canvas = canvasRef.current;
            const video = videoRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            setCapturedPhoto(dataUrl);
            setData('photo', dataUrl);
        }
    };

    // Retake
    const retake = () => {
        setCapturedPhoto(null);
        setData('photo', '');
    };

    // Submit
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('member.attendance.store'), {
            preserveScroll: true,
            onSuccess: () => {
                setCapturedPhoto(null);
                stopCamera();
            },
        });
    };

    // Stop camera on unmount
    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(t => t.stop());
            setStream(null);
            setCameraReady(false);
        }
    };

    useEffect(() => { return () => stopCamera(); }, [stream]);

    const alreadyAttended = !!todayAttendance;

    return (
        <MemberLayout title="Presensi">
            <Head title="Presensi" />

            <div className="max-w-2xl mx-auto space-y-6">
                {/* Today's status */}
                {todayAttendance && (
                    <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl border ${statusColors[todayAttendance.status]}`}>
                        <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d={todayAttendance.status === 'approved' ? "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" : todayAttendance.status === 'pending' ? "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" : "M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"} />
                        </svg>
                        <div>
                            <p className="font-semibold text-sm">Presensi hari ini: {statusLabels[todayAttendance.status]}</p>
                            <p className="text-xs opacity-70">Dikirim pada {new Date(todayAttendance.created_at).toLocaleTimeString('id-ID')}</p>
                        </div>
                    </div>
                )}

                {/* Camera Section */}
                {!alreadyAttended && (
                    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                        <div className="p-6">
                            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" /></svg>
                                Foto Selfie
                            </h3>

                            {/* Camera / Preview */}
                            <div className="aspect-video bg-slate-800 rounded-xl overflow-hidden relative mb-4">
                                {capturedPhoto ? (
                                    <img src={capturedPhoto} alt="Captured" className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${!cameraReady ? 'hidden' : ''}`} />
                                        {!cameraReady && (
                                            <div className="flex flex-col items-center justify-center h-full">
                                                {cameraError ? (
                                                    <p className="text-red-400 text-sm text-center px-4">{cameraError}</p>
                                                ) : (
                                                    <>
                                                        <svg className="w-12 h-12 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /></svg>
                                                        <p className="text-slate-500 text-sm">Klik tombol di bawah untuk membuka kamera</p>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                                <canvas ref={canvasRef} className="hidden" />
                            </div>

                            {/* Camera controls */}
                            <div className="flex gap-3">
                                {!cameraReady && !capturedPhoto && (
                                    <button type="button" onClick={startCamera} className="flex-1 py-3 bg-violet-500/20 text-violet-400 rounded-xl font-medium text-sm hover:bg-violet-500/30 transition-all flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /></svg>
                                        Buka Kamera
                                    </button>
                                )}
                                {cameraReady && !capturedPhoto && (
                                    <button type="button" onClick={capturePhoto} className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-medium text-sm shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175" /></svg>
                                        📸 Ambil Foto
                                    </button>
                                )}
                                {capturedPhoto && (
                                    <button type="button" onClick={retake} className="flex-1 py-3 bg-white/[0.06] text-slate-300 rounded-xl font-medium text-sm hover:bg-white/[0.1] transition-all">
                                        Ulangi
                                    </button>
                                )}
                            </div>
                            {errors.photo && <p className="text-red-400 text-xs mt-2">{errors.photo}</p>}
                        </div>

                        {/* Location */}
                        <div className="p-6 border-t border-white/[0.06]">
                            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                Lokasi
                            </h3>

                            {location.latitude ? (
                                <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                                    <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                    <div>
                                        <p className="text-emerald-400 text-sm font-medium">Lokasi didapatkan</p>
                                        <p className="text-emerald-400/60 text-xs font-mono">{location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}</p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <button type="button" onClick={getLocation} className="w-full py-3 bg-emerald-500/15 text-emerald-400 rounded-xl font-medium text-sm hover:bg-emerald-500/25 transition-all flex items-center justify-center gap-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        Dapatkan Lokasi
                                    </button>
                                    {locationError && <p className="text-red-400 text-xs mt-2">{locationError}</p>}
                                </>
                            )}
                            {errors.latitude && <p className="text-red-400 text-xs mt-2">{errors.latitude}</p>}
                        </div>

                        {/* Submit */}
                        <div className="p-6 border-t border-white/[0.06]">
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={processing || !capturedPhoto || !location.latitude}
                                className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-purple-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                {processing ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                        Mengirim...
                                    </span>
                                ) : 'Kirim Presensi'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Attendance History */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/[0.06]">
                        <h3 className="text-white font-semibold">Riwayat Presensi</h3>
                    </div>
                    <div className="divide-y divide-white/[0.04]">
                        {attendances.data?.map((att) => (
                            <div key={att.id} className="flex items-center gap-4 px-6 py-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-800 overflow-hidden flex-shrink-0">
                                    <img src={`/storage/${att.photo_path}`} alt="" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-white text-sm">{new Date(att.created_at).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    <p className="text-slate-500 text-xs">{new Date(att.created_at).toLocaleTimeString('id-ID')}</p>
                                </div>
                                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[att.status]}`}>
                                    {statusLabels[att.status]}
                                </span>
                            </div>
                        ))}
                        {attendances.data?.length === 0 && (
                            <div className="px-6 py-8 text-center text-slate-500 text-sm">Belum ada riwayat presensi</div>
                        )}
                    </div>
                </div>
            </div>
        </MemberLayout>
    );
}

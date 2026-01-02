export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-brand-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-stone-500 uppercase tracking-widest text-sm font-bold">Loading Omolola...</p>
            </div>
        </div>
    );
}

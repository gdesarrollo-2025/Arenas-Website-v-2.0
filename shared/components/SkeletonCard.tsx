export default function SkeletonCard({ className = "" }: { className?: string }) {
    /* place-self-center w-full h-full rounded-xl shadow-lg/40 bg-secondary/10 animate-pulse ${className} */
    return <div className="place-self-center w-full h-full rounded-xl shadow-lg/40  animate-pulse border-2 ">
        {/* imagen */}
        <div className="aspect-4/3"/>
        {/* data */}
        <div className="flex flex-1 flex-col px-3 pb-4 pt-3">
            <div className="w-24 h-2.5 bg-neutral-400"/>
            <div className="mt-1 w-30 h-2.5 bg-neutral-500"/>
            <div className="w-full h-3 bg-neutral-600"/>
            <div>
                <div className="w-1/2 h-4.5 bg-neutral-700 "/>
                <div className="w-1/2 h-4.5 bg-neutral-700 "/>
            </div>
            <div>
                <div className="w-1/3 h-2.5 bg-neutral-500"/>
                <div className="w-1/3 h-3 bg-neutral-500"/>
            </div>
            <div className="w-1/3 h"/>
        </div>
    </div>
}
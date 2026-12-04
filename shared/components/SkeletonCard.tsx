type props = {
    destination?: number
    className?: string;
}
export default function SkeletonCard({ destination = 1, className = "" }: props) {
    if (destination == 1) {
        return <div className="relative place-self-center w-full h-full rounded-xl shadow-lg/40  animate-pulse  bg-gray-100 overflow-hidden">
            {/* imagen */}
            <div className="aspect-4/3 bg-gray-200 " />
            {/* data */}
            <div className="flex flex-1 flex-col px-3 pb-4 pt-3 gap-1">
                <div className="rounded-full w-24 h-2.5 bg-gray-200" />
                <div className="rounded-full mt-1 w-30 h-2.5 bg-gray-200" />
                <div className="rounded-full w-full h-3 bg-gray-300" />
                <div className="flex flex-col gap-1">
                    <div className="rounded-full w-1/2 h-4.5 bg-gray-300 " />
                    <div className="rounded-full w-1/2 h-4.5 bg-gray-300 " />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="rounded-full w-1/3 h-2.5 bg-gray-200" />
                    <div className="rounded-full w-1/3 h-3 bg-gray-200" />
                </div>
                <div className="rounded-full mt-auto pt-3 w-1/3 h-2.5 bg-gray-200" />
            </div>
        </div>
    } else {
        return <div className="w-full h-60 md:h-auto aspect-video rounded-xl shadow-lg/40  animate-pulse  bg-gray-200 overflow-hidden flex justify-center items-end p-2 ">
            <div className="flex flex-col gap md:gap-2 w-full md:w-4/5 z-10  p-2 rounded-[14px] bg-gray-100">
                <div className="w-full flex items-center justify-between">
                    <div className="w-full  flex flex-col gap-1 ">
                        <div className="rounded-full  w-2/3 h-4.5 bg-gray-400" />
                        <div className="rounded-full  w-2/3  h-3 bg-gray-300" />
                    </div>
                    <div className="w-full  flex flex-col items-end gap-1">
                        <div className="rounded-full  w-2/3 h-3 bg-gray-300" />
                        <div className="rounded-full  w-2/3 h-4.5 bg-gray-400" />
                        <div className="rounded-full  w-2/3 h-3 bg-gray-300" />
                    </div>
                </div>
                <hr />
                <div className="flex justify-between">
                    <div className="rounded-full  w-1/4 h-3 bg-gray-300" />
                    <div className="rounded-full  w-1/5 h-3 bg-gray-300" />
                </div>
            </div>
        </div>
    }

}
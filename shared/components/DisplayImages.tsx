'use client'
import ReactPannellum from "react-pannellum";
import { useState } from "react";
import { ReactNode } from "react";
import { Dialog, DialogTrigger, DialogContent } from "../ui/dialog";
import Image from "next/image";
import Carrousel from "./Carrousel";

type props = {
    image360?: boolean;
    images: string[];
    children: ReactNode;
    className: string;
}

function Visor360({ src, id }: { src: string, id: number }) {
    return <ReactPannellum key={id} id="visor-360" sceneId="escena" imageSource={src} config={{ autoLoad: true }} style={{ width: "100%", height: "100%" }} />
}

export default function DisplayImages({ image360 = false, images, children, className }: props) {

    const [id, setId] = useState(0);

    return <Dialog >
        <DialogTrigger className={className}>{children}</DialogTrigger>
        <DialogContent className=" flex flex-col gap-0 w-full h-[90svh] min-w-[80dvw] p-8 ">

            <div className="grow rounded-t-[40px] overflow-hidden">
                {image360 ? (
                    <Visor360 src={images[id]} id={id} />
                ) : (
                    <div className="relative w-full h-full">
                        <Image src={images[id]} alt="titulo estandar" fill className="object-cover" />
                        <Image src={images[id]} alt="titulo estandar" fill className="backdrop-blur-sm bg-accent/40 object-contain" />
                    </div>
                )}
            </div>
            <div className="relative w-full  h-1/10">
                <p className="absolute top-10 left-10 text-black text-2xl z-10">Nro de fotos:{images.length}</p>
                <Carrousel className="w-full h-full" slideClassName="w-full h-full" slidesPerView={10} modules={["navigation"]} spaceBetween={0} speed={300} loop navigation >
                    {images.map((i, idx) => (
                        <button key={idx} className={`relative flex items-center w-full h-full ${id == idx ? "border-2 border-primary " : ""} transition-colors duration-150`} onClick={() => setId(idx)}>
                            <Image src={i} alt="titulo estandar" fill className="object-cover" />
                            <div className={`${id == idx ? "bg-accent/40" : "bg-transparent"} w-full h-full z-10 transition-colors duration-150`} />
                        </button>
                    ))}
                </Carrousel>
            </div>
        </DialogContent>
    </Dialog>
}
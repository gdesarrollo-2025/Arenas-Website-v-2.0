import Image from "next/image";
import Link from "next/link";

import { Property } from "../types/Property.type";

import formatPrice from "@/shared/utils/formatPrice";
import FavoriteButton from "./FavoriteButton";
import { Feature } from "./PropertyCardResolver";

type Props = { property: Property; location: string; title: string, hasAdmin: boolean, features: Feature[]  };

export default function PropertyLivingCard({ property, location, title, hasAdmin, features }: Props) {
    
    return (
        <article className="border-2 border-green-500 relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-background shadow-lg/40 transition-shadow hover:shadow-xl/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-offset-2">
            <div className="relative aspect-4/3 w-full bg-neutral-100 ">
                <Image
                    src={property.image}
                    alt={`${title} en ${location}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                {/* Arriba a la izquierda: las fotos del CRM traen el sello de código arriba a la derecha */}
                <div className="absolute w-auto h-auto left-3 bottom-3 z-10 ">
                    <FavoriteButton p={property} />
                </div>
            </div>

            <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                {/* Orden del mockup: código, ubicación, tipo, precio, administración, características */}
                <p className="text-caption text-neutral-400">Cód. {property.code}</p>
                <p className="mt-1 truncate text-caption text-neutral-500">{location}</p>

                {/* Hasta 2 líneas y siempre reserva el alto de 2: "Apartamento en Arriendo" no se corta */}
                <h3 className="line-clamp-2 min-h-[2lh] text-body font-semibold leading-snug">
                    <Link href={`/propiedad/${property.code}`} className="outline-none after:absolute after:inset-0">
                        {title}
                    </Link>
                </h3>

                {/* Único elemento en negrita fuerte. Usa el campo numérico del precio (price_format no trae "$") */}
                <div>
                    <p className=" text-heading-sm font-bold tabular-nums">{formatPrice(Number(property.price_format[0]))} </p>
                    <p className={property.price_format.length > 1 ? " text-heading-sm font-bold tabular-nums": " text-heading-sm font-bold tabular-nums invisible" } aria-hidden={property.price_format.length < 1}>{formatPrice(Number(property.price_format[1]))}</p>
                </div>

                {/* Siempre se renderiza: si no hay administración queda invisible pero conserva su alto */}
                <div className={hasAdmin ? "" : "invisible"} aria-hidden={!hasAdmin}>
                    <p className="text-caption text-neutral-500">Administración</p>
                    <p className="text-body tabular-nums">{hasAdmin ? formatPrice(Number(property.administration)) : "—"}</p>
                </div>

                {/* mt-auto: las características quedan a la misma altura en todas las cards */}
                <ul className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-caption">
                    {features.map(({ icon: Icon, display, label }) => (
                        <li key={label} className="flex items-center gap-1">
                            <Icon aria-hidden className="shrink-0 text-neutral-400" />
                            <span className="tabular-nums text-primary">{display}</span>
                            <span className="sr-only">{label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

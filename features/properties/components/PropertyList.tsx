import Pagination from "@/shared/components/Pagination";
import { getPropertiesAll } from "../services/properties.service";
import { SearchPropertyQuery } from "../types/ProperyQuery.type";
import PropertyCardResolver from "./PropertyCardResolver";
import { Suspense } from "react";
import SkeletonCard from "@/shared/components/SkeletonCard";

const gridClass = (destination?: number) => `grid w-full gap-y-5 gap-x-10 justify-items-center ${destination == 2 ? "lg:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-4"
  }`;

const PAGE_SIZE = 12;

async function Properties({ query }: { query: SearchPropertyQuery }) {
  const data = await getPropertiesAll(query, PAGE_SIZE);

  if (data.total === 0) {
    return <h2 className="w-full">No logramos encontrar inmuebles que se adapten con lo que buscas</h2>;
  }

  return (
    <div className="flex flex-col gap-5 w-full">
      <h2 className="text-center w-full h-7">
        Estas son <span className="font-semibold text-accent">{data.total}</span> propiedades que mejor coinciden con lo que buscas.
      </h2>
      <div className={gridClass(query.destination)}>
        {data.properties.map((p) => (
          <PropertyCardResolver key={p.id} property={p} view={query.destination == 2 ? "comercio" : "vivienda"} />
        ))}
      </div>
      <Pagination current={Number(query.page)} total={Number(data.last_page)} />
    </div>
  );
}

function PropertiesSkeleton({ destination }: { destination?: number }) {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="h-7 w-2/3 mx-auto rounded bg-gray-200 animate-pulse" />
      <div className={gridClass(destination)}>
        {Array.from({ length: PAGE_SIZE }).map((_, i) => (
          <SkeletonCard key={i} destination={destination} className="border-2" />
        ))}
      </div>
      <div className="h-10 w-80 mx-auto rounded bg-gray-100 animate-pulse" />
    </div>
  );
}

export default function PropertyList({ query }: { query: SearchPropertyQuery }) {
  console.log(query.destination)
  return (
    <PropertiesSkeleton destination={query.destination} />
  );
}

/* <Suspense fallback={<PropertiesSkeleton destination={query.destination} />}>
      <Properties query={query} />
    </Suspense> */
"use client";

import dynamic from "next/dynamic";

/** The restaurant's own map, loaded in the browser only. */
export const PlaceMap = dynamic(() => import("@/components/restaurants/restaurant-map"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-mist-100" /> });

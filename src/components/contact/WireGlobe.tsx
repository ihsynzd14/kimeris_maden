"use client";

import { useEffect, useRef, useState } from "react";
import {
  geoDistance,
  geoGraticule,
  geoOrthographic,
  geoPath,
  type GeoPermissibleObjects,
} from "d3-geo";
import { cn } from "@/lib/utils";

const ISTANBUL: [number, number] = [28.9784, 41.0082];
const VIEW_ANGLE = 258;

export default function WireGlobe({ className }: { className?: string }) {
  const [land, setLand] = useState<GeoPermissibleObjects | null>(null);
  const [countries, setCountries] = useState<GeoPermissibleObjects | null>(
    null,
  );
  const svgRef = useRef<SVGSVGElement>(null);
  const landRef = useRef<SVGPathElement>(null);
  const bordersRef = useRef<SVGPathElement>(null);
  const graticuleRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const markerRingRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch("/data/world-land-110m.geojson").then((response) => response.json()),
      fetch("/data/world-countries-110m.geojson").then((response) =>
        response.json(),
      ),
    ])
      .then(([landData, countryData]) => {
        if (cancelled) return;
        setLand(landData as GeoPermissibleObjects);
        setCountries(countryData as GeoPermissibleObjects);
      })
      .catch(() => {
        // The globe stays as an empty sphere if the assets cannot load.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!land) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const projection = geoOrthographic()
      .scale(VIEW_ANGLE)
      .translate([300, 300])
      .clipAngle(90)
      .precision(0.3);

    const path = geoPath(projection);
    const graticule = geoGraticule().step([15, 15])();

    let frame = 0;
    let visible = true;
    let lastPaint = 0;

    const draw = (time: number) => {
      const rotation = reducedMotion ? 18 : (time * 0.005) % 360;

      projection.rotate([rotation, -16]);

      landRef.current?.setAttribute("d", path(land) ?? "");
      bordersRef.current?.setAttribute(
        "d",
        countries ? (path(countries) ?? "") : "",
      );
      graticuleRef.current?.setAttribute("d", path(graticule) ?? "");

      const marker = markerRef.current;
      const ring = markerRingRef.current;
      const point = projection(ISTANBUL);
      const center = projection.rotate();
      const front =
        geoDistance(ISTANBUL, [-center[0], -center[1]]) < Math.PI / 2;

      if (marker && point && front) {
        marker.style.display = "";
        marker.setAttribute("transform", `translate(${point[0]} ${point[1]})`);

        if (ring) {
          const pulse = reducedMotion ? 0.4 : (Math.sin(time / 780) + 1) / 2;
          ring.setAttribute("r", String(7 + pulse * 6));
          ring.setAttribute("opacity", String(0.2 + pulse * 0.28));
        }
      } else if (marker) {
        marker.style.display = "none";
      }
    };

    const tick = (time: number) => {
      frame = window.requestAnimationFrame(tick);

      if (!visible || reducedMotion) return;
      if (time - lastPaint < 32) return;

      lastPaint = time;
      draw(time);
    };

    draw(performance.now());

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) draw(performance.now());
      },
      { threshold: 0.1 },
    );

    if (svgRef.current) intersectionObserver.observe(svgRef.current);
    if (!reducedMotion) frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      intersectionObserver.disconnect();
    };
  }, [land, countries]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 600 600"
      aria-hidden="true"
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <radialGradient id="wire-globe-shade" cx="44%" cy="38%" r="68%">
          <stop offset="0%" stopColor="rgba(150,79,76,0.08)" />
          <stop offset="62%" stopColor="rgba(150,79,76,0.02)" />
          <stop offset="100%" stopColor="rgba(32,26,24,0.035)" />
        </radialGradient>
      </defs>

      <circle
        cx="300"
        cy="300"
        r={VIEW_ANGLE}
        fill="url(#wire-globe-shade)"
        stroke="rgba(32,26,24,0.18)"
        strokeWidth="1.1"
      />

      <circle
        cx="300"
        cy="300"
        r={VIEW_ANGLE + 18}
        fill="none"
        stroke="rgba(150,79,76,0.2)"
        strokeWidth="0.8"
        strokeDasharray="1 9"
        strokeLinecap="round"
      />

      <path
        ref={landRef}
        fill="rgba(150,79,76,0.14)"
        stroke="rgba(126,66,63,0.7)"
        strokeWidth="0.85"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      <path
        ref={bordersRef}
        fill="none"
        stroke="rgba(126,66,63,0.34)"
        strokeWidth="0.55"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      <path
        ref={graticuleRef}
        fill="none"
        stroke="rgba(32,26,24,0.15)"
        strokeWidth="0.55"
        strokeDasharray="1 5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />

      <g ref={markerRef} style={{ display: "none" }}>
        <circle
          ref={markerRingRef}
          r="8"
          fill="none"
          stroke="rgba(200,127,123,0.5)"
          strokeWidth="1"
        />
        <circle r="3" fill="rgba(150,79,76,0.95)" />
      </g>
    </svg>
  );
}

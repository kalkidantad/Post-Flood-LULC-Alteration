"use client";

import MapView from "./MapView";
import SwipeMapView from "./SwipeMapView";
import type {
  ChangeStats,
  DashboardConfig,
  LimeLocalExplanation,
  MapLayerId,
  MapViewMode,
} from "@/lib/types";

interface MapPanelProps {
  mode: MapViewMode;
  config: DashboardConfig;
  stats: ChangeStats;
  limeSamples: LimeLocalExplanation[];
  layerVisible: Record<MapLayerId, boolean>;
  onLayerVisibleChange: (layers: Record<MapLayerId, boolean>) => void;
  onPixelInspect: (lat: number, lng: number) => void;
  inspectMarker: [number, number] | null;
  showLimeSamples: boolean;
  onToggleLimeSamples: () => void;
}

/** Single entry for Leaflet — avoids duplicate dynamic chunks in dev (webpack HMR). */
export default function MapPanel({
  mode,
  config,
  stats,
  limeSamples,
  layerVisible,
  onLayerVisibleChange,
  onPixelInspect,
  inspectMarker,
  showLimeSamples,
  onToggleLimeSamples,
}: MapPanelProps) {
  if (mode === "swipe") {
    return (
      <SwipeMapView
        config={config}
        stats={stats}
        onPixelInspect={onPixelInspect}
        inspectMarker={inspectMarker}
      />
    );
  }

  return (
    <MapView
      config={config}
      stats={stats}
      limeSamples={limeSamples}
      layerVisible={layerVisible}
      onLayerVisibleChange={onLayerVisibleChange}
      onPixelInspect={onPixelInspect}
      inspectMarker={inspectMarker}
      showLimeSamples={showLimeSamples}
      onToggleLimeSamples={onToggleLimeSamples}
    />
  );
}
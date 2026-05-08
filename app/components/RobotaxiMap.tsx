"use client";

import maplibregl, { GeoJSONSource, Map as MapLibreMap, Marker } from "maplibre-gl";
import type { FeatureCollection } from "geojson";
import { useEffect, useRef } from "react";

type ScenarioKey = "default" | "routineDropoff" | "riskDropoff" | "meeting" | "kids" | "trunk";

type RobotaxiMapProps = {
  scenario: ScenarioKey;
  navigationIntent: string;
  dropoffSubmitted: boolean;
};

type PointKey = "current" | "ego";
type LngLat = [number, number];

const points: Record<PointKey, LngLat> = {
  ego: [121.31682, 31.19538],
  current: [121.32062, 31.19578]
};

const demoDestinations = {
  compoundEastGate: [121.32322, 31.19508],
  officeBuildingB: [121.31958, 31.19945],
  mallSouthEntrance: [121.32245, 31.1977],
  metroExit2: [121.3217, 31.1949],
  parkingEntrance: [121.31722, 31.19415],
  southPlaza: [121.31675, 31.19805],
  coveredWalkway: [121.32218, 31.19834],
  openCurb: [121.32115, 31.19755]
} satisfies Record<string, LngLat>;

const scenarioCarPoints: Record<ScenarioKey, LngLat> = {
  default: points.ego,
  routineDropoff: points.current,
  riskDropoff: [121.31875, 31.19545],
  meeting: [121.31785, 31.19548],
  kids: [121.31755, 31.19545],
  trunk: [121.31965, 31.19562]
};

function getCarPoint(scenario: ScenarioKey, navigationIntent: string, dropoffSubmitted: boolean): LngLat {
  if (dropoffSubmitted && navigationIntent === "平台推荐点下车") return points.current;
  if (scenario === "routineDropoff" && navigationIntent) {
    return dropoffSubmitted ? getRoutineTargetPoint(navigationIntent) : points.current;
  }
  if (scenario === "riskDropoff" && navigationIntent) {
    return dropoffSubmitted ? [121.3201, 31.19655] : [121.31875, 31.19545];
  }
  return scenarioCarPoints[scenario];
}

function getTargetPoint(scenario: ScenarioKey, navigationIntent: string, dropoffSubmitted: boolean): LngLat {
  if (scenario === "routineDropoff" && navigationIntent) return getRoutineTargetPoint(navigationIntent);
  if (scenario === "riskDropoff" && navigationIntent) return [121.3201, 31.19655];
  return getCarPoint(scenario, navigationIntent, dropoffSubmitted);
}

function getRoutineTargetPoint(navigationIntent: string): LngLat {
  if (/小区|东门/.test(navigationIntent)) return demoDestinations.compoundEastGate;
  if (/写字楼|B 座|B座|大楼/.test(navigationIntent)) return demoDestinations.officeBuildingB;
  if (/商场|南入口/.test(navigationIntent)) return demoDestinations.mallSouthEntrance;
  if (/地铁|2 号口|2号口/.test(navigationIntent)) return demoDestinations.metroExit2;
  if (/P 入口|P入口|停车/.test(navigationIntent)) return demoDestinations.parkingEntrance;
  if (/南广场|广场/.test(navigationIntent)) return demoDestinations.southPlaza;
  if (/雨棚|连廊/.test(navigationIntent)) return demoDestinations.coveredWalkway;
  return demoDestinations.openCurb;
}

const baseStyle = {
  version: 8,
  sources: {},
  layers: [
    {
      id: "background",
      type: "background",
      paint: {
        "background-color": "#f6f9fc"
      }
    }
  ]
} as maplibregl.StyleSpecification;

const roads: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { kind: "main" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3153, 31.19455],
          [121.3249, 31.19578]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "cross" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3189, 31.1925],
          [121.32055, 31.2007]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "service" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3161, 31.1985],
          [121.3232, 31.19848]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "service" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.31625, 31.19685],
          [121.3229, 31.19702]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "minor" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3168, 31.19352],
          [121.31825, 31.19985]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "minor" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.32282, 31.19395],
          [121.32335, 31.19925]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "minor" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.31562, 31.19972],
          [121.32372, 31.20002]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "curb" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3198, 31.19535],
          [121.32285, 31.1959]
        ]
      }
    }
  ]
};

const pedestrianWays: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { kind: "walkway" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.32062, 31.19578],
          [121.32115, 31.19658],
          [121.32245, 31.1977]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "walkway" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.31892, 31.19522],
          [121.31948, 31.19555],
          [121.32012, 31.19632]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "walkway" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.32195, 31.19812],
          [121.32245, 31.1977],
          [121.323, 31.19728]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "fence" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.31965, 31.19536],
          [121.32108, 31.19556]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "canopy" },
      geometry: {
        type: "LineString",
        coordinates: [
          [121.3216, 31.19802],
          [121.32264, 31.19823]
        ]
      }
    }
  ]
};

const landuse: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { kind: "plaza" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31535, 31.19725],
            [121.31852, 31.19725],
            [121.31852, 31.19878],
            [121.31535, 31.19878],
            [121.31535, 31.19725]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "green" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.32075, 31.19635],
            [121.32242, 31.19635],
            [121.32242, 31.19718],
            [121.32075, 31.19718],
            [121.32075, 31.19635]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "parking" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31608, 31.19378],
            [121.31848, 31.19378],
            [121.31848, 31.19462],
            [121.31608, 31.19462],
            [121.31608, 31.19378]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { kind: "pickup" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31982, 31.19538],
            [121.3212, 31.19538],
            [121.3212, 31.19578],
            [121.31982, 31.19578],
            [121.31982, 31.19538]
          ]
        ]
      }
    }
  ]
};

const buildings: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "虹桥天地" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.3211, 31.1981],
            [121.32315, 31.1981],
            [121.32315, 31.19942],
            [121.3211, 31.19942],
            [121.3211, 31.1981]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "写字楼 B 座" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31865, 31.1989],
            [121.3204, 31.1989],
            [121.3204, 31.20005],
            [121.31865, 31.20005],
            [121.31865, 31.1989]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "小区东门" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.32242, 31.19438],
            [121.32435, 31.19438],
            [121.32435, 31.19545],
            [121.32242, 31.19545],
            [121.32242, 31.19438]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "南广场" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31572, 31.19762],
            [121.31815, 31.19762],
            [121.31815, 31.19842],
            [121.31572, 31.19842],
            [121.31572, 31.19762]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "商业裙楼" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.32118, 31.19672],
            [121.32324, 31.19672],
            [121.32324, 31.19772],
            [121.32118, 31.19772],
            [121.32118, 31.19672]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "连廊" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.31812, 31.1978],
            [121.32152, 31.1978],
            [121.32152, 31.19808],
            [121.31812, 31.19808],
            [121.31812, 31.1978]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "社区服务中心" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.32228, 31.19382],
            [121.32412, 31.19382],
            [121.32412, 31.19432],
            [121.32228, 31.19432],
            [121.32228, 31.19382]
          ]
        ]
      }
    }
  ]
};

const riskZones: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { risk: "water" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [121.32072, 31.19538],
            [121.32128, 31.19542],
            [121.32124, 31.19575],
            [121.32068, 31.1957],
            [121.32072, 31.19538]
          ]
        ]
      }
    }
  ]
};

const emptyCollection: FeatureCollection = { type: "FeatureCollection", features: [] };

function buildRoute(scenario: ScenarioKey, navigationIntent: string, dropoffSubmitted = false): FeatureCollection {
  const isRoutine = scenario === "routineDropoff";
  const targetPoint = getTargetPoint(scenario, navigationIntent, dropoffSubmitted);

  if (isRoutine && navigationIntent) {
    return {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: [points.current, [121.32085, 31.1965], targetPoint]
          }
        }
      ]
    };
  }

  if (scenario === "riskDropoff" && navigationIntent) {
    return {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: [points.ego, [121.31875, 31.19545], targetPoint]
          }
        }
      ]
    };
  }

  return {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates: [points.ego, [121.3187, 31.19552], points.current] }
      }
    ]
  };
}

function createLabelElement(className: string, label: string, caption?: string) {
  const element = document.createElement("div");
  element.className = className;
  element.textContent = label;
  if (caption) {
    const small = document.createElement("small");
    small.textContent = caption;
    element.appendChild(small);
  }
  return element;
}

export function RobotaxiMap({ scenario, navigationIntent, dropoffSubmitted }: RobotaxiMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: baseStyle,
      center: [121.32112, 31.19702],
      zoom: 15.72,
      bearing: -10,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false
    });

    map.scrollZoom.disable();
    map.doubleClickZoom.disable();
    map.touchZoomRotate.disableRotation();
    mapRef.current = map;

    map.on("load", () => {
      map.addSource("landuse", { type: "geojson", data: landuse });
      map.addSource("buildings", { type: "geojson", data: buildings });
      map.addSource("roads", { type: "geojson", data: roads });
      map.addSource("pedestrian", { type: "geojson", data: pedestrianWays });
      map.addSource("route", { type: "geojson", data: buildRoute("default", "") });
      map.addSource("risks", { type: "geojson", data: emptyCollection });

      map.addLayer({
        id: "landuse-fill",
        type: "fill",
        source: "landuse",
        paint: {
          "fill-color": [
            "match",
            ["get", "kind"],
            "plaza",
            "#eef3f8",
            "green",
            "#e7f6ed",
            "parking",
            "#eef1f5",
            "pickup",
            "#fff3de",
            "#eef3f8"
          ],
          "fill-opacity": 0.92
        }
      });
      map.addLayer({
        id: "landuse-line",
        type: "line",
        source: "landuse",
        paint: {
          "line-color": [
            "match",
            ["get", "kind"],
            "green",
            "#badfca",
            "pickup",
            "#ffc857",
            "#d6e1ee"
          ],
          "line-width": 1
        }
      });
      map.addLayer({
        id: "buildings-fill",
        type: "fill",
        source: "buildings",
        paint: {
          "fill-color": "#e8eef5",
          "fill-opacity": 0.9
        }
      });
      map.addLayer({
        id: "buildings-line",
        type: "line",
        source: "buildings",
        paint: {
          "line-color": "#c9d6e5",
          "line-width": 1.2
        }
      });
      map.addLayer({
        id: "roads-casing",
        type: "line",
        source: "roads",
        paint: {
          "line-color": "#ffffff",
          "line-width": ["match", ["get", "kind"], "main", 42, "cross", 34, "service", 24, "minor", 15, 8],
          "line-opacity": 0.92
        }
      });
      map.addLayer({
        id: "roads-fill",
        type: "line",
        source: "roads",
        paint: {
          "line-color": ["match", ["get", "kind"], "curb", "#ffc857", "#dfe8f2"],
          "line-width": ["match", ["get", "kind"], "main", 34, "cross", 26, "service", 16, "minor", 9, 4],
          "line-opacity": 1
        }
      });
      map.addLayer({
        id: "pedestrian-lines",
        type: "line",
        source: "pedestrian",
        layout: {
          "line-cap": "round",
          "line-join": "round"
        },
        paint: {
          "line-color": [
            "match",
            ["get", "kind"],
            "fence",
            "#ff6b6b",
            "canopy",
            "#12b981",
            "#9fb3c8"
          ],
          "line-width": ["match", ["get", "kind"], "fence", 4, "canopy", 7, 3],
          "line-dasharray": ["match", ["get", "kind"], "walkway", ["literal", [1.4, 1.4]], ["literal", [1, 0]]],
          "line-opacity": 0.88
        }
      });
      map.addLayer({
        id: "risk-fill",
        type: "fill",
        source: "risks",
        paint: {
          "fill-color": "#ff6b6b",
          "fill-opacity": 0.18
        }
      });
      map.addLayer({
        id: "risk-line",
        type: "line",
        source: "risks",
        paint: {
          "line-color": "#ff6b6b",
          "line-width": 2,
          "line-opacity": 0.55
        }
      });
      map.addLayer({
        id: "route-shadow",
        type: "line",
        source: "route",
        paint: {
          "line-color": "#0084ff",
          "line-width": 12,
          "line-opacity": 0.14
        }
      });
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: {
          "line-cap": "round",
          "line-join": "round"
        },
        paint: {
          "line-color": "#0084ff",
          "line-width": 6
        }
      });
    });

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    const routeSource = map.getSource("route") as GeoJSONSource | undefined;
    routeSource?.setData(buildRoute(scenario, navigationIntent, dropoffSubmitted));

    const riskSource = map.getSource("risks") as GeoJSONSource | undefined;
    riskSource?.setData(scenario === "riskDropoff" ? riskZones : emptyCollection);
  }, [dropoffSubmitted, navigationIntent, scenario]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    const isRoutine = scenario === "routineDropoff";
    const isRisk = scenario === "riskDropoff";
    const car = new maplibregl.Marker({
      element: createLabelElement("map-car-marker", "R2")
    })
      .setLngLat(getCarPoint(scenario, navigationIntent, dropoffSubmitted))
      .addTo(map);
    markersRef.current.push(car);

    const currentPoint = new maplibregl.Marker({
      element: createLabelElement(
        `map-dropoff-marker active ${isRisk ? "risk" : ""}`,
        isRisk ? "默认点" : "平台点"
      )
    })
      .setLngLat(points.current)
      .addTo(map);
    markersRef.current.push(currentPoint);

    [
      ["商场南入口", [121.32245, 31.1977]],
      ["地铁 2 号口", [121.3217, 31.1949]],
      ["南广场", [121.31675, 31.19805]],
      ["写字楼 B 座", [121.31958, 31.19945]],
      ["小区东门", [121.32322, 31.19508]],
      ["P 入口", [121.31722, 31.19415]],
      ["雨棚连廊", [121.32218, 31.19834]]
    ].forEach(([label, lngLat]) => {
      const marker = new maplibregl.Marker({
        element: createLabelElement("map-poi-marker", label as string)
      })
        .setLngLat(lngLat as LngLat)
        .addTo(map);
      markersRef.current.push(marker);
    });

    if (isRisk) {
      [
        ["路沿积水", [121.32095, 31.19556], "map-risk-label"],
        ["前方干燥路沿", [121.3201, 31.19655], "map-safe-label"]
      ].forEach(([label, lngLat, className]) => {
        const marker = new maplibregl.Marker({
          element: createLabelElement(className as string, label as string)
        })
          .setLngLat(lngLat as LngLat)
          .addTo(map);
        markersRef.current.push(marker);
      });
    }
  }, [dropoffSubmitted, navigationIntent, scenario]);

  const isRoutine = scenario === "routineDropoff";
  const isRisk = scenario === "riskDropoff";

  return (
    <div className="robotaxi-map-shell">
      <div ref={containerRef} className="robotaxi-map" />
      {isRisk && (
        <div className="top-view-card">
          <span>车辆顶视图</span>
          <strong>默认点路沿有积水</strong>
          <div className="curb-diagram">
            <i className="lane" />
            <i className="curb" />
            <i className="water" />
            <i className="door" />
          </div>
        </div>
      )}
      {scenario === "meeting" && (
        <div className="silent-overlay">
          <span>静默模式</span>
          <strong>检测到通话中，已关闭语音播报</strong>
          <p>2 分钟后到达时，仅通过主屏文字提示。</p>
        </div>
      )}
    </div>
  );
}

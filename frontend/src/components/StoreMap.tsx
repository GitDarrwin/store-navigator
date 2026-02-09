import { useEffect, useState } from 'react';
import axios from 'axios';

interface RoutePoint {
  itemName: string;
  position: { x: number; y: number };
  aisle: string;
  order: number;
}

interface Aisle {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface StoreLayout {
  aisles: Aisle[];
  entrance: { x: number; y: number };
  exit: { x: number; y: number };
  width: number;
  height: number;
}

interface StoreMapProps {
  route?: RoutePoint[];
  showLabels?: boolean;
}

function StoreMap({ route = [], showLabels = false }: StoreMapProps) {
  const [layout, setLayout] = useState<StoreLayout | null>(null);

  useEffect(() => {
    fetchLayout();
  }, []);

  const fetchLayout = async () => {
    try {
      const response = await axios.get<StoreLayout>('/api/store/layout');
      setLayout(response.data);
    } catch (err) {
      console.error('Failed to fetch layout');
    }
  };

  if (!layout) {
    return (
      <div className="bg-gray-100 rounded-lg p-8 text-center text-gray-500">
        Loading store layout...
      </div>
    );
  }

  const scale = 0.7;
  const width = layout.width * scale;
  const height = layout.height * scale;

  // Generate path string for route
  const generatePath = () => {
    if (route.length === 0) return '';

    const points = [
      layout.entrance,
      ...route.map((r) => r.position),
      layout.exit,
    ];

    return points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x * scale} ${p.y * scale}`)
      .join(' ');
  };

  return (
    <div className="relative overflow-auto">
      <svg
        width={width}
        height={height}
        className="bg-gray-50 rounded-lg border"
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Store background */}
        <rect
          x="0"
          y="0"
          width={width}
          height={height}
          fill="#f9fafb"
          stroke="#e5e7eb"
          strokeWidth="2"
        />

        {/* Aisles */}
        {layout.aisles.map((aisle, index) => (
          <g key={aisle.id}>
            <rect
              x={aisle.x * scale}
              y={aisle.y * scale}
              width={aisle.width * scale}
              height={aisle.height * scale}
              fill="#dbeafe"
              stroke="#3b82f6"
              strokeWidth="1"
              rx="4"
            />
            {showLabels && (
              <text
                x={(aisle.x + aisle.width / 2) * scale}
                y={(aisle.y + 20) * scale}
                textAnchor="middle"
                fontSize="10"
                fill="#1e40af"
                fontWeight="bold"
              >
                Aisle {index + 1}
              </text>
            )}
          </g>
        ))}

        {/* Route path */}
        {route.length > 0 && (
          <path
            d={generatePath()}
            fill="none"
            stroke="#22c55e"
            strokeWidth="3"
            strokeDasharray="8,4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Route points */}
        {route.map((point, index) => (
          <g key={index}>
            <circle
              cx={point.position.x * scale}
              cy={point.position.y * scale}
              r="12"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
            />
            <text
              x={point.position.x * scale}
              y={point.position.y * scale + 4}
              textAnchor="middle"
              fontSize="10"
              fill="white"
              fontWeight="bold"
            >
              {point.order}
            </text>
            {/* Item label */}
            <text
              x={point.position.x * scale + 18}
              y={point.position.y * scale + 4}
              fontSize="9"
              fill="#374151"
            >
              {point.itemName}
            </text>
          </g>
        ))}

        {/* Entrance */}
        <g>
          <rect
            x={(layout.entrance.x - 30) * scale}
            y={(layout.entrance.y - 10) * scale}
            width={60 * scale}
            height={20 * scale}
            fill="#22c55e"
            rx="4"
          />
          <text
            x={layout.entrance.x * scale}
            y={(layout.entrance.y + 4) * scale}
            textAnchor="middle"
            fontSize="10"
            fill="white"
            fontWeight="bold"
          >
            ENTRANCE
          </text>
        </g>

        {/* Exit */}
        <g>
          <rect
            x={(layout.exit.x - 30) * scale}
            y={(layout.exit.y - 10) * scale}
            width={60 * scale}
            height={20 * scale}
            fill="#ef4444"
            rx="4"
          />
          <text
            x={layout.exit.x * scale}
            y={(layout.exit.y + 4) * scale}
            textAnchor="middle"
            fontSize="10"
            fill="white"
            fontWeight="bold"
          >
            EXIT
          </text>
        </g>
      </svg>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
          <span>Entrance</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
          <span>Exit</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-200 border border-blue-500 rounded mr-2"></div>
          <span>Aisles</span>
        </div>
        {route.length > 0 && (
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
            <span>Items</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default StoreMap;

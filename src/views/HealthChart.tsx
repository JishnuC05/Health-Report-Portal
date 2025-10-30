import { useEffect, useRef } from "react";

interface HealthChartProps {
  title: string;
  data: any[];
  dataKey: string;
  color: string;
  unit: string;
}

export function HealthChart({ title, data, dataKey, color, unit }: HealthChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Filter data that has the specific metric
    const filteredData = data.filter(d => d[dataKey] != null);
    
    if (filteredData.length === 0) return;

    // Get min and max values
    const values = filteredData.map(d => d[dataKey]);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const valueRange = maxValue - minValue || 1;

    // Draw axes
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw grid lines and labels
    ctx.fillStyle = "#6b7280";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    
    const ySteps = 5;
    for (let i = 0; i <= ySteps; i++) {
      const y = padding + (chartHeight / ySteps) * i;
      const value = maxValue - (valueRange / ySteps) * i;
      
      // Grid line
      ctx.strokeStyle = "#f3f4f6";
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
      
      // Label
      ctx.fillText(value.toFixed(1), padding - 5, y + 4);
    }

    // Draw data line
    if (filteredData.length > 1) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();

      filteredData.forEach((point, index) => {
        const x = padding + (chartWidth / (filteredData.length - 1)) * index;
        const y = padding + chartHeight - ((point[dataKey] - minValue) / valueRange) * chartHeight;
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();

      // Draw data points
      ctx.fillStyle = color;
      filteredData.forEach((point, index) => {
        const x = padding + (chartWidth / (filteredData.length - 1)) * index;
        const y = padding + chartHeight - ((point[dataKey] - minValue) / valueRange) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
      });
    }

    // Draw X-axis labels (dates)
    ctx.fillStyle = "#6b7280";
    ctx.textAlign = "center";
    const labelStep = Math.max(1, Math.floor(filteredData.length / 5));
    
    filteredData.forEach((point, index) => {
      if (index % labelStep === 0) {
        const x = padding + (chartWidth / (filteredData.length - 1)) * index;
        const date = new Date(point.date);
        const label = `${date.getMonth() + 1}/${date.getDate()}`;
        ctx.fillText(label, x, height - padding + 20);
      }
    });

  }, [data, dataKey, color]);

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="relative h-64">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}

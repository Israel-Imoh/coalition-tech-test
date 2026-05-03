import { useEffect, useRef } from 'react';
import './BloodPressureChart.css';

const months = ['Oct, 2023', 'Nov, 2023', 'Dec, 2023', 'Jan, 2024', 'Feb, 2024', 'Mar, 2024'];
const systolicData = [120, 118, 155, 160, 148, 160];
const diastolicData = [110, 62, 108, 72, 108, 78];

export default function BloodPressureChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size with DPR for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 20, right: 20, bottom: 40, left: 40 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Y-axis range
    const yMin = 60;
    const yMax = 180;
    const yRange = yMax - yMin;

    // Grid lines
    const gridValues = [60, 80, 100, 120, 140, 160, 180];
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 1;
    ctx.setLineDash([]);

    gridValues.forEach((val) => {
      const y = padding.top + chartHeight - ((val - yMin) / yRange) * chartHeight;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();

      // Y-axis labels
      ctx.fillStyle = '#707070';
      ctx.font = '11px Manrope';
      ctx.textAlign = 'right';
      ctx.fillText(val.toString(), padding.left - 8, y + 4);
    });

    // X-axis labels
    ctx.fillStyle = '#707070';
    ctx.font = '11px Manrope';
    ctx.textAlign = 'center';
    months.forEach((label, i) => {
      const x = padding.left + (i / (months.length - 1)) * chartWidth;
      ctx.fillText(label, x, height - 10);
    });

    // Helper to draw smooth curve
    const drawCurve = (data: number[], color: string) => {
      const points = data.map((val, i) => ({
        x: padding.left + (i / (data.length - 1)) * chartWidth,
        y: padding.top + chartHeight - ((val - yMin) / yRange) * chartHeight,
      }));

      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([]);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Draw smooth bezier curves
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const cpx = (prev.x + curr.x) / 2;
        ctx.bezierCurveTo(cpx, prev.y, cpx, curr.y, curr.x, curr.y);
      }
      ctx.stroke();

      // Draw dots
      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
      });
    };

    drawCurve(systolicData, '#c26eb4');
    drawCurve(diastolicData, '#7e6cab');
  }, []);

  return (
    <div className="bp-chart-container" id="blood-pressure-chart">
      <div className="bp-chart-wrapper">
        <canvas ref={canvasRef} className="bp-chart-canvas" />
      </div>
      <div className="bp-chart-legend">
        <div className="bp-legend-item">
          <div className="bp-legend-dot bp-legend-dot--systolic" />
          <div className="bp-legend-details">
            <span className="bp-legend-label">Systolic</span>
            <span className="bp-legend-value">160</span>
            <div className="bp-legend-status">
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 5L5 1L9 5" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Higher than Average</span>
            </div>
          </div>
        </div>
        <div className="bp-legend-divider" />
        <div className="bp-legend-item">
          <div className="bp-legend-dot bp-legend-dot--diastolic" />
          <div className="bp-legend-details">
            <span className="bp-legend-label">Diastolic</span>
            <span className="bp-legend-value">78</span>
            <div className="bp-legend-status">
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Lower than Average</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

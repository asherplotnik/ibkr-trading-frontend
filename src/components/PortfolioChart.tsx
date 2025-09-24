import React, { useRef, useEffect, useState } from 'react';
import { generateColorPalette } from '../utils/colorCache';
import './PortfolioChart.css';

interface BuyPoint {
  t: number;
  price: number;
  size: number;
}

interface SeriesData {
  [symbol: string]: number[];
}

interface BuyData {
  [symbol: string]: BuyPoint;
}

interface PortfolioChartProps {
  time: number[];
  series: SeriesData;
  buys: BuyData;
  palette?: { [key: string]: string };
  colorKey?: string; // Key to force palette regeneration
}


const PortfolioChart: React.FC<PortfolioChartProps> = ({
  time,
  series,
  buys,
  palette: propPalette,
  colorKey
}) => {
  // Generate dynamic palette based on available symbols with caching
  const symbols = Object.keys(series);
  const [palette, setPalette] = useState(() => propPalette || generateColorPalette(symbols));

  // Regenerate palette when colorKey changes (e.g., when cache is cleared)
  useEffect(() => {
    if (!propPalette) {
      setPalette(generateColorPalette(symbols));
    }
  }, [colorKey, propPalette]); // Removed symbols from dependencies to prevent infinite loop

  // Debug logging (only log when palette actually changes)
  useEffect(() => {
    console.log('🔍 PortfolioChart Debug:');
    console.log('  - Symbols:', symbols);
    console.log('  - Palette:', palette);
    console.log('  - ColorKey:', colorKey);
  }, [palette, colorKey]); // Only log when these actually change
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const lastLoggedPalette = useRef<string>('');
  const weightBySize = true; // Always use size weighting

  const W = 1100;
  const H = 520;
  const pad = { l: 8, r: 8, t: 8, b: 20 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // Compute total line (size-weighted)
  const computeTotalLine = () => {
    const symbols = Object.keys(series);
    const n = time.length;
    const totals = new Array(n).fill(0);
    
    if (weightBySize) {
      for (let i = 0; i < n; i++) {
        let sumVal = 0, sumSize = 0;
        for (const s of symbols) {
          const size = buys[s]?.size ?? 1;
          const price = series[s][i];
          sumVal += price * size;
          sumSize += size;
        }
        totals[i] = sumVal / Math.max(sumSize, 1);
      }
    } else {
      for (let i = 0; i < n; i++) {
        let sum = 0;
        for (const s of symbols) sum += series[s][i];
        totals[i] = sum / symbols.length;
      }
    }
    return totals;
  };

  const getYdomain = () => {
    let lo = +Infinity, hi = -Infinity;
    for (const arr of Object.values(series)) {
      for (const v of arr) { 
        lo = Math.min(lo, v); 
        hi = Math.max(hi, v); 
      }
    }
    const total = computeTotalLine();
    for (const v of total) { 
      lo = Math.min(lo, v); 
      hi = Math.max(hi, v); 
    }
    const span = hi - lo || 1;
    lo -= span * 0.05;
    hi += span * 0.05;
    return [lo, hi];
  };

  const scaleX = (i: number) => {
    return pad.l + (i / (time.length - 1)) * plotW;
  };

  const scaleY = (y: number) => {
    const [lo, hi] = getYdomain();
    return pad.t + (1 - (y - lo) / (hi - lo)) * plotH;
  };

  const unrealizedPct = (symbol: string) => {
    const b = buys[symbol];
    if (!b) return 0;
    const last = series[symbol][series[symbol].length - 1];
    return (last - b.price) / b.price * 100;
  };

  const totalUnrealizedPct = (weighted: boolean) => {
    const syms = Object.keys(series);
    let acc = 0, wsum = 0;
    for (const s of syms) {
      const b = buys[s]; 
      if (!b) continue;
      const pct = unrealizedPct(s);
      const w = weighted ? (b.size ?? 1) * (series[s][series[s].length-1]) : 1;
      acc += pct * w;
      wsum += w;
    }
    return wsum ? acc / wsum : 0;
  };

  const showTooltip = (e: React.MouseEvent, content: string) => {
    if (tooltipRef.current) {
      tooltipRef.current.style.display = 'block';
      tooltipRef.current.innerHTML = content;
      tooltipRef.current.style.left = (e.clientX + 12) + 'px';
      tooltipRef.current.style.top = (e.clientY + 12) + 'px';
    }
  };

  const hideTooltip = () => {
    if (tooltipRef.current) {
      tooltipRef.current.style.display = 'none';
    }
  };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Clear previous content
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    // Background panel
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('x', '0');
    bg.setAttribute('y', '0');
    bg.setAttribute('width', W.toString());
    bg.setAttribute('height', H.toString());
    bg.setAttribute('rx', '16');
    bg.setAttribute('fill', '#0d0f15');
    svg.appendChild(bg);

    // Grid (horizontal)
    const grid = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    grid.setAttribute('class', 'grid');
    const ticks = 6;
    const [yMin, yMax] = getYdomain();
    
    for (let i = 0; i <= ticks; i++) {
      const y = pad.t + (i / ticks) * plotH;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', pad.l.toString());
      line.setAttribute('y1', y.toString());
      line.setAttribute('x2', (W - pad.r).toString());
      line.setAttribute('y2', y.toString());
      line.setAttribute('stroke', '#2a2e39');
      line.setAttribute('stroke-width', '1');
      grid.appendChild(line);

      const val = (yMax - (i / ticks) * (yMax - yMin));
      const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      lbl.setAttribute('x', (pad.l - 2).toString());
      lbl.setAttribute('y', (y + 4).toString());
      lbl.setAttribute('fill', '#8892a6');
      lbl.setAttribute('text-anchor', 'end');
      lbl.setAttribute('font-size', '11');
      lbl.textContent = val.toFixed(0);
      svg.appendChild(lbl);
    }
    svg.appendChild(grid);

    // X-axis labels
    for (let i = 0; i < time.length; i++) {
      const x = scaleX(i);
      const lbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      lbl.setAttribute('x', x.toString());
      lbl.setAttribute('y', (H - pad.b + 20).toString());
      lbl.setAttribute('fill', '#8892a6');
      lbl.setAttribute('text-anchor', 'middle');
      lbl.setAttribute('font-size', '11');
      lbl.textContent = time[i].toString();
      svg.appendChild(lbl);
    }

    // Axis lines
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', pad.l.toString());
    yAxis.setAttribute('y1', pad.t.toString());
    yAxis.setAttribute('x2', pad.l.toString());
    yAxis.setAttribute('y2', (H - pad.b).toString());
    yAxis.setAttribute('stroke', '#8892a6');
    yAxis.setAttribute('stroke-width', '1');
    svg.appendChild(yAxis);

    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', pad.l.toString());
    xAxis.setAttribute('y1', (H - pad.b).toString());
    xAxis.setAttribute('x2', (W - pad.r).toString());
    xAxis.setAttribute('y2', (H - pad.b).toString());
    xAxis.setAttribute('stroke', '#8892a6');
    xAxis.setAttribute('stroke-width', '1');
    svg.appendChild(xAxis);

    // Draw total line first (thick dashed white)
    const total = computeTotalLine();
    let d = '';
    for (let i = 0; i < total.length; i++) {
      const x = scaleX(i), y = scaleY(total[i]);
      d += (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`);
    }
    const totalPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    totalPath.setAttribute('d', d);
    totalPath.setAttribute('fill', 'none');
    totalPath.setAttribute('stroke', palette.TOTAL);
    totalPath.setAttribute('stroke-width', '3');
    totalPath.setAttribute('stroke-dasharray', '10 6');
    totalPath.setAttribute('opacity', '0.95');
    svg.appendChild(totalPath);

    // Draw each series
    const currentPaletteString = JSON.stringify(palette);
    const shouldLog = currentPaletteString !== lastLoggedPalette.current;
    
    if (shouldLog) {
      console.log('🎨 Drawing series with palette:', palette);
      lastLoggedPalette.current = currentPaletteString;
    }
    
    for (const [sym, arr] of Object.entries(series)) {
      let d = '';
      for (let i = 0; i < arr.length; i++) {
        const x = scaleX(i), y = scaleY(arr[i]);
        d += (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`);
      }
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', palette[sym] || '#7dd3fc');
      path.setAttribute('stroke-width', '2.2');
      svg.appendChild(path);

      // Buy dot (hollow)
      const b = buys[sym];
      if (b) {
        const x = scaleX(b.t - 1), y = scaleY(b.price);
        const buyDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        buyDot.setAttribute('cx', x.toString());
        buyDot.setAttribute('cy', y.toString());
        buyDot.setAttribute('r', '5.5');
        buyDot.setAttribute('fill', '#0b0b0f');
        buyDot.setAttribute('stroke', palette[sym] || '#7dd3fc');
        buyDot.setAttribute('stroke-width', '2');
        buyDot.style.cursor = 'pointer';
        
        buyDot.addEventListener('mouseenter', (e) => {
          showTooltip(e as any, `<b>${sym}</b><br/>Buy @ ${b.price} on ${time[b.t-1]}`);
        });
        buyDot.addEventListener('mousemove', (e) => {
          showTooltip(e as any, `<b>${sym}</b><br/>Buy @ ${b.price} on ${time[b.t-1]}`);
        });
        buyDot.addEventListener('mouseleave', hideTooltip);
        
        svg.appendChild(buyDot);
      }

      // Current dot (solid)
      const cx = scaleX(arr.length - 1), cy = scaleY(arr[arr.length - 1]);
      const curDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      curDot.setAttribute('cx', cx.toString());
      curDot.setAttribute('cy', cy.toString());
      curDot.setAttribute('r', '6.5');
      curDot.setAttribute('fill', palette[sym] || '#7dd3fc');
      curDot.setAttribute('stroke', '#000');
      curDot.setAttribute('stroke-width', '1.2');
      curDot.style.cursor = 'pointer';
      
      const pct = unrealizedPct(sym).toFixed(1);
      curDot.addEventListener('mouseenter', (e) => {
        showTooltip(e as any, `<b>${sym}</b><br/>Current: ${arr[arr.length-1]}<br/>Unrealized: ${pct}%`);
      });
      curDot.addEventListener('mousemove', (e) => {
        showTooltip(e as any, `<b>${sym}</b><br/>Current: ${arr[arr.length-1]}<br/>Unrealized: ${pct}%`);
      });
      curDot.addEventListener('mouseleave', hideTooltip);
      
      svg.appendChild(curDot);
    }
  }, [time, series, buys, palette, weightBySize]);

  return (
    <div className="portfolio-chart-container">
      <div className="chart-header">
        <div className="subtitle">Dark theme • dots = buy (hollow) & current (solid) • dashed = total</div>
      </div>
      
      <svg 
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Portfolio chart"
        className="chart-svg"
      />
      
      <div className="chart-footer">
        <div className="legend">
          {Object.keys(series).map(sym => {
            const pct = unrealizedPct(sym).toFixed(1);
            return (
              <div key={sym} className="legend-item">
                <div 
                  className="swatch" 
                  style={{ backgroundColor: palette[sym] || '#7dd3fc' }}
                />
                <span>{sym} ({pct}%)</span>
              </div>
            );
          })}
          <div className="legend-item">
            <div 
              className="swatch total-swatch"
              style={{ 
                background: 'linear-gradient(90deg, #fff 0, #fff 50%, transparent 50%)',
                borderBottom: '2px dashed #fff'
              }}
            />
            <span>Total ({totalUnrealizedPct(weightBySize).toFixed(1)}%)</span>
          </div>
        </div>
        
        <div className="footer">
          {/* Size weighting is always enabled */}
        </div>
      </div>
      
      <div ref={tooltipRef} className="tooltip" />
    </div>
  );
};

export default PortfolioChart;

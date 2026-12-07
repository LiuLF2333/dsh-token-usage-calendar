window.__ModuleLoader__.load({
  id: '@local/dsh-token-usage-calendar',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'token-usage-calendar';
    const css = `
      .tuc-page{box-sizing:border-box;width:min(100%,1140px);margin:0 auto;padding:32px 28px;color:var(--dsw-alias-label-primary)}
      .tuc-page-head{display:flex;align-items:center;gap:12px;margin-bottom:24px}
      .tuc-year-control{display:flex;align-items:center;gap:8px;margin:0 0 18px;color:var(--dsw-alias-label-secondary);font-size:13px}
      .tuc-year-select{min-width:104px;padding:7px 28px 7px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer}
      .tuc-year-announcement{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
      .tuc-page-icon{color:var(--dsw-alias-brand-primary);flex:none}
      .tuc-title{margin:0;font-size:20px;font-weight:600;line-height:28px}
      .tuc-period{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:12px}
      .tuc-back-button{padding:6px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
      .tuc-back-button:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .tuc-summary{display:flex;align-items:baseline;gap:8px;margin-bottom:18px}
      .tuc-summary-value{font-size:24px;line-height:32px;font-weight:650;font-variant-numeric:tabular-nums}
      .tuc-summary-label{color:var(--dsw-alias-label-secondary);font-size:13px}
      .tuc-load-row{display:flex;align-items:center;gap:10px;margin:0 0 16px}
      .tuc-load-button{padding:7px 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
      .tuc-load-button:hover:not(:disabled){background:var(--dsw-alias-bg-layer-2)}
      .tuc-load-button:disabled{opacity:.6;cursor:default}
      .tuc-load-status{color:var(--dsw-alias-label-secondary);font-size:12px}
      .tuc-card{padding:20px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
      .tuc-chart-scroll{--tuc-weekday-gutter:24px;--tuc-chart-gap:6px;box-sizing:border-box;width:100%;max-width:100%;padding:4px 0}
      .tuc-months{display:grid;grid-template-columns:repeat(var(--tuc-week-count,13),minmax(0,1fr));gap:5px;width:calc(100% - var(--tuc-weekday-gutter) - var(--tuc-chart-gap));margin:0 0 8px calc(var(--tuc-weekday-gutter) + var(--tuc-chart-gap));min-height:16px}
      .tuc-month{box-sizing:border-box;grid-row:1;min-width:0;overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;text-overflow:ellipsis;white-space:nowrap}
      .tuc-chart{display:grid;grid-template-columns:var(--tuc-weekday-gutter) minmax(0,1fr);gap:var(--tuc-chart-gap);align-items:stretch;width:100%}
      .tuc-weekdays{display:grid;grid-template-rows:repeat(7,minmax(0,1fr));gap:5px;align-self:stretch;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1;text-align:center}
      .tuc-weekdays>span{display:flex;align-items:center;justify-content:center}
      .tuc-days{display:grid;grid-template-rows:repeat(7,auto);gap:5px;width:100%;min-width:0}
      .tuc-week-row{display:grid;grid-template-columns:repeat(var(--tuc-week-count,13),minmax(0,1fr));gap:5px;width:100%;min-width:0}
      .tuc-day{box-sizing:border-box;width:100%;height:auto;min-width:0;aspect-ratio:1;padding:0;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 80%,transparent);border-radius:3px;background:var(--dsw-alias-bg-layer-2);appearance:none}
      .tuc-day:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;z-index:1}
      .tuc-day[data-level="1"]{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 28%,var(--dsw-alias-bg-layer-2));border-color:transparent}
      .tuc-day[data-level="2"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,var(--dsw-alias-bg-layer-2)));border-color:transparent}
      .tuc-day[data-level="3"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 64%,var(--dsw-alias-bg-layer-2));border-color:transparent}
      .tuc-day[data-level="4"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 84%,var(--dsw-alias-bg-layer-2));border-color:transparent}
      .tuc-day[data-future="true"]{visibility:hidden}
      .tuc-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;color:var(--dsw-alias-label-secondary);font-size:11px}
      .tuc-legend{display:flex;align-items:center;gap:4px}
      .tuc-legend .tuc-day{display:block;width:12px;height:12px}
      .tuc-empty{padding:22px 0 4px;color:var(--dsw-alias-label-secondary);font-size:13px;text-align:center}
      .tuc-footer-button{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-width:0;padding:7px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer}
      .tuc-footer-button:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
      .tuc-footer-label{display:flex;align-items:center;gap:7px;min-width:0;font-size:12px}
      .tuc-footer-label svg{flex:none;color:var(--dsw-alias-brand-primary)}
      .tuc-footer-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;font-variant-numeric:tabular-nums}
      .tuc-collapsed{justify-content:center;width:36px;height:36px;padding:0}
      .tuc-mini{display:block;box-sizing:border-box;width:100%;min-width:0;padding:8px 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer;text-align:left;appearance:none}
      .tuc-mini-head{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px}
      .tuc-mini-title{display:flex;align-items:center;gap:5px;min-width:0;color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:600}
      .tuc-mini-title svg{flex:none;color:var(--dsw-alias-brand-primary)}
      .tuc-mini-total{overflow:hidden;color:var(--dsw-alias-label-primary);font-size:11px;font-variant-numeric:tabular-nums;text-overflow:ellipsis;white-space:nowrap}
      .tuc-mini-months{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:2px;margin:0 0 4px 14px;height:12px;overflow:hidden}
      .tuc-mini-months span{overflow:hidden;color:var(--dsw-alias-label-secondary);font-size:8px;line-height:12px;white-space:nowrap}
      .tuc-mini-chart{display:grid;grid-template-columns:10px minmax(0,1fr);gap:4px;align-items:stretch}
      .tuc-mini-weekdays{display:grid;grid-template-rows:repeat(7,minmax(0,1fr));gap:2px;align-self:stretch;color:var(--dsw-alias-label-secondary);font-size:7px;line-height:1;text-align:center}
      .tuc-mini-days{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));grid-template-rows:repeat(7,auto);grid-auto-flow:column;gap:2px;width:100%;min-width:0}
      .tuc-mini .tuc-day{width:100%;min-width:0;height:auto;aspect-ratio:1;border-radius:2px}
      @media(max-width:800px){.tuc-page{padding:20px 14px}.tuc-card{padding:14px}.tuc-chart-scroll{overflow-x:auto}.tuc-months{grid-template-columns:repeat(var(--tuc-week-count,13),12px);gap:3px;width:max-content;margin-left:30px}.tuc-month{overflow:hidden;text-overflow:ellipsis}.tuc-chart{grid-template-columns:24px max-content;align-items:start;width:max-content}.tuc-weekdays{grid-template-rows:repeat(7,12px);gap:3px;line-height:12px}.tuc-days{grid-template-rows:repeat(7,12px);gap:3px;width:max-content}.tuc-week-row{grid-template-columns:repeat(var(--tuc-week-count,13),12px);gap:3px;width:max-content}.tuc-day{width:12px;min-width:12px;height:12px;aspect-ratio:auto}.tuc-year-control{flex-wrap:wrap}}
      @media(forced-colors:active){.tuc-day[data-level]{outline:1px solid CanvasText}}
    `;

    function formatCount(value, localeId) {
      return new Intl.NumberFormat(localeId).format(value);
    }

    function collectDays(snapshot) {
      const totals = new Map();
      if (!snapshot || typeof snapshot !== 'object') return totals;
      const ids = Array.isArray(snapshot.ids) ? snapshot.ids : Object.keys(snapshot.byId || {});
      for (const id of ids) {
        const summary = snapshot.byId?.[id];
        const rows = summary?.projectionValues?.localTokenUsageDays
          ?? snapshot.projectionsBySession?.[id]?.values?.localTokenUsageDays;
        if (!Array.isArray(rows)) continue;
        for (const row of rows) {
          if (typeof row?.date !== 'string' || !Number.isSafeInteger(row.tokens) || row.tokens < 0) continue;
          const total = (totals.get(row.date) || 0) + row.tokens;
          if (Number.isSafeInteger(total)) totals.set(row.date, total);
        }
      }
      return totals;
    }

    const DAY_MS = 86400000;
    function calendarDayKey(date) {
      return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
    }

    function getYearCalendar(year, today, localeId) {
      const firstDay = new Date(Date.UTC(year, 0, 1));
      const lastDay = new Date(Date.UTC(year, 11, 31));
      const todayStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
      const rangeEnd = new Date(Math.min(lastDay.getTime(), todayStart));
      const gridStart = firstDay.getTime() - ((firstDay.getUTCDay() + 6) % 7) * DAY_MS;
      const gridEnd = lastDay.getTime() + (6 - ((lastDay.getUTCDay() + 6) % 7)) * DAY_MS;
      const weekCount = Math.floor((gridEnd - gridStart) / (7 * DAY_MS)) + 1;
      const monthSegments = [];
      const cells = [];
      let previousMonth = -1;
      const monthFormatter = new Intl.DateTimeFormat(localeId, { month: 'short', timeZone: 'UTC' });
      for (let index = 0; index < weekCount * 7; index += 1) {
        const date = new Date(gridStart + index * DAY_MS);
        const inYear = date.getUTCFullYear() === year;
        const inRange = inYear && date.getTime() <= rangeEnd.getTime();
        const week = Math.floor(index / 7);
        if (inYear) {
          const month = date.getUTCMonth();
          if (month !== previousMonth) {
            const label = monthFormatter.format(date);
            const lastSegment = monthSegments[monthSegments.length - 1];
            if (lastSegment?.startWeek === week) lastSegment.label += ` / ${label}`;
            else monthSegments.push({ label, startWeek: week, endWeek: weekCount - 1 });
            previousMonth = month;
          }
        }
        cells.push({ date, dateKey: calendarDayKey(date), week, weekday: index % 7, inYear, inRange });
      }
      monthSegments.forEach((segment, index) => {
        segment.endWeek = (monthSegments[index + 1]?.startWeek ?? weekCount) - 1;
      });
      return { firstDay, lastDay, rangeEnd, weekCount, monthSegments, cells };
    }

    function getMiniCalendar(today, localeId) {
      const todayStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
      const mondayOffset = (new Date(todayStart).getUTCDay() + 6) % 7;
      const start = todayStart - (mondayOffset + 84) * DAY_MS;
      const weekMonths = Array(13).fill('');
      const cells = [];
      let previousMonth = '';
      const monthFormatter = new Intl.DateTimeFormat(localeId, { month: 'short', timeZone: 'UTC' });
      for (let index = 0; index < 91; index += 1) {
        const date = new Date(start + index * DAY_MS);
        const week = Math.floor(index / 7);
        const monthKey = `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
        if (monthKey !== previousMonth) {
          weekMonths[week] = monthFormatter.format(date);
          previousMonth = monthKey;
        }
        cells.push({ date, dateKey: calendarDayKey(date), week, weekday: index % 7, future: date.getTime() > todayStart });
      }
      return { todayStart, weekMonths, cells };
    }

    function CalendarGrid({ snapshot, localeId, labels }) {
      const totals = collectDays(snapshot);
      const today = new Date();
      const currentYear = today.getUTCFullYear();
      const years = Array.from({ length: 6 }, (_, index) => currentYear - index);
      const [selectedYear, setSelectedYear] = React.useState(currentYear);
      const year = years.includes(selectedYear) ? selectedYear : currentYear;
      const { firstDay, lastDay, weekCount, monthSegments, cells } = getYearCalendar(year, today, localeId);
      const amounts = cells.map(cell => cell.inRange ? (totals.get(cell.dateKey) || 0) : 0);
      const max = Math.max(0, ...amounts);
      const shownTotal = cells.reduce((sum, cell, index) => cell.inRange ? sum + amounts[index] : sum, 0);
      const hasUsage = shownTotal > 0;
      const levels = amounts.map(tokens => tokens <= 0 || max === 0 ? 0 : Math.max(1, Math.min(4, Math.ceil(tokens / max * 4))));
      const dateFormatter = new Intl.DateTimeFormat(localeId, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      const totalLabel = `${formatCount(shownTotal, localeId)} ${labels('tokens')}`;
      const monthDayFormatter = new Intl.DateTimeFormat(localeId, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      const dateRange = `${monthDayFormatter.format(firstDay)} – ${monthDayFormatter.format(lastDay)}`;
      const weekdayLabels = Array.from({ length: 7 }, (_, index) => labels(`weekday${index + 1}`));
      const gridRef = React.useRef(null);
      const firstRangeIndex = cells.findIndex(cell => cell.inYear);
      const lastRangeIndex = cells.findLastIndex(cell => cell.inRange);
      function handleGridKeyDown(event) {
        const index = Number(event.target?.dataset?.dayIndex);
        if (!Number.isInteger(index)) return;
        const currentCell = cells[index];
        const week = currentCell.week;
        const weekday = currentCell.weekday;
        let target;
        if (event.key === 'Home' || event.key === 'End') {
          const rowCells = cells.filter(cell => cell.weekday === weekday && cell.inRange);
          const edgeCell = event.key === 'Home' ? rowCells[0] : rowCells[rowCells.length - 1];
          target = edgeCell.week * 7 + edgeCell.weekday;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          const rowCells = cells.filter(cell => cell.weekday === weekday && cell.inRange);
          const weekDelta = event.key === 'ArrowLeft' ? -1 : 1;
          const targetWeek = Math.max(rowCells[0].week, Math.min(rowCells[rowCells.length - 1].week, week + weekDelta));
          target = targetWeek * 7 + weekday;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
          const columnCells = cells.filter(cell => cell.week === week && cell.inRange);
          const position = columnCells.findIndex(cell => cell.weekday === weekday);
          const delta = event.key === 'ArrowUp' ? -1 : 1;
          const nextCell = columnCells[Math.max(0, Math.min(columnCells.length - 1, position + delta))];
          target = nextCell.week * 7 + nextCell.weekday;
        } else return;
        event.preventDefault();
        gridRef.current?.querySelector(`[data-day-index=\"${target}\"]`)?.focus();
      }

      return h(React.Fragment, null,
        h('label', { className: 'tuc-year-control' },
          h('span', null, labels('yearLabel')),
          h('select', {
            className: 'tuc-year-select',
            value: year,
            'aria-label': labels('yearLabel'),
            onChange: event => setSelectedYear(Number(event.target.value)),
          }, years.map(optionYear => h('option', { key: optionYear, value: optionYear }, String(optionYear)))),
          h('span', { className: 'tuc-year-announcement', role: 'status', 'aria-live': 'polite' }, `${year} ${labels('yearTotal')}: ${formatCount(shownTotal, localeId)} ${labels('tokens')}`)),
        h('div', { className: 'tuc-summary' },
          h('strong', { className: 'tuc-summary-value' }, totalLabel),
          h('span', { className: 'tuc-summary-label' }, labels('total'))),
        h('section', { className: 'tuc-card', 'aria-label': labels('title') },
          h('div', { className: 'tuc-chart-scroll', style: { '--tuc-week-count': String(weekCount) } },
            h('div', { className: 'tuc-months', 'aria-hidden': true }, monthSegments.map((segment, index) => h('span', {
              key: index,
              className: 'tuc-month',
              style: { gridColumn: `${segment.startWeek + 1} / ${segment.endWeek + 2}` },
            }, segment.label))),
            h('div', { className: 'tuc-chart' },
              h('div', { className: 'tuc-weekdays', 'aria-hidden': true }, weekdayLabels.map((day, index) => h('span', { key: index }, day))),
              h('div', {
                ref: gridRef,
                className: 'tuc-days',
                role: 'grid',
                'aria-label': labels('title'),
                onKeyDown: handleGridKeyDown,
              }, Array.from({ length: 7 }, (_, weekday) => h('div', {
                key: weekday,
                className: 'tuc-week-row',
                role: 'row',
                'aria-label': weekdayLabels[weekday],
              }, cells.filter(cell => cell.weekday === weekday).map(cell => {
                const cellIndex = cell.week * 7 + cell.weekday;
                if (!cell.inRange) return h('span', {
                  key: cell.dateKey,
                  className: 'tuc-day',
                  'data-future': 'true',
                  'aria-hidden': true,
                });
                const tokens = amounts[cellIndex];
                const count = formatCount(tokens, localeId);
                const date = dateFormatter.format(cell.date);
                return h('span', {
                  key: cell.dateKey,
                  className: 'tuc-day',
                  role: 'gridcell',
                  'data-day-index': cellIndex,
                  'data-level': levels[cellIndex],
                  tabIndex: cellIndex === (year === currentYear ? lastRangeIndex : firstRangeIndex) ? 0 : -1,
                  title: `${date}: ${count} ${labels('tokens')}`,
                  'aria-label': `${date}: ${count} ${labels('tokens')}`,
                });
              })))))),
          !hasUsage && h('div', { className: 'tuc-empty' }, labels('noData')),
          h('footer', { className: 'tuc-foot' },
            h('span', null, dateRange),
            h('span', { className: 'tuc-legend', 'aria-label': `${labels('less')} — ${labels('more')}` },
              h('span', null, labels('less')),
              [0, 1, 2, 3, 4].map(level => h('span', { key: level, className: 'tuc-day', 'data-level': level })),
              h('span', null, labels('more'))))));
    }

    function CalendarPanel({ useSessions, locale, sessionsService, onClose }) {
      const snapshot = useSessions(state => state);
      const [localeRevision, setLocaleRevision] = React.useState(() => locale.getSnapshot().revision);
      const [refreshState, setRefreshState] = React.useState({ loading: false, count: 0, error: false });
      React.useEffect(() => locale.subscribe(() => setLocaleRevision(locale.getSnapshot().revision)), [locale]);
      const localeId = locale.getSnapshot().active;
      const labels = locale.bind(NS);
      const refreshLock = React.useRef(false);
      const mounted = React.useRef(true);
      React.useEffect(() => {
        mounted.current = true;
        return () => { mounted.current = false; };
      }, []);
      void localeRevision;
      async function refresh() {
        if (refreshLock.current) return;
        refreshLock.current = true;
        if (mounted.current) setRefreshState(state => ({ ...state, loading: true, error: false }));
        const ids = Array.isArray(snapshot.ids) ? snapshot.ids : Object.keys(snapshot.byId || {});
        let count = 0;
        let error = false;
        try {
          for (let offset = 0; offset < ids.length; offset += 4) {
            const results = await Promise.all(ids.slice(offset, offset + 4).map(async id => {
              try {
                await sessionsService.refreshProjections(id);
                return true;
              } catch { return false; }
            }));
            count += results.filter(Boolean).length;
            if (results.some(result => !result)) error = true;
          }
        } finally {
          refreshLock.current = false;
          if (mounted.current) setRefreshState({ loading: false, count, error });
        }
      }
      return h(React.Fragment, null,
        h('style', null, css),
        h('main', { className: 'tuc-page' },
          h('header', { className: 'tuc-page-head' },
            h('span', { className: 'tuc-page-icon', 'aria-hidden': true }, h(CalendarGlyph, { size: 24 })),
            h('h1', { className: 'tuc-title' }, labels('title')),
            h('span', { className: 'tuc-period' }, labels('period')),
            h('button', { type: 'button', className: 'tuc-back-button', onClick: onClose }, labels('backToChat'))),
          h('div', { className: 'tuc-load-row' },
            h('button', { type: 'button', className: 'tuc-load-button', onClick: refresh, disabled: refreshState.loading },
              refreshState.loading ? labels('loading') : labels('loadHistory')),
            h('span', { className: 'tuc-load-status', role: 'status' },
              refreshState.error ? labels('loadError') : refreshState.count > 0 ? `${formatCount(refreshState.count, localeId)} ${labels('loaded')}` : labels('historyNote'))),
          h(CalendarGrid, { snapshot, localeId, labels })));
    }

    function CalendarGlyph({ size = 18 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 2.5, y: 4, width: 15, height: 12, rx: 2, stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M6 2.8v2.8m8-2.8v2.8M5 8.5h10M5.5 11.5h2m2.5 0h2m2.5 0h.5M5.5 14h2m2.5 0h2', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' }));
    }

    function FooterUsage({ wide, useSessions, locale, onOpen }) {
      const snapshot = useSessions(state => state);
      const [localeRevision, setLocaleRevision] = React.useState(() => locale.getSnapshot().revision);
      React.useEffect(() => locale.subscribe(() => setLocaleRevision(locale.getSnapshot().revision)), [locale]);
      const localeId = locale.getSnapshot().active;
      const labels = locale.bind(NS);
      const totals = collectDays(snapshot);
      const { todayStart, weekMonths, cells } = getMiniCalendar(new Date(), localeId);
      const values = cells.map(cell => totals.get(cell.dateKey) || 0);
      const total = values.reduce((sum, value, index) => cells[index].future ? sum : sum + value, 0);
      const maximum = Math.max(0, ...values);
      const levels = values.map(value => value <= 0 || maximum === 0 ? 0 : Math.max(1, Math.min(4, Math.ceil(value / maximum * 4))));
      const weekdays = Array.from({ length: 7 }, (_, index) => labels(`weekday${index + 1}`));
      const dateFormatter = new Intl.DateTimeFormat(localeId, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
      void todayStart;
      void localeRevision;
      return h(React.Fragment, null,
        h('style', null, css),
        wide ? h('button', {
          type: 'button',
          className: 'tuc-mini',
          title: `${labels('label')}: ${formatCount(total, localeId)} ${labels('tokens')}`,
          'aria-label': `${labels('label')}: ${formatCount(total, localeId)} ${labels('tokens')}`,
          onClick: onOpen,
        },
          h('span', { className: 'tuc-mini-head' },
            h('span', { className: 'tuc-mini-title' }, h(CalendarGlyph, { size: 14 }), labels('label')),
            h('strong', { className: 'tuc-mini-total' }, formatCount(total, localeId))),
          h('span', { className: 'tuc-mini-months', 'aria-hidden': true }, weekMonths.map((month, index) => h('span', { key: index }, month))),
          h('span', { className: 'tuc-mini-chart' },
            h('span', { className: 'tuc-mini-weekdays', 'aria-hidden': true }, weekdays.map((day, index) => h('span', { key: index }, day.slice(0, 1)))),
            h('span', { className: 'tuc-mini-days' }, cells.map((cell, index) => h('span', {
              key: cell.dateKey,
              className: 'tuc-day',
              'data-level': levels[index],
              'data-future': cell.future ? 'true' : 'false',
              title: `${dateFormatter.format(cell.date)}: ${formatCount(values[index], localeId)} ${labels('tokens')}`,
            }))))
        ) : h('button', {
          type: 'button',
          className: 'tuc-footer-button tuc-collapsed',
          title: `${labels('label')}: ${formatCount(total, localeId)} ${labels('tokens')}`,
          'aria-label': `${labels('label')}: ${formatCount(total, localeId)} ${labels('tokens')}`,
          onClick: onOpen,
        }, h(CalendarGlyph, { size: 17 })));
    }

    return {
      inject: ['slots', 'locale', 'sessions', 'layout'],
      apply(ctx) {
        const locale = ctx.locale;
        ctx.effect(() => locale.register(NS, {
          zh: {
            label: 'Token 消耗', title: 'Token 消耗', period: '自然年', total: '年合计', yearLabel: '选择年份', yearTotal: '年合计', tokens: 'tokens',
            less: '少', more: '多', noData: '暂无已记录的用量（所选年份数据可能不完整）',
            loadHistory: '刷新历史统计', backToChat: '返回对话', loading: '正在读取…', loaded: '个会话历史已更新', loadError: '部分历史会话读取失败，可重试',
            historyNote: '所选年份可能没有完整历史；点击按钮可刷新可读取会话的统计投影。已清理的日志不能恢复',
            weekday1: '一', weekday2: '二', weekday3: '三', weekday4: '四', weekday5: '五', weekday6: '六', weekday7: '日',
          },
          en: {
            label: 'Token usage', title: 'Token usage', period: 'Calendar year', total: 'Year total', yearLabel: 'Select year', yearTotal: 'Year total', tokens: 'tokens',
            less: 'Less', more: 'More', noData: 'No recorded usage (selected-year history may be incomplete)',
            loadHistory: 'Refresh history projections', backToChat: 'Back to chat', loading: 'Reading…', loaded: 'session histories updated', loadError: 'Some session histories failed to load; retry',
            historyNote: 'Selected-year history may be incomplete; refresh projections for readable sessions. Removed logs cannot be recovered',
            weekday1: 'Mon', weekday2: 'Tue', weekday3: 'Wed', weekday4: 'Thu', weekday5: 'Fri', weekday6: 'Sat', weekday7: 'Sun',
          },
        }), `${NS}: dictionaries`);

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: 'token-usage-calendar',
        }, props => h(CalendarPanel, {
          ...props,
          locale,
          sessionsService: ctx.sessions,
          onClose: () => ctx.layout.selectPanel(null),
        })));

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'token-usage-calendar', order: 20,
          label: () => locale.bind(NS)('label'),
        }, props => h(FooterUsage, {
          ...props,
          locale,
          onOpen: () => ctx.layout.selectPanel('token-usage-calendar'),
        })));
      },
    };
  },
});

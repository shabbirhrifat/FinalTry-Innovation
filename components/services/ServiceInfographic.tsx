import type { CSSProperties, ReactNode } from "react";
import type { ServiceIconName } from "@/components/ui/service-icon";
import styles from "./ServiceCatalog.module.css";

function Stage({ delay = 0, children }: { delay?: number; children: ReactNode }) {
  return <g className={styles.stage} style={{ "--delay": `${delay}ms` } as CSSProperties}>{children}</g>;
}

function CustomSoftwareInfographic() {
  const modules = [
    { x: 37, y: 35, label: "ERP" }, { x: 37, y: 95, label: "POS" },
    { x: 220, y: 29, label: "API" }, { x: 220, y: 71, label: "DATABASE" },
    { x: 220, y: 113, label: "DASHBOARD" },
  ];

  return <>
    <Stage><rect x="122" y="53" width="76" height="55" rx="10" className={styles.tint} />
      <path d="m148 70-9 10 9 10m25-20 9 10-9 10m-9-22-8 24" className={styles.signal} /></Stage>
    <path d="M122 70H112V50H100m22 42h-10v18h-12m98-40h11V44h11m-22 36h22m-22 13h11v27h11"
      className={styles.draw} pathLength="1" />
    {modules.map(({x, y, label}, index) => <Stage key={label} delay={410 + index * 100}>
      <rect x={x} y={y} width={x < 100 ? 63 : 72} height="30" rx="6" className={styles.panel} />
      <text x={x + (x < 100 ? 31.5 : 36)} y={y + 19}>{label}</text>
    </Stage>)}
  </>;
}

function WebDevelopmentInfographic() {
  return <>
    <Stage><rect x="39" y="22" width="205" height="113" rx="9" className={styles.panel} />
      <path d="M39 44h205m-188-11h4m6 0h4m6 0h4" /></Stage>
    <Stage delay={200}><path d="M57 59h29m80 0h21m8 0h20" />
      <rect x="55" y="72" width="169" height="22" rx="5" className={styles.tint} /></Stage>
    <Stage delay={370}><rect x="55" y="101" width="49" height="20" rx="4" className={styles.tile} /></Stage>
    <Stage delay={470}><rect x="112" y="101" width="49" height="20" rx="4" className={styles.tile} /></Stage>
    <Stage delay={570}><rect x="169" y="101" width="52" height="20" rx="4" className={styles.tile} /></Stage>
    <Stage delay={680}><rect x="224" y="55" width="52" height="87" rx="9" className={styles.panel} />
      <path d="M244 63h12m-24 13h35m-35 33h35m-35 10h24m-11 15h10" />
      <rect x="232" y="84" width="36" height="17" rx="4" className={styles.tint} /></Stage>
  </>;
}

function MobileDevelopmentInfographic() {
  return <>
    <Stage>{[66, 193].map(x => <rect key={x} x={x} y="16" width="61" height="126" rx="11" className={styles.panel} />)}</Stage>
    <Stage delay={180}>{[66, 193].map(x => <path key={x} d={`M${x+24} 24h13m-29 16h45m-45 80h45m-29 13h13`} />)}</Stage>
    {[66, 193].map((x, i) => <Stage key={x} delay={320 + i*115}>
      <rect x={x+8} y="49" width="45" height="23" rx="5" className={styles.tint} />
      <rect x={x+8} y="80" width="45" height="12" rx="3" className={styles.tile} />
      <rect x={x+8} y="99" width="45" height="12" rx="3" className={styles.tile} />
    </Stage>)}
    <path d="M128 80h20m24 0h21m-38-7-6 7 6 7m10-14 6 7-6 7" className={styles.draw} pathLength="1" />
    <Stage delay={720}><circle cx="160" cy="104" r="3" className={styles.gold} /></Stage>
  </>;
}

function EcommerceInfographic() {
  return <>
    <Stage><rect x="33" y="22" width="170" height="117" rx="9" className={styles.panel} />
      <path d="M33 53h170m-153-16h41m68 0h26" />
      <path d="M41 67h154l-9-14H50z" className={styles.tint} /></Stage>
    {[45, 96, 147].map((x,i) => <Stage key={x} delay={220 + i*110}>
      <rect x={x} y="77" width="43" height="45" rx="5" className={styles.tile} />
      <path d={`M${x+7} 104l8-10 7 5 9-11 6 16m-30 8h20`} />
    </Stage>)}
    <path d="M203 91h31m-7-6 7 6-7 6" className={styles.draw} pathLength="1" />
    <Stage delay={460}><circle cx="261" cy="89" r="24" className={styles.panel} />
      <path d="M246 80h5l4 14h13l5-11h-20m2 16h1m11 0h1" className={styles.signal} /></Stage>
    <Stage delay={760}><circle cx="278" cy="117" r="11" className={styles.tint} />
      <path d="m273 117 3 3 6-7" className={styles.signal} /></Stage>
  </>;
}

function DesignInfographic() {
  return <>
    <Stage><rect x="33" y="28" width="109" height="102" rx="8" className={styles.wire} />
      <path d="M33 47h109m-96 38 19-17 14 11 14-17 33 23m-78 19h39m-39 8h54" /></Stage>
    <path d="M149 78h20m-6-6 6 6-6 6" className={styles.draw} pathLength="1" />
    <Stage delay={250}><rect x="180" y="28" width="109" height="102" rx="8" className={styles.panel} /><path d="M180 47h109m-96-9h23" /></Stage>
    <Stage delay={430}><rect x="191" y="57" width="87" height="28" rx="5" className={styles.tint} /><path d="M199 68h36m-36 7h28" /></Stage>
    <Stage delay={610}><rect x="191" y="94" width="39" height="23" rx="4" className={styles.tile} />
      <rect x="238" y="94" width="40" height="23" rx="4" className={styles.tile} /><circle cx="268" cy="71" r="4" className={styles.gold} /></Stage>
  </>;
}

function SeoInfographic() {
  return <>
    <Stage><rect x="32" y="20" width="254" height="118" rx="9" className={styles.panel} />
      <rect x="49" y="32" width="131" height="21" rx="10" className={styles.tile} />
      <circle cx="62" cy="42" r="4" /><path d="m65 45 4 4m10-7h76m-107 22h221" /></Stage>
    {[78, 95, 112].map((y,i) => <Stage key={y} delay={190+i*120}>
      <path d={`M53 ${y}l3 3 6-6m8 3h44`} className={styles.signal} /></Stage>)}
    <path d="M138 119h125m-125-13h125m-125-13h125" className={styles.guide} />
    {[15,24,20,36,31].map((h,i) => <rect key={i} x={150+i*21} y={119-h} width="12" height={h} rx="2"
      className={styles.bar} style={{ "--delay": `${360+i*90}ms` } as CSSProperties} />)}
    <path d="m149 95 24-12 19 4 21-14 23 4 17-12" className={`${styles.draw} ${styles.trend}`} pathLength="1" />
    <Stage delay={980}><circle cx="253" cy="65" r="3" className={styles.gold} /></Stage>
  </>;
}

const drawings = {
  software: CustomSoftwareInfographic,
  web: WebDevelopmentInfographic,
  mobile: MobileDevelopmentInfographic,
  ecommerce: EcommerceInfographic,
  design: DesignInfographic,
  marketing: SeoInfographic,
} satisfies Record<ServiceIconName, () => ReactNode>;

export default function ServiceInfographic({ name }: { name: ServiceIconName }) {
  const Drawing = drawings[name];

  return (
    <div className={styles.visual} data-team-reveal data-illustration={name}>
      <svg viewBox="0 0 320 156" className={styles.art} aria-hidden="true" focusable="false">
        <path d="M7 32V9h24m258 0h24v23M7 124v23h24m258 0h24v-23" className={styles.guide} />
        <Drawing />
      </svg>
    </div>
  );
}

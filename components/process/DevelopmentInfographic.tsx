import type { CSSProperties } from "react";
import type { DevelopmentStageId } from "@/lib/development-process";
import styles from "./DevelopmentWorkflow.module.css";

const delay = (milliseconds: number) => ({ "--delay": `${milliseconds}ms` }) as CSSProperties;

function Tick({ x, y }: { x: number; y: number }) {
  return <path d={`m${x} ${y} 3 3 6-7`} pathLength="1" className={styles.tick} />;
}

function PlanningInfographic() {
  return (
    <>
      <rect className={styles.sheet} x="38" y="27" width="244" height="122" rx="12" />
      <path className={styles.rule} d="M38 52h244M172 53v96" />
      <path className={styles.secondary} d="M55 40h52" />
      {[0, 1, 2].map((row) => (
        <g key={row} className={styles.appear} style={delay(100 + row * 140)}>
          <rect className={styles.tile} x="54" y={63 + row * 25} width="103" height="19" rx="5" />
          <Tick x={62} y={72 + row * 25} />
          <path className={styles.secondary} d={`M83 ${73 + row * 25}h${[50, 58, 36][row]}`} />
        </g>
      ))}
      <path className={styles.rule} d="M191 72h71m-71 24h71m-71 24h71M198 66v60m26-60v60m25-60v60" />
      <g className={styles.bars} style={delay(450)}>
        <rect className={styles.tinted} x="192" y="68" width="38" height="8" rx="4" />
        <rect className={styles.tinted} x="205" y="92" width="45" height="8" rx="4" />
        <rect className={styles.accent} x="222" y="116" width="30" height="8" rx="4" />
      </g>
      <g className={styles.appear} style={delay(730)}><Tick x={256} y={120} /></g>
    </>
  );
}

function AnalysisInfographic() {
  return (
    <>
      <rect className={styles.sheet} x="38" y="29" width="244" height="118" rx="12" />
      <path className={styles.rule} d="M55 119h136m-136-18h136m-136-22h136m-136-22h136" />
      {[24, 44, 35, 59, 75].map((height, index) => (
        <rect key={height} className={styles.chartBar} style={delay(70 + index * 95)}
          x={65 + index * 24} y={119 - height} width="13" height={height} rx="3" />
      ))}
      {[0, 1, 2].map((row) => (
        <g key={row} className={styles.appear} style={delay(410 + row * 110)}>
          <rect className={styles.tile} x="206" y={47 + row * 29} width="60" height="20" rx="5" />
          <circle className={styles.accent} cx="216" cy={57 + row * 29} r="2.5" />
          <path className={styles.secondary} d={`M225 ${57 + row * 29}h${[29, 23, 26][row]}`} />
        </g>
      ))}
      <g className={styles.inspect} style={delay(300)}>
        <circle className={styles.lens} cx="169" cy="80" r="23" />
        <path className={styles.tealLine} d="m185 97 14 14" />
      </g>
    </>
  );
}

function DesignInfographic() {
  return (
    <>
      <rect className={styles.sheet} x="42" y="27" width="196" height="119" rx="11" />
      <path className={styles.rule} d="M42 50h196m-150 0v96" />
      <path className={styles.secondary} d="M55 39h24m-24 24h20m-20 14h14m-14 14h21" />
      <g className={styles.appear} style={delay(150)}>
        <rect className={styles.tinted} x="100" y="62" width="121" height="32" rx="5" />
        <path className={styles.tealLine} d="M110 74h41m-41 8h28" />
      </g>
      <g className={styles.appear} style={delay(310)}>
        <rect className={styles.tile} x="100" y="103" width="57" height="30" rx="5" />
        <rect className={styles.tile} x="165" y="103" width="56" height="30" rx="5" />
        <path className={styles.secondary} d="M109 115h29m-29 7h21m65-7h16" />
      </g>
      <g className={styles.appear} style={delay(520)}>
        <rect className={styles.sheet} x="215" y="61" width="64" height="97" rx="10" />
        <path className={styles.secondary} d="M241 69h12" />
        <rect className={styles.tinted} x="222" y="78" width="50" height="28" rx="5" />
        <path className={styles.tealLine} d="M230 88h22m-22 8h15" />
        <rect className={styles.tile} x="222" y="113" width="50" height="28" rx="5" />
        <path className={styles.secondary} d="M231 124h27m-27 8h18m10 18h-24" />
      </g>
    </>
  );
}

function DevelopmentInfographicBody() {
  return (
    <>
      <rect className={styles.sheet} x="31" y="30" width="171" height="116" rx="11" />
      <path className={styles.rule} d="M31 53h171M58 53v93" />
      <circle className={styles.accent} cx="45" cy="42" r="2.4" />
      <path className={styles.secondary} d="M54 42h20m-33 26h8m-8 14h8m-8 14h8m-8 14h8m-8 14h8" />
      <path className={styles.tealLine} d="m79 62-7 6 7 6m13-12 7 6-7 6m-6-12-3 12" />
      {["M71 86h29m5 0h43", "M78 99h48m6 0h23", "M78 112h18m6 0h57", "M71 125h54"].map((line, index) => (
        <path key={line} className={styles.codeLine} d={line} style={delay(110 + index * 100)} />
      ))}
      <path className={styles.signal} pathLength="1" d="M172 87h47q11 0 11-11V62h20m-20 14v29h20" style={delay(390)} />
      <g className={styles.appear} style={delay(540)}>
        <rect className={styles.tile} x="246" y="40" width="43" height="29" rx="5" />
        <path className={styles.tealLine} d="M253 49h27m-27 10h17" />
      </g>
      <g className={styles.appear} style={delay(660)}>
        <path className={styles.tinted} d="M246 103v22c0 9 43 9 43 0v-22z" />
        <ellipse className={styles.sheet} cx="267.5" cy="103" rx="21.5" ry="7" />
        <path className={styles.rule} d="M246 114c0 9 43 9 43 0" />
        <Tick x={264} y={143} />
      </g>
    </>
  );
}

function TestingInfographic() {
  return (
    <>
      <rect className={styles.sheet} x="38" y="27" width="244" height="122" rx="12" />
      <path className={styles.rule} d="M38 53h244" />
      <path className={styles.secondary} d="M54 40h58" />
      {[0, 1, 2].map((row) => (
        <g key={row} className={styles.appear} style={delay(100 + row * 170)}>
          <rect className={styles.tile} x="53" y={62 + row * 25} width="214" height="20" rx="5" />
          <Tick x={63} y={72 + row * 25} />
          <path className={styles.secondary} d={`M86 ${72 + row * 25}h${[64, 79, 56][row]}`} />
          <rect className={styles.tinted} x="213" y={65 + row * 25} width="40" height="14" rx="7" />
          <text className={styles.pass} x="233" y={75 + row * 25}>PASS</text>
        </g>
      ))}
      <g className={styles.appear} style={delay(680)}>
        <circle className={styles.tintDisc} cx="265" cy="41" r="9" />
        <Tick x={261} y={41} />
      </g>
    </>
  );
}

function DeploymentInfographic() {
  return (
    <>
      <rect className={styles.sheet} x="35" y="36" width="250" height="105" rx="13" />
      <g className={styles.appear} style={delay(80)}>
        <rect className={styles.tile} x="47" y="76" width="56" height="40" rx="6" />
        <path className={styles.rule} d="M47 89h56m-56 13h56" />
        <path className={styles.tealLine} d="M55 83h9m-9 13h9m-9 13h9" />
        <path className={styles.tile} d="M220 96a10 10 0 0 1 1-20 15 15 0 0 1 27-5 13 13 0 0 1 8 25z" />
      </g>
      <path className={styles.signal} pathLength="1" d="M103 96h32q12 0 19-9m29 0q7 0 19 0h17" style={delay(320)} />
      <g className={styles.launch} style={delay(200)}>
        <path className={styles.tinted} d="M155 102c-3-14 4-33 19-44 6-4 14-5 18-5 1 5-1 13-5 19-9 15-24 24-32 30z" />
        <path className={styles.tealLine} d="m158 83-14 4-6 14 17-4m17-6-4 13-14 6 4-12m-10 5-10 11m13-7-5 12" />
        <circle className={styles.lens} cx="177" cy="69" r="5" />
      </g>
      <g className={styles.appear} style={delay(690)}>
        <circle className={styles.tintDisc} cx="246" cy="110" r="12" />
        <Tick x={241} y={110} />
      </g>
    </>
  );
}

const illustrations = {
  planning: PlanningInfographic,
  analysis: AnalysisInfographic,
  design: DesignInfographic,
  development: DevelopmentInfographicBody,
  testing: TestingInfographic,
  deployment: DeploymentInfographic,
};

export default function DevelopmentInfographic({ stage }: { stage: DevelopmentStageId }) {
  const Illustration = illustrations[stage];
  const glow = `process-${stage}-glow`;

  return (
    <div className={styles.illustration} data-process-illustration={stage}>
      <svg viewBox="0 0 320 176" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={glow}>
            <stop className={styles.glowStop} />
            <stop offset="1" className={styles.glowStop} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="160" cy="88" rx="160" ry="88" fill={`url(#${glow})`} />
        <Illustration />
      </svg>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

const GLOBE_CX = 237;
const GLOBE_CY = 653.451;
const GLOBE_R = 167.438;

const ORBIT_CX = 237;
const ORBIT_CY = 606.565;
const ORBIT_RX = 224.86;
const ORBIT_RY = 48.5;
const ORBIT_TILT_RAD = (-13.5 * Math.PI) / 180;
const COS_TILT = Math.cos(ORBIT_TILT_RAD);
const SIN_TILT = Math.sin(ORBIT_TILT_RAD);

// Initial angle (~ -0.35 rad) matches the green node's starting spot on the right limb
const INITIAL_ANGLE = -0.35;
const ORBIT_PERIOD_MS = 12000;

interface MoonPosition {
  x: number;
  y: number;
  isFront: boolean;
  scale: number;
}

function getMoonPosition(angle: number): MoonPosition {
  const localX = ORBIT_RX * Math.cos(angle);
  const localY = ORBIT_RY * Math.sin(angle);
  const x = ORBIT_CX + localX * COS_TILT - localY * SIN_TILT;
  const y = ORBIT_CY + localX * SIN_TILT + localY * COS_TILT;
  const depth = Math.sin(angle); // -1 (far back) .. +1 (closest front)
  return {
    x,
    y,
    isFront: depth >= 0,
    scale: 0.96 + depth * 0.16,
  };
}

export function ContactGlobe({ className }: { className?: string }) {
  const [moon, setMoon] = useState<MoonPosition>(() =>
    getMoonPosition(INITIAL_ANGLE)
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const angle =
        INITIAL_ANGLE + ((elapsed % ORBIT_PERIOD_MS) / ORBIT_PERIOD_MS) * Math.PI * 2;
      setMoon(getMoonPosition(angle));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const moonNode = (
    <g
      transform={`translate(${moon.x.toFixed(2)} ${moon.y.toFixed(2)}) scale(${moon.scale.toFixed(3)})`}
    >
      <circle
        cx="0"
        cy="0"
        r="12"
        fill="#4ADE80"
        fillOpacity="0.26"
        stroke="#B9F0FF"
        strokeOpacity="0.64"
        strokeWidth="1.25"
      />
      <circle
        cx="0"
        cy="0"
        r="5.35"
        fill="#4ADE80"
        stroke="#B9F0FF"
        strokeOpacity="0.72"
        strokeWidth="1.25"
      />
    </g>
  );

  return (
    <svg
      viewBox="0 450 468 205"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient
          id="contactGlobeAura"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(237 596.568) scale(254.506 160.741)"
        >
          <stop stopColor="#5B8CFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#5B8CFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="contactGlobeSphere"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(237.001 552.988) scale(174.136)"
        >
          <stop stopColor="#6C9BFF" stopOpacity="0.42" />
          <stop offset="1" stopColor="#6C9BFF" stopOpacity="0.06" />
        </radialGradient>

        {/* Clips the card bottom-left / bottom-right corners cleanly */}
        <clipPath id="contactGlobeCardClip">
          <path d="M0 450H468V609.177C468 634.484 447.646 655 422.537 655H45.4629C20.3544 655 0 634.484 0 609.177V450Z" />
        </clipPath>

        {/* Hides back-arc orbit lines and back-side moon whenever they pass behind the globe */}
        <mask id="contactGlobeOcclusionMask">
          <rect x="0" y="450" width="468" height="220" fill="white" />
          <circle cx={GLOBE_CX} cy={GLOBE_CY} r={GLOBE_R} fill="black" />
        </mask>
      </defs>

      <g clipPath="url(#contactGlobeCardClip)">
        {/* Atmospheric glow */}
        <path
          d="M237 757.309C377.56 757.309 491.507 691.34 491.507 609.963C491.507 528.586 377.56 462.617 237 462.617C96.4404 462.617 -17.5059 528.586 -17.5059 609.963C-17.5059 691.34 96.4404 757.309 237 757.309Z"
          fill="url(#contactGlobeAura)"
        />

        {/* Back half of the discontinuous orbital ring + moon when behind the globe (occluded by globe) */}
        <g mask="url(#contactGlobeOcclusionMask)">
          <path
            d="M 18.35 659.05 A 224.86 48.5 -13.5 0 1 455.65 554.08"
            stroke="#B9F0FF"
            strokeOpacity="0.64"
            strokeWidth="1.25"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          {!moon.isFront && moonNode}
        </g>

        {/* Globe sphere */}
        <circle
          cx={GLOBE_CX}
          cy={GLOBE_CY}
          r={GLOBE_R}
          fill="url(#contactGlobeSphere)"
          stroke="white"
          strokeOpacity="0.35"
        />

        {/* Globe meridians & latitudes */}
        <g stroke="white" strokeOpacity="0.2">
          <path d="M163.46 803.877L154.485 798.787L146.314 792.625L138.679 785.258L131.981 777.087L125.953 767.844L120.729 757.798L116.443 746.948L113.094 735.294L110.683 723.104L109.21 710.379L108.674 697.252L109.21 683.723L110.683 670.06L113.094 656.129L116.443 642.332L120.729 628.535L125.953 614.872L131.981 601.611L138.679 588.618L146.314 576.295L154.485 564.373L163.46 553.255L172.836 542.807L182.749 533.296L193.063 524.724L203.779 517.088L214.763 510.391L225.881 504.899L236.999 500.479" />
          <path d="M208.333 817.941L204.181 815.396L200.162 811.78L196.546 806.824L193.063 800.796L190.116 793.562L187.437 785.391L185.16 776.149L183.151 765.969L181.677 754.851L180.606 743.063L179.936 730.472L179.668 717.479L179.936 703.816L180.606 689.885L181.677 675.686L183.151 661.219L185.16 646.753L187.437 632.42L190.116 618.087L193.063 604.156L196.546 590.493L200.162 577.366L204.181 564.909L208.333 552.987L212.754 541.869L217.442 531.555L222.13 522.312L227.086 513.874L232.043 506.64L236.999 500.479" />
          <path d="M249.323 820.487L251.601 819.415L253.744 817.272L255.753 813.789L257.494 809.101L259.236 803.207L260.843 796.108L262.183 788.071L263.388 778.828L264.326 768.782L265.13 757.798L265.665 746.01L265.933 733.553L266.067 720.559L265.933 706.896L265.665 692.966L265.13 678.633L264.326 664.166L263.388 649.566L262.183 635.099L260.843 620.632L259.236 606.567L257.494 592.771L255.753 579.375L253.744 566.65L251.601 554.461L249.323 543.209L246.912 532.627L244.501 523.116L242.09 514.409L239.545 506.908L237 500.479" />
          <path d="M298.751 808.699L306.119 804.145L313.084 798.519L319.514 791.687L325.14 783.918L330.23 775.077L334.516 765.433L338.133 754.851L340.946 743.465L342.955 731.409L344.16 718.818L344.562 705.557L344.16 692.028L342.955 678.231L340.946 664.3L338.133 650.101L334.516 636.037L330.23 622.106L325.14 608.443L319.514 595.048L313.084 582.188L306.119 569.865L298.751 558.077L290.848 547.093L282.543 536.913L273.836 527.537L264.862 519.232L255.753 511.864L246.377 505.569L237 500.479" />
          <path d="M365.861 760.209L373.228 750.162L379.657 739.179L384.881 727.659L389.034 715.603L391.981 703.012L393.722 690.019L394.392 676.758L393.722 663.363L391.981 649.833L389.034 636.304L384.881 623.043L379.657 609.916L373.228 597.191L365.861 584.733L357.556 572.946L348.313 561.694L338.133 551.246L327.283 541.467L315.629 532.627L303.44 524.724L290.848 517.624L277.721 511.73L264.326 506.908L250.663 503.158L237 500.479" />
          <path d="M386.489 578.036L379.791 566.785L372.022 556.068L363.315 546.022L353.537 536.914L342.955 528.609L331.569 521.375L319.514 515.08L306.654 509.856L293.393 505.703L279.73 502.622L265.665 500.747L251.333 500.077L237 500.479" />
          <path d="M301.162 499.139L291.25 496.326L280.936 494.718L270.22 494.316L259.236 495.254L248.118 497.263L237 500.478" />
          <path d="M261.245 487.754L256.557 487.888L251.869 489.093L246.912 491.639L241.956 495.523L237 500.479" />
          <path d="M227.088 486.815L229.499 488.289L231.91 491.102L234.455 495.254L237 500.478" />
          <path d="M183.152 494.852L191.457 492.709L200.164 491.905L209.139 492.173L218.247 493.781L227.624 496.46L237 500.478" />
          <path d="M116.445 537.315L125.688 528.876L135.868 521.241L146.718 514.811L158.372 509.319L170.561 505.033L183.153 501.684L196.28 499.675L209.675 498.737L223.338 499.005L237.001 500.479" />
          <path d="M82.0198 716.943L77.7333 704.485L74.6525 691.626L72.7772 678.499L72.1074 665.238L72.7772 651.843L74.6525 638.582L77.7333 625.321L82.0198 612.193L87.5117 599.468L94.2093 587.145L101.978 575.357L110.685 564.239L120.464 553.657L131.046 543.879L142.431 534.904L154.487 526.867L167.346 519.767L180.607 513.74L194.27 508.783L208.335 504.899L222.668 502.086L237.001 500.479" />
          <path d="M404.439 653.45L403.769 659.344L401.894 665.238L398.679 671.132L394.393 676.758L388.767 682.25L382.069 687.474L374.166 692.564L365.326 697.252L355.413 701.672L344.563 705.557L333.044 709.174L320.72 712.388L307.727 715.201L294.332 717.479L280.401 719.22L266.068 720.559L251.602 721.229L237.001 721.497L222.4 721.229L207.934 720.559L193.601 719.22L179.67 717.479L166.275 715.201L153.282 712.388L140.958 709.174L129.439 705.557L118.589 701.672L108.676 697.252L99.8355 692.564L91.9324 687.474L85.2349 682.25L79.609 676.758L75.3225 671.132L72.1077 665.238L70.2324 659.344" />
          <path d="M379.79 566.784L381.397 571.874L382.067 576.964L381.397 582.055L379.79 587.145L377.111 592.235L373.226 597.191L368.404 601.879L362.644 606.434L355.812 610.854L348.043 614.872L339.47 618.623L330.228 622.106L320.182 625.321L309.465 628L298.214 630.411L286.56 632.42L274.504 633.893L262.181 635.099L249.59 635.769L236.998 635.903L224.407 635.769L211.815 635.099L199.492 633.893L187.436 632.42L175.783 630.411L164.531 628L153.815 625.321L143.769 622.106L134.526 618.623L125.953 614.872L118.184 610.854L111.353 606.434L105.593 601.879L100.77 597.191L96.8859 592.235L94.2069 587.145L92.5994 582.055L91.9297 576.964L92.5994 571.874L94.2069 566.784" />
          <path d="M290.849 494.853L296.207 496.862L301.163 499.139L305.583 501.416L309.468 503.961L312.816 506.64L315.629 509.319L317.907 512.132L319.514 515.079L320.452 518.026L320.72 520.973L320.452 523.92L319.514 526.867L317.907 529.814L315.629 532.627L312.816 535.306L309.468 537.985L305.583 540.53L301.163 542.807L296.207 545.084L290.849 547.093L284.955 548.835L278.793 550.442L272.363 551.782L265.666 552.987L258.7 553.925L251.601 554.461L244.234 554.862L237 554.996L229.767 554.862L222.4 554.461L215.3 553.925L208.335 552.987L201.637 551.782L195.208 550.442L189.046 548.835L183.152 547.093L177.794 545.084L172.838 542.807L168.418 540.53L164.533 537.985L161.184 535.306L158.371 532.627L156.094 529.814L154.487 526.867L153.549 523.92L153.281 520.973L153.549 518.026L154.487 515.079L156.094 512.132L158.371 509.319L161.184 506.64L164.533 503.961L168.418 501.416L172.838 499.139L177.794 496.862L183.152 494.853" />
        </g>

        {/* Globe surface dots */}
        <g>
          <circle cx="122.472" cy="651.172" r="2.947" fill="white" fillOpacity="0.78" />
          <circle cx="137.608" cy="656.799" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="130.378" cy="632.687" r="3.081" fill="white" fillOpacity="0.79" />
          <circle cx="145.915" cy="638.18" r="3.081" fill="white" fillOpacity="0.83" />
          <circle cx="163.061" cy="642.734" r="3.215" fill="white" fillOpacity="0.85" />
          <circle cx="181.547" cy="646.216" r="3.215" fill="white" fillOpacity="0.87" />
          <circle cx="200.97" cy="648.763" r="3.349" fill="white" fillOpacity="0.89" />
          <circle cx="281.739" cy="647.824" r="3.349" fill="white" fillOpacity="0.88" />
          <circle cx="300.896" cy="644.743" r="3.215" fill="white" fillOpacity="0.87" />
          <circle cx="318.713" cy="640.858" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="335.186" cy="635.902" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="349.921" cy="630.009" r="2.947" fill="white" fillOpacity="0.78" />
          <circle cx="362.514" cy="623.58" r="2.813" fill="white" fillOpacity="0.74" />
          <circle cx="372.825" cy="616.346" r="2.679" fill="white" fillOpacity="0.69" />
          <circle cx="145.38" cy="616.479" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="161.99" cy="621.436" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="180.072" cy="625.32" r="3.215" fill="white" fillOpacity="0.87" />
          <circle cx="199.36" cy="628.134" r="3.349" fill="white" fillOpacity="0.88" />
          <circle cx="219.319" cy="629.741" r="3.349" fill="white" fillOpacity="0.89" />
          <circle cx="239.816" cy="630.143" r="3.349" fill="white" fillOpacity="0.9" />
          <circle cx="260.175" cy="629.34" r="3.349" fill="white" fillOpacity="0.89" />
          <circle cx="280.001" cy="627.464" r="3.349" fill="white" fillOpacity="0.88" />
          <circle cx="299.02" cy="624.383" r="3.215" fill="white" fillOpacity="0.86" />
          <circle cx="316.703" cy="620.23" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="332.776" cy="615.007" r="3.081" fill="white" fillOpacity="0.8" />
          <circle cx="346.841" cy="608.978" r="2.947" fill="white" fillOpacity="0.77" />
          <circle cx="358.629" cy="602.281" r="2.813" fill="white" fillOpacity="0.73" />
          <circle cx="367.87" cy="594.78" r="2.679" fill="white" fillOpacity="0.68" />
          <circle cx="374.436" cy="586.876" r="2.545" fill="white" fillOpacity="0.63" />
          <circle cx="378.186" cy="578.705" r="2.411" fill="white" fillOpacity="0.59" />
          <circle cx="151.942" cy="597.19" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="168.418" cy="602.147" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="205.924" cy="608.577" r="3.215" fill="white" fillOpacity="0.88" />
          <circle cx="226.017" cy="609.917" r="3.349" fill="white" fillOpacity="0.88" />
          <circle cx="246.513" cy="609.917" r="3.349" fill="white" fillOpacity="0.88" />
          <circle cx="266.738" cy="608.71" r="3.215" fill="white" fillOpacity="0.88" />
          <circle cx="286.16" cy="606.166" r="3.215" fill="white" fillOpacity="0.86" />
          <circle cx="304.377" cy="602.415" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="320.987" cy="597.594" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="335.588" cy="591.698" r="2.947" fill="white" fillOpacity="0.77" />
          <circle cx="347.643" cy="585.001" r="2.813" fill="white" fillOpacity="0.73" />
          <circle cx="357.023" cy="577.634" r="2.679" fill="white" fillOpacity="0.69" />
          <circle cx="363.449" cy="569.731" r="2.545" fill="white" fillOpacity="0.64" />
          <circle cx="366.665" cy="561.56" r="2.411" fill="white" fillOpacity="0.59" />
          <circle cx="366.801" cy="553.256" r="2.277" fill="white" fillOpacity="0.54" />
          <circle cx="149.8" cy="574.688" r="2.947" fill="white" fillOpacity="0.77" />
          <circle cx="164.534" cy="580.446" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="181.547" cy="585.002" r="3.215" fill="white" fillOpacity="0.83" />
          <circle cx="200.299" cy="588.351" r="3.215" fill="white" fillOpacity="0.85" />
          <circle cx="220.258" cy="590.226" r="3.215" fill="white" fillOpacity="0.86" />
          <circle cx="240.617" cy="590.762" r="3.215" fill="white" fillOpacity="0.87" />
          <circle cx="260.844" cy="589.69" r="3.215" fill="white" fillOpacity="0.86" />
          <circle cx="280.4" cy="587.278" r="3.215" fill="white" fillOpacity="0.85" />
          <circle cx="298.618" cy="583.528" r="3.081" fill="white" fillOpacity="0.82" />
          <circle cx="314.96" cy="578.572" r="3.081" fill="white" fillOpacity="0.79" />
          <circle cx="328.89" cy="572.41" r="2.947" fill="white" fillOpacity="0.76" />
          <circle cx="339.875" cy="565.444" r="2.813" fill="white" fillOpacity="0.71" />
          <circle cx="347.779" cy="557.809" r="2.679" fill="white" fillOpacity="0.67" />
          <circle cx="352.332" cy="549.639" r="2.545" fill="white" fillOpacity="0.62" />
          <circle cx="353.269" cy="541.334" r="2.411" fill="white" fillOpacity="0.57" />
          <circle cx="153.952" cy="554.461" r="2.813" fill="white" fillOpacity="0.74" />
          <circle cx="167.08" cy="560.756" r="2.947" fill="white" fillOpacity="0.77" />
          <circle cx="183.151" cy="565.98" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="201.505" cy="569.597" r="3.081" fill="white" fillOpacity="0.83" />
          <circle cx="221.195" cy="571.74" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="241.689" cy="572.276" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="261.783" cy="571.07" r="3.215" fill="white" fillOpacity="0.84" />
          <circle cx="281.071" cy="568.124" r="3.081" fill="white" fillOpacity="0.82" />
          <circle cx="298.348" cy="563.838" r="3.081" fill="white" fillOpacity="0.79" />
          <circle cx="313.22" cy="558.077" r="2.947" fill="white" fillOpacity="0.76" />
          <circle cx="325.008" cy="551.246" r="2.813" fill="white" fillOpacity="0.72" />
          <circle cx="333.044" cy="543.611" r="2.679" fill="white" fillOpacity="0.67" />
          <circle cx="337.195" cy="535.573" r="2.545" fill="white" fillOpacity="0.62" />
          <circle cx="337.331" cy="527.269" r="2.411" fill="white" fillOpacity="0.57" />
          <circle cx="174.847" cy="543.744" r="2.947" fill="white" fillOpacity="0.75" />
          <circle cx="190.252" cy="549.237" r="2.947" fill="white" fillOpacity="0.78" />
          <circle cx="248.655" cy="554.729" r="3.081" fill="white" fillOpacity="0.81" />
          <circle cx="268.346" cy="552.585" r="3.081" fill="white" fillOpacity="0.8" />
          <circle cx="286.16" cy="548.567" r="2.947" fill="white" fillOpacity="0.77" />
          <circle cx="301.163" cy="542.807" r="2.813" fill="white" fillOpacity="0.74" />
          <circle cx="312.282" cy="535.841" r="2.813" fill="white" fillOpacity="0.7" />
          <circle cx="318.846" cy="528.072" r="2.545" fill="white" fillOpacity="0.65" />
        </g>

        {/* Front half of the discontinuous orbital ring + moon when in front of the globe */}
        <path
          d="M 455.65 554.08 A 224.86 48.5 -13.5 0 1 18.35 659.05"
          stroke="#B9F0FF"
          strokeOpacity="0.75"
          strokeWidth="1.25"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        {moon.isFront && moonNode}
      </g>
    </svg>
  );
}

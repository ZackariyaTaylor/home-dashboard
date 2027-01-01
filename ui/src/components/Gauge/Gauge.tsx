import { GaugeContainer, useGaugeState } from '@mui/x-charts/Gauge';
import styles from "./Gauge.module.css";

interface GaugeProps {
    maxValue: number;
    minValue: number;
    currValue: number;
    footerText: string;
}

const SECTIONS = [
    { to: 0.5769, color: '#2e7d32' },
    { to: 0.75, color: '#fbc02d' },
    { to: 1, color: '#d32f2f' },
];

function GaugeSections() {
    const { startAngle, endAngle, innerRadius, outerRadius, cx, cy } =
        useGaugeState();

    const point = (radius: number, angle: number) =>
        `${cx + radius * Math.sin(angle)} ${cy - radius * Math.cos(angle)}`;
    const angleAt = (fraction: number) =>
        startAngle + fraction * (endAngle - startAngle);

    return (
        <g>
            {SECTIONS.map((section, i) => {
                const a0 = angleAt(i === 0 ? 0 : SECTIONS[i - 1].to);
                const a1 = angleAt(section.to);
                const largeArc = a1 - a0 > Math.PI ? 1 : 0;

                const d = [
                    `M ${point(outerRadius, a0)}`,
                    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${point(outerRadius, a1)}`,
                    `L ${point(innerRadius, a1)}`,
                    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${point(innerRadius, a0)}`,
                    'Z',
                ].join(' ');

                return <path key={section.color} d={d} fill={section.color} />;
            })}
        </g>
    );
}

function GaugePointer() {
    const { valueAngle, outerRadius, cx, cy } = useGaugeState();

    if (valueAngle === null) {
        return null;
    }

    const target = {
        x: cx + outerRadius * Math.sin(valueAngle),
        y: cy - outerRadius * Math.cos(valueAngle),
    };
    return (
        <g>
            <circle cx={cx} cy={cy} r={5} fill="#212121" />
            <path
                d={`M ${cx} ${cy} L ${target.x} ${target.y}`}
                stroke="#212121"
                strokeWidth={3}
            />
        </g>
    );
}

function Gauge({ maxValue, minValue, currValue, footerText }: GaugeProps) {

    return (
        <div className={styles.gauge}>
            <GaugeContainer
                width={250}
                height={250}
                startAngle={-110}
                endAngle={110}
                value={(currValue / (maxValue - minValue)) * 100}
            >
                <GaugeSections />
                <GaugePointer />
            </GaugeContainer>
            {footerText}
        </div>
    );
}

export default Gauge;
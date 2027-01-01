import { GaugeContainer, useGaugeState } from '@mui/x-charts/Gauge';
import styles from "./Gauge.module.css";

interface Sections {
    to: number;
    colour: string;
}

interface GaugeProps {
    maxValue: number;
    minValue: number;
    currValue: number;
    footerText: string;
    sections: Sections[];
}

interface GaugeSectionsProps {
    sections: Sections[];
}

function GaugeSections({sections}: GaugeSectionsProps) {
    const { startAngle, endAngle, innerRadius, outerRadius, cx, cy } =
        useGaugeState();

    const point = (radius: number, angle: number) =>
        `${cx + radius * Math.sin(angle)} ${cy - radius * Math.cos(angle)}`;
    const angleAt = (fraction: number) =>
        startAngle + fraction * (endAngle - startAngle);

    return (
        <g>
            {sections.map((section, i) => {
                const a0 = angleAt(i === 0 ? 0 : sections[i - 1].to);
                const a1 = angleAt(section.to);
                const largeArc = a1 - a0 > Math.PI ? 1 : 0;

                const d = [
                    `M ${point(outerRadius, a0)}`,
                    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${point(outerRadius, a1)}`,
                    `L ${point(innerRadius, a1)}`,
                    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${point(innerRadius, a0)}`,
                    'Z',
                ].join(' ');

                return <path key={section.colour} d={d} fill={section.colour} />;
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

function Gauge({ maxValue, minValue, currValue, footerText, sections }: GaugeProps) {

    return (
        <div className={styles.gauge}>
            <GaugeContainer
                width={250}
                height={250}
                startAngle={-110}
                endAngle={110}
                value={(currValue / (maxValue - minValue)) * 100}
            >
                <GaugeSections sections={sections}/>
                <GaugePointer />
            </GaugeContainer>
            {footerText}
        </div>
    );
}

export default Gauge;
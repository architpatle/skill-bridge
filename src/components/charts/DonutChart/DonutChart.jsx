import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';

const DonutChart = () => {
    const data = [
        {
            name: 'Matched',
            value: 90
        },
        {
            name: 'Not Matched',
            value: 10
        }
    ]

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>

                <defs>
                    <linearGradient id="matchedGradient">
                        <stop offset="0%" stopColor="var(--color-primary-500)" />
                        <stop offset="100%" stopColor="var(--color-primary-700)" />
                    </linearGradient>
                </defs>

                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={100}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                    stroke='none'
                    cornerRadius={8}
                >
                    {data.map((entry, index) => (
                        <Cell
                            key={entry.name}
                            fill={index === 0 ? 'url(#matchedGradient)' : 'var(--color-primary-50)'} />
                    ))}

                    <Label
                        position="center"
                        content={({ viewBox }) => {
                            const { cx, cy } = viewBox;

                            return (
                                <text
                                    x={cx}
                                    y={cy}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                >
                                    <tspan
                                        x={cx}
                                        y={cy}
                                        fontSize="var(--font-size-3xl)"
                                        fontWeight="var(--font-weight-medium)"
                                        fill={data[0].value >= 75 ? 'var(--color-success)' :
                                            data[0].value >= 50 ? 'var(--color-warning)' : 'var(--color-error)'}
                                    >
                                        {data[0].value}%
                                    </tspan>
                                </text>
                            )
                        }}
                    />
                </Pie>


            </PieChart>
        </ResponsiveContainer >
    )
}

export default DonutChart

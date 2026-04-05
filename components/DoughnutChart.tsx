'use client'

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const DoughnutChart = ({ accounts }: DoughnutChartProps) => {
  const accountNames = accounts.map((a) => a.name)
  const balances = accounts.map((a) => a.currentBalance)

  const data = {
    datasets: [
      {
        label: 'Banks',
        data: balances,
        backgroundColor: [
          'rgba(124,58,237,0.9)',
          'rgba(79,70,229,0.9)',
          'rgba(37,99,235,0.9)',
          'rgba(13,148,136,0.9)',
        ],
        borderColor: 'rgba(255,255,255,0.06)',
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
    labels: accountNames,
  }

  return (
    <Doughnut
      data={data}
      options={{
        cutout: '65%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,8,25,0.9)',
            borderColor: 'rgba(124,58,237,0.4)',
            borderWidth: 1,
            titleColor: '#fff',
            bodyColor: 'rgba(255,255,255,0.7)',
          },
        },
      }}
    />
  )
}

export default DoughnutChart
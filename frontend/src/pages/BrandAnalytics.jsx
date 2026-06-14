import { useQuery } from '@tanstack/react-query'
import { TrendingUp, BarChart3, Clock, Target, Zap, Download } from 'lucide-react'
import axios from '../lib/axios'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'

export default function BrandAnalytics() {
  const { data, isLoading } = useQuery({
    queryKey: ['brand-analytics'],
    queryFn: async () => {
      const response = await axios.get('/brands/ads/analytics/')
      return response.data
    },
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const stats = [
    { label: 'Total Impressions', value: '124,567', change: '+12%', icon: BarChart3 },
    { label: 'Click-Through Rate', value: '3.2%', change: '+0.5%', icon: TrendingUp },
    { label: 'Best Time', value: '6-9 PM', icon: Clock },
    { label: 'Top Department', value: 'Engineering', icon: Target },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary">Brand Analytics</h1>
            <p className="text-gray-600 text-sm">AI-powered insights for your campaigns</p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <Card key={idx}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                  {stat.change && (
                    <Badge variant="success">{stat.change}</Badge>
                  )}
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Insights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              AI-Powered Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data?.recommendations?.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-sm text-gray-700">{rec}</p>
                </div>
              ))}
              {!data?.recommendations && (
                <>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Post between 6 PM - 9 PM for 40% higher engagement
                    </p>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Engineering and Sciences departments show highest CTR
                    </p>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Video ads perform 2.5x better than image ads
                    </p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Ad Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Ad Performance Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Projected Reach</span>
                  <span className="font-semibold">45,000 students</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Expected CTR</span>
                  <span className="font-semibold">4.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '70%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Engagement Score</span>
                  <span className="font-semibold">85/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-gray-700">
                🤖 AI Insight: Your ads perform best on Thursday and Friday evenings. 
                Consider increasing budget during these times for maximum ROI.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
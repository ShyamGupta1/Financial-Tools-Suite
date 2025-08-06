"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DebtPayoffCalculator from "./debt-payoff-calculator"
import EMICalculator from "./emi-calculator"
import LoanComparisonTool from "./loan-comparison-tool"
import MortgageCalculator from "./mortgage-calculator"
import PPFCalculator from "./ppf-calculator"
import SavingsCalculator from "./savings-calculator"
import SIPCalculator from "./sip-calculator"
import TaxCalculator from "./tax-calculator"
import { ThemeToggle } from "./theme-toggle" // Ensure this is a named import if ThemeToggle is exported as named
import { TrendingUp, PiggyBank, Target, Home, CreditCard, BarChart3, Calculator, Banknote } from "lucide-react"

export default function FinancialDashboard() {
  const [activeTab, setActiveTab] = useState("emi")

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const quickStats = [
    {
      title: "Average Home Loan Rate",
      value: "8.5%",
      change: "-0.2%",
      trend: "down",
      icon: Home,
      color: "text-blue-600",
    },
    {
      title: "Average Personal Loan Rate",
      value: "12.5%",
      change: "+0.1%",
      trend: "up",
      icon: CreditCard,
      color: "text-red-600",
    },
    {
      title: "PPF Current Rate",
      value: "7.1%",
      change: "0%",
      trend: "stable",
      icon: PiggyBank,
      color: "text-green-600",
    },
    {
      title: "NSC Current Rate",
      value: "6.8%",
      change: "0%",
      trend: "stable",
      icon: Target,
      color: "text-purple-600",
    },
  ]

  const popularCalculators = [
    {
      name: "EMI Calculator",
      description: "Calculate monthly installments for loans",
      icon: Calculator,
      usage: "95%",
      color: "bg-blue-500",
    },
    {
      name: "SIP Calculator",
      description: "Plan your mutual fund investments",
      icon: Target,
      usage: "88%",
      color: "bg-green-500",
    },
    {
      name: "PPF Calculator",
      description: "Calculate PPF maturity amount",
      icon: PiggyBank,
      usage: "76%",
      color: "bg-purple-500",
    },
    {
      name: "Tax Calculator",
      description: "Calculate income tax liability",
      icon: Banknote,
      usage: "82%",
      color: "bg-orange-500",
    },
  ]

  const financialTips = [
    {
      title: "Start SIP Early",
      description:
        "Starting a SIP of ₹5,000 at age 25 vs 35 can result in ₹50+ lakhs more at retirement due to compound interest.",
      category: "Investment",
    },
    {
      title: "PPF Tax Benefits",
      description:
        "PPF offers triple tax benefits - deduction under 80C, tax-free interest, and tax-free maturity amount.",
      category: "Tax Saving",
    },
    {
      title: "Emergency Fund",
      description:
        "Maintain 6-12 months of expenses as emergency fund in liquid investments like savings account or liquid funds.",
      category: "Planning",
    },
    {
      title: "Home Loan Prepayment",
      description:
        "Prepaying home loan can save lakhs in interest. Use our calculator to see the impact of extra payments.",
      category: "Loans",
    },
  ]

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-gray-100 p-4 dark:bg-gray-950">
      <header className="flex w-full max-w-6xl items-center justify-between py-4 px-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Financial Tools Suite</h1>
        <ThemeToggle />
      </header>
      <main className="flex w-full max-w-6xl flex-1 flex-col items-center justify-center py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 gap-1 h-auto flex-wrap">
            <TabsTrigger value="emi">EMI</TabsTrigger>
            <TabsTrigger value="sip">SIP</TabsTrigger>
            <TabsTrigger value="ppf">PPF</TabsTrigger>
            <TabsTrigger value="savings">Savings</TabsTrigger>
            <TabsTrigger value="mortgage">Mortgage</TabsTrigger>
            <TabsTrigger value="debt-payoff">Debt Payoff</TabsTrigger>
            <TabsTrigger value="tax">Tax</TabsTrigger>
            <TabsTrigger value="loan-comparison">Loan Comparison</TabsTrigger>
          </TabsList>
          <TabsContent value="emi" className="mt-4 flex justify-center">
            <EMICalculator />
          </TabsContent>
          <TabsContent value="sip" className="mt-4 flex justify-center">
            <SIPCalculator />
          </TabsContent>
          <TabsContent value="ppf" className="mt-4 flex justify-center">
            <PPFCalculator />
          </TabsContent>
          <TabsContent value="savings" className="mt-4 flex justify-center">
            <SavingsCalculator />
          </TabsContent>
          <TabsContent value="mortgage" className="mt-4 flex justify-center">
            <MortgageCalculator />
          </TabsContent>
          <TabsContent value="debt-payoff" className="mt-4 flex justify-center">
            <DebtPayoffCalculator />
          </TabsContent>
          <TabsContent value="tax" className="mt-4 flex justify-center">
            <TaxCalculator />
          </TabsContent>
          <TabsContent value="loan-comparison" className="mt-4 flex justify-center">
            <LoanComparisonTool />
          </TabsContent>
        </Tabs>
      </main>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <Badge
                  variant={stat.trend === "up" ? "destructive" : stat.trend === "down" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {stat.change}
                </Badge>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Calculators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Popular Calculators
            </CardTitle>
            <CardDescription>Most used financial tools by our users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {popularCalculators.map((calc, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${calc.color} text-white`}>
                  <calc.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{calc.name}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 truncate">{calc.description}</div>
                  <Progress value={Number.parseInt(calc.usage)} className="h-1 mt-1" />
                </div>
                <div className="text-sm font-medium">{calc.usage}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Financial Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Financial Tips
            </CardTitle>
            <CardDescription>Smart money tips for Indian investors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {financialTips.map((tip, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{tip.title}</h4>
                  <Badge variant="outline" className="text-xs">
                    {tip.category}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{tip.description}</p>
                {index < financialTips.length - 1 && <Separator className="mt-3" />}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Market Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Indian Financial Market Overview
          </CardTitle>
          <CardDescription>Current rates and trends in Indian financial markets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-green-800 dark:text-green-400 mb-2">Investment Options</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>PPF</span>
                  <span className="font-medium">7.1%</span>
                </div>
                <div className="flex justify-between">
                  <span>NSC</span>
                  <span className="font-medium">6.8%</span>
                </div>
                <div className="flex justify-between">
                  <span>ELSS (Avg)</span>
                  <span className="font-medium">12-15%</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-400 mb-2">Loan Rates</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Home Loan</span>
                  <span className="font-medium">8.5-9.5%</span>
                </div>
                <div className="flex justify-between">
                  <span>Personal Loan</span>
                  <span className="font-medium">11-16%</span>
                </div>
                <div className="flex justify-between">
                  <span>Car Loan</span>
                  <span className="font-medium">8.5-11%</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-purple-800 dark:text-purple-400 mb-2">Tax Limits (FY 2024-25)</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>80C Limit</span>
                  <span className="font-medium">₹1.5L</span>
                </div>
                <div className="flex justify-between">
                  <span>80D (Health)</span>
                  <span className="font-medium">₹25K-₹50K</span>
                </div>
                <div className="flex justify-between">
                  <span>NPS 80CCD(1B)</span>
                  <span className="font-medium">₹50K</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

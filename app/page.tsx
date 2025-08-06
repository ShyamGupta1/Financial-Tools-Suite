"use client"
import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Calculator,
  TrendingUp,
  PiggyBank,
  Home,
  CreditCard,
  Sun,
  Moon,
  Banknote,
  Target,
  TrendingDown,
  BarChart3,
} from "lucide-react"
import { useTheme } from "next-themes"
import DebtPayoffCalculator from "@/components/debt-payoff-calculator"
import LoanComparisonTool from "@/components/loan-comparison-tool"
import MortgageCalculator from "@/components/mortgage-calculator"
import SavingsCalculator from "@/components/savings-calculator"
import SIPCalculator from "@/components/sip-calculator"
import EMICalculator from "@/components/emi-calculator"
import PPFCalculator from "@/components/ppf-calculator"
import TaxCalculator from "@/components/tax-calculator"
import FinancialDashboard from "@/components/financial-dashboard"

export default function IndianFinancialToolsApp() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-all duration-500">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 p-2 sm:p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8 lg:mb-12">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex-1"></div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full w-8 h-8 sm:w-10 sm:h-10"
              >
                {theme === "dark" ? (
                  <Sun className="h-3 w-3 sm:h-4 sm:w-4" />
                ) : (
                  <Moon className="h-3 w-3 sm:h-4 sm:w-4" />
                )}
              </Button>
            </div>

            <div className="relative px-2 sm:px-4">
              <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-2 sm:mb-4 animate-fade-in">
                Indian Financial Tools Suite
              </h1>
              <p className="text-sm sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
                Comprehensive financial calculators designed for Indian investors. Make informed decisions about loans,
                investments, SIP, PPF, taxes, and more with our advanced calculation tools.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mt-4 sm:mt-8 max-w-2xl mx-auto px-2">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-gray-200/50 dark:border-gray-700/50">
                <Banknote className="h-4 w-4 sm:h-6 sm:w-6 text-green-600 mx-auto mb-1" />
                <p className="text-xs font-medium">INR Currency</p>
              </div>
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-gray-200/50 dark:border-gray-700/50">
                <Target className="h-4 w-4 sm:h-6 sm:w-6 text-blue-600 mx-auto mb-1" />
                <p className="text-xs font-medium">SIP & PPF</p>
              </div>
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-gray-200/50 dark:border-gray-700/50">
                <BarChart3 className="h-4 w-4 sm:h-6 sm:w-6 text-purple-600 mx-auto mb-1" />
                <p className="text-xs font-medium">Tax Calculator</p>
              </div>
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-2 sm:p-3 border border-gray-200/50 dark:border-gray-700/50">
                <TrendingUp className="h-4 w-4 sm:h-6 sm:w-6 text-orange-600 mx-auto mb-1" />
                <p className="text-xs font-medium">Live Charts</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="dashboard" className="w-full">
            {/* Mobile-first responsive tabs */}
            <div className="overflow-x-auto mb-4 sm:mb-8">
              <TabsList className="inline-flex w-max min-w-full sm:grid sm:grid-cols-5 lg:grid-cols-9 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
                <TabsTrigger
                  value="dashboard"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
                  Dashboard
                </TabsTrigger>
                <TabsTrigger
                  value="emi"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <Calculator className="h-3 w-3 sm:h-4 sm:w-4" />
                  EMI
                </TabsTrigger>
                <TabsTrigger
                  value="sip"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <Target className="h-3 w-3 sm:h-4 sm:w-4" />
                  SIP
                </TabsTrigger>
                <TabsTrigger
                  value="ppf"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <PiggyBank className="h-3 w-3 sm:h-4 sm:w-4" />
                  PPF
                </TabsTrigger>
                <TabsTrigger
                  value="tax"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <Banknote className="h-3 w-3 sm:h-4 sm:w-4" />
                  Tax
                </TabsTrigger>
                <TabsTrigger
                  value="debt-payoff"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
                  Debt
                </TabsTrigger>
                <TabsTrigger
                  value="loan-comparison"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
                  Compare
                </TabsTrigger>
                <TabsTrigger
                  value="mortgage"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <Home className="h-3 w-3 sm:h-4 sm:w-4" />
                  Home
                </TabsTrigger>
                <TabsTrigger
                  value="savings"
                  className="flex items-center gap-1 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3"
                >
                  <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4" />
                  Savings
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="animate-fade-in">
              <TabsContent value="dashboard">
                <FinancialDashboard />
              </TabsContent>

              <TabsContent value="emi">
                <EMICalculator />
              </TabsContent>

              <TabsContent value="sip">
                <SIPCalculator />
              </TabsContent>

              <TabsContent value="ppf">
                <PPFCalculator />
              </TabsContent>

              <TabsContent value="tax">
                <TaxCalculator />
              </TabsContent>

              <TabsContent value="debt-payoff">
                <DebtPayoffCalculator />
              </TabsContent>

              <TabsContent value="loan-comparison">
                <LoanComparisonTool />
              </TabsContent>

              <TabsContent value="mortgage">
                <MortgageCalculator />
              </TabsContent>

              <TabsContent value="savings">
                <SavingsCalculator />
              </TabsContent>
            </div>
          </Tabs>

          {/* Footer */}
          <footer className="mt-8 sm:mt-16 text-center px-2">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-gray-200/50 dark:border-gray-700/50">
              <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm mb-2">
                © 2024 Indian Financial Tools Suite. Made with ❤️ for Indian Investors
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                All calculations are estimates and should not be considered as financial advice. Please consult with a
                financial advisor for personalized guidance.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

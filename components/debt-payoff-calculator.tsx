"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function DebtPayoffCalculator() {
  const [principal, setPrincipal] = useState<number>(0)
  const [interestRate, setInterestRate] = useState<number>(0)
  const [minPayment, setMinPayment] = useState<number>(0)
  const [extraPayment, setExtraPayment] = useState<number>(0)
  const [result, setResult] = useState<{
    months: number
    totalPaid: number
    interestPaid: number
    monthsSaved: number
    interestSaved: number
  } | null>(null)

  const calculatePayoff = () => {
    let currentPrincipal = principal
    let totalPaid = 0
    let totalInterestPaid = 0
    let months = 0
    const monthlyInterestRate = interestRate / 100 / 12

    // Calculate without extra payment first
    let originalPrincipal = principal
    let originalTotalPaid = 0
    let originalTotalInterestPaid = 0
    let originalMonths = 0

    if (minPayment > 0 && monthlyInterestRate >= 0) {
      while (originalPrincipal > 0) {
        const interestForMonth = originalPrincipal * monthlyInterestRate
        const paymentAmount = Math.min(originalPrincipal + interestForMonth, minPayment)

        if (paymentAmount <= interestForMonth && originalPrincipal > 0) {
          // Payment is not covering interest, debt will never be paid off
          originalMonths = Number.POSITIVE_INFINITY
          break
        }

        originalPrincipal -= paymentAmount - interestForMonth
        originalTotalPaid += paymentAmount
        originalTotalInterestPaid += interestForMonth
        originalMonths++
        if (originalMonths > 1200) {
          // Cap to prevent infinite loops for very small payments
          originalMonths = Number.POSITIVE_INFINITY
          break
        }
      }
    } else if (principal > 0) {
      originalMonths = Number.POSITIVE_INFINITY // If no payment or negative interest, it won't be paid off
    }

    // Calculate with extra payment
    if (minPayment + extraPayment > 0 && monthlyInterestRate >= 0) {
      while (currentPrincipal > 0) {
        const interestForMonth = currentPrincipal * monthlyInterestRate
        const paymentAmount = Math.min(currentPrincipal + interestForMonth, minPayment + extraPayment)

        if (paymentAmount <= interestForMonth && currentPrincipal > 0) {
          // Payment is not covering interest, debt will never be paid off
          months = Number.POSITIVE_INFINITY
          break
        }

        currentPrincipal -= paymentAmount - interestForMonth
        totalPaid += paymentAmount
        totalInterestPaid += interestForMonth
        months++
        if (months > 1200) {
          // Cap to prevent infinite loops for very small payments
          months = Number.POSITIVE_INFINITY
          break
        }
      }
    } else if (principal > 0) {
      months = Number.POSITIVE_INFINITY // If no payment or negative interest, it won't be paid off
    }

    const monthsSaved = originalMonths === Number.POSITIVE_INFINITY ? 0 : originalMonths - months
    const interestSaved =
      originalTotalInterestPaid === Number.POSITIVE_INFINITY ? 0 : originalTotalInterestPaid - totalInterestPaid

    setResult({
      months,
      totalPaid,
      interestPaid: totalInterestPaid,
      monthsSaved: monthsSaved > 0 ? monthsSaved : 0,
      interestSaved: interestSaved > 0 ? interestSaved : 0,
    })
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Debt Payoff Calculator</CardTitle>
        <CardDescription>Calculate how quickly you can pay off your debt with extra payments.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="principal">Current Principal ($)</Label>
          <Input
            id="principal"
            type="number"
            placeholder="10000"
            value={principal}
            onChange={(e) => setPrincipal(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="interestRate">Annual Interest Rate (%)</Label>
          <Input
            id="interestRate"
            type="number"
            placeholder="5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="minPayment">Minimum Monthly Payment ($)</Label>
          <Input
            id="minPayment"
            type="number"
            placeholder="200"
            value={minPayment}
            onChange={(e) => setMinPayment(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="extraPayment">Extra Monthly Payment ($)</Label>
          <Input
            id="extraPayment"
            type="number"
            placeholder="50"
            value={extraPayment}
            onChange={(e) => setExtraPayment(Number.parseFloat(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={calculatePayoff} className="w-full">
          Calculate Payoff
        </Button>
        {result && (
          <div className="grid gap-2 w-full text-sm">
            <div className="flex justify-between">
              <span>Time to Payoff:</span>
              <span className="font-medium">
                {result.months === Number.POSITIVE_INFINITY ? "Never" : `${result.months} months`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Total Paid:</span>
              <span className="font-medium">${result.totalPaid.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest Paid:</span>
              <span className="font-medium">${result.interestPaid.toFixed(2)}</span>
            </div>
            {result.monthsSaved > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Months Saved:</span>
                <span className="font-medium">{result.monthsSaved} months</span>
              </div>
            )}
            {result.interestSaved > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Interest Saved:</span>
                <span className="font-medium">${result.interestSaved.toFixed(2)}</span>
              </div>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

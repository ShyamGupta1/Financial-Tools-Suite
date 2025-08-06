"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function SavingsCalculator() {
  const [initialDeposit, setInitialDeposit] = useState<number>(0)
  const [monthlyContribution, setMonthlyContribution] = useState<number>(0)
  const [interestRate, setInterestRate] = useState<number>(0)
  const [tenure, setTenure] = useState<number>(0)
  const [futureValue, setFutureValue] = useState<number | null>(null)
  const [totalContributions, setTotalContributions] = useState<number | null>(null)
  const [totalInterestEarned, setTotalInterestEarned] = useState<number | null>(null)

  const calculateSavings = () => {
    if (initialDeposit < 0 || monthlyContribution < 0 || interestRate < 0 || tenure <= 0) {
      setFutureValue(null)
      setTotalContributions(null)
      setTotalInterestEarned(null)
      return
    }

    const monthlyInterestRate = interestRate / 100 / 12
    const numberOfMonths = tenure * 12

    let fv = initialDeposit
    let totalCont = initialDeposit

    for (let i = 0; i < numberOfMonths; i++) {
      fv = fv * (1 + monthlyInterestRate) + monthlyContribution
      totalCont += monthlyContribution
    }

    const calculatedInterest = fv - totalCont

    setFutureValue(fv)
    setTotalContributions(totalCont)
    setTotalInterestEarned(calculatedInterest)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Savings Calculator</CardTitle>
        <CardDescription>Calculate the future value of your savings.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="initialDeposit">Initial Deposit ($)</Label>
          <Input
            id="initialDeposit"
            type="number"
            placeholder="1000"
            value={initialDeposit}
            onChange={(e) => setInitialDeposit(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="monthlyContribution">Monthly Contribution ($)</Label>
          <Input
            id="monthlyContribution"
            type="number"
            placeholder="100"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number.parseFloat(e.target.value))}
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
          <Label htmlFor="tenure">Tenure (Years)</Label>
          <Input
            id="tenure"
            type="number"
            placeholder="10"
            value={tenure}
            onChange={(e) => setTenure(Number.parseFloat(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={calculateSavings} className="w-full">
          Calculate Savings
        </Button>
        {futureValue !== null && (
          <div className="grid gap-2 w-full text-sm">
            <div className="flex justify-between">
              <span>Total Contributions:</span>
              <span className="font-medium">${totalContributions?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest Earned:</span>
              <span className="font-medium">${totalInterestEarned?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Future Value:</span>
              <span className="font-medium">${futureValue.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

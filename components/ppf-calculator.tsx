"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function PPFCalculator() {
  const [annualInvestment, setAnnualInvestment] = useState<number>(0)
  const [interestRate, setInterestRate] = useState<number>(7.1) // Default PPF rate
  const [tenure, setTenure] = useState<number>(15) // Default PPF tenure
  const [maturityAmount, setMaturityAmount] = useState<number | null>(null)
  const [totalInvestment, setTotalInvestment] = useState<number | null>(null)
  const [totalInterestEarned, setTotalInterestEarned] = useState<number | null>(null)

  const calculatePPF = () => {
    if (annualInvestment <= 0 || interestRate <= 0 || tenure <= 0) {
      setMaturityAmount(null)
      setTotalInvestment(null)
      setTotalInterestEarned(null)
      return
    }

    let currentAmount = 0
    let totalInvested = 0
    const monthlyInterestRate = interestRate / 100 / 12

    for (let year = 1; year <= tenure; year++) {
      currentAmount += annualInvestment // Add annual investment
      totalInvested += annualInvestment
      // Calculate interest for the year on the current balance
      // PPF interest is calculated monthly on the lowest balance between 5th and last day of the month
      // For simplicity, we'll approximate annual compounding here.
      // A more precise calculation would involve monthly interest accrual.
      currentAmount *= 1 + interestRate / 100
    }

    const calculatedTotalInterest = currentAmount - totalInvested

    setMaturityAmount(currentAmount)
    setTotalInvestment(totalInvested)
    setTotalInterestEarned(calculatedTotalInterest)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>PPF Calculator</CardTitle>
        <CardDescription>Calculate the maturity amount for your Public Provident Fund (PPF).</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="annualInvestment">Annual Investment ($)</Label>
          <Input
            id="annualInvestment"
            type="number"
            placeholder="150000"
            value={annualInvestment}
            onChange={(e) => setAnnualInvestment(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="interestRate">Annual Interest Rate (%)</Label>
          <Input
            id="interestRate"
            type="number"
            placeholder="7.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="tenure">Tenure (Years)</Label>
          <Input
            id="tenure"
            type="number"
            placeholder="15"
            value={tenure}
            onChange={(e) => setTenure(Number.parseFloat(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={calculatePPF} className="w-full">
          Calculate PPF
        </Button>
        {maturityAmount !== null && (
          <div className="grid gap-2 w-full text-sm">
            <div className="flex justify-between">
              <span>Total Investment:</span>
              <span className="font-medium">${totalInvestment?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest Earned:</span>
              <span className="font-medium">${totalInterestEarned?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Maturity Amount:</span>
              <span className="font-medium">${maturityAmount.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

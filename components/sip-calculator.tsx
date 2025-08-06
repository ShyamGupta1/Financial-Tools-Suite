"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function SIPCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(0)
  const [expectedReturnRate, setExpectedReturnRate] = useState<number>(0)
  const [tenure, setTenure] = useState<number>(0)
  const [maturityAmount, setMaturityAmount] = useState<number | null>(null)
  const [totalInvestment, setTotalInvestment] = useState<number | null>(null)
  const [totalInterestEarned, setTotalInterestEarned] = useState<number | null>(null)

  const calculateSIP = () => {
    if (monthlyInvestment <= 0 || expectedReturnRate < 0 || tenure <= 0) {
      setMaturityAmount(null)
      setTotalInvestment(null)
      setTotalInterestEarned(null)
      return
    }

    const monthlyRate = expectedReturnRate / 100 / 12
    const numberOfMonths = tenure * 12

    const calculatedMaturityAmount =
      monthlyInvestment * ((Math.pow(1 + monthlyRate, numberOfMonths) - 1) / monthlyRate) * (1 + monthlyRate) // For beginning of period investment

    const calculatedTotalInvestment = monthlyInvestment * numberOfMonths
    const calculatedTotalInterest = calculatedMaturityAmount - calculatedTotalInvestment

    setMaturityAmount(calculatedMaturityAmount)
    setTotalInvestment(calculatedTotalInvestment)
    setTotalInterestEarned(calculatedTotalInterest)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>SIP Calculator</CardTitle>
        <CardDescription>Calculate the maturity amount for your Systematic Investment Plan (SIP).</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="monthlyInvestment">Monthly Investment ($)</Label>
          <Input
            id="monthlyInvestment"
            type="number"
            placeholder="5000"
            value={monthlyInvestment}
            onChange={(e) => setMonthlyInvestment(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="expectedReturnRate">Expected Annual Return Rate (%)</Label>
          <Input
            id="expectedReturnRate"
            type="number"
            placeholder="12"
            value={expectedReturnRate}
            onChange={(e) => setExpectedReturnRate(Number.parseFloat(e.target.value))}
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
        <Button onClick={calculateSIP} className="w-full">
          Calculate SIP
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

"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(0)
  const [interestRate, setInterestRate] = useState<number>(0)
  const [loanTenure, setLoanTenure] = useState<number>(0)
  const [emi, setEmi] = useState<number | null>(null)
  const [totalInterest, setTotalInterest] = useState<number | null>(null)
  const [totalPayment, setTotalPayment] = useState<number | null>(null)

  const calculateMortgage = () => {
    if (loanAmount <= 0 || interestRate < 0 || loanTenure <= 0) {
      setEmi(null)
      setTotalInterest(null)
      setTotalPayment(null)
      return
    }

    const monthlyInterestRate = interestRate / 100 / 12
    const numberOfPayments = loanTenure * 12

    if (monthlyInterestRate === 0) {
      const calculatedEmi = loanAmount / numberOfPayments
      setEmi(calculatedEmi)
      setTotalInterest(0)
      setTotalPayment(loanAmount)
    } else {
      const calculatedEmi =
        (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1)
      setEmi(calculatedEmi)
      setTotalPayment(calculatedEmi * numberOfPayments)
      setTotalInterest(calculatedEmi * numberOfPayments - loanAmount)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Mortgage Calculator</CardTitle>
        <CardDescription>Calculate your estimated monthly mortgage payment.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="loanAmount">Loan Amount ($)</Label>
          <Input
            id="loanAmount"
            type="number"
            placeholder="300000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="interestRate">Annual Interest Rate (%)</Label>
          <Input
            id="interestRate"
            type="number"
            placeholder="4.5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="loanTenure">Loan Tenure (Years)</Label>
          <Input
            id="loanTenure"
            type="number"
            placeholder="30"
            value={loanTenure}
            onChange={(e) => setLoanTenure(Number.parseFloat(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={calculateMortgage} className="w-full">
          Calculate Mortgage
        </Button>
        {emi !== null && (
          <div className="grid gap-2 w-full text-sm">
            <div className="flex justify-between">
              <span>Monthly Payment:</span>
              <span className="font-medium">${emi.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Interest Payable:</span>
              <span className="font-medium">${totalInterest?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Payment:</span>
              <span className="font-medium">${totalPayment?.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

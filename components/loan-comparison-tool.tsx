"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function LoanComparisonTool() {
  const [loanAmount, setLoanAmount] = useState<number>(0)
  const [loan1InterestRate, setLoan1InterestRate] = useState<number>(0)
  const [loan1Tenure, setLoan1Tenure] = useState<number>(0)
  const [loan2InterestRate, setLoan2InterestRate] = useState<number>(0)
  const [loan2Tenure, setLoan2Tenure] = useState<number>(0)
  const [results, setResults] = useState<{
    loan1Emi: number | null
    loan1TotalInterest: number | null
    loan1TotalPayment: number | null
    loan2Emi: number | null
    loan2TotalInterest: number | null
    loan2TotalPayment: number | null
  } | null>(null)

  const calculateEMI = (amount: number, rate: number, tenure: number) => {
    if (amount <= 0 || rate < 0 || tenure <= 0) {
      return { emi: null, totalInterest: null, totalPayment: null }
    }

    const monthlyInterestRate = rate / 100 / 12
    const numberOfPayments = tenure * 12

    if (monthlyInterestRate === 0) {
      const emi = amount / numberOfPayments
      return { emi, totalInterest: 0, totalPayment: amount }
    } else {
      const emi =
        (amount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1)
      const totalPayment = emi * numberOfPayments
      const totalInterest = totalPayment - amount
      return { emi, totalInterest, totalPayment }
    }
  }

  const compareLoans = () => {
    const loan1Results = calculateEMI(loanAmount, loan1InterestRate, loan1Tenure)
    const loan2Results = calculateEMI(loanAmount, loan2InterestRate, loan2Tenure)

    setResults({
      loan1Emi: loan1Results.emi,
      loan1TotalInterest: loan1Results.totalInterest,
      loan1TotalPayment: loan1Results.totalPayment,
      loan2Emi: loan2Results.emi,
      loan2TotalInterest: loan2Results.totalInterest,
      loan2TotalPayment: loan2Results.totalPayment,
    })
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Loan Comparison Tool</CardTitle>
        <CardDescription>Compare two loans side-by-side to find the best option.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="loanAmount">Loan Amount ($)</Label>
          <Input
            id="loanAmount"
            type="number"
            placeholder="100000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4">
            <CardTitle className="text-lg mb-4">Loan 1</CardTitle>
            <div className="grid gap-2 mb-4">
              <Label htmlFor="loan1InterestRate">Annual Interest Rate (%)</Label>
              <Input
                id="loan1InterestRate"
                type="number"
                placeholder="8"
                value={loan1InterestRate}
                onChange={(e) => setLoan1InterestRate(Number.parseFloat(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="loan1Tenure">Loan Tenure (Years)</Label>
              <Input
                id="loan1Tenure"
                type="number"
                placeholder="5"
                value={loan1Tenure}
                onChange={(e) => setLoan1Tenure(Number.parseFloat(e.target.value))}
              />
            </div>
          </Card>
          <Card className="p-4">
            <CardTitle className="text-lg mb-4">Loan 2</CardTitle>
            <div className="grid gap-2 mb-4">
              <Label htmlFor="loan2InterestRate">Annual Interest Rate (%)</Label>
              <Input
                id="loan2InterestRate"
                type="number"
                placeholder="7.5"
                value={loan2InterestRate}
                onChange={(e) => setLoan2InterestRate(Number.parseFloat(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="loan2Tenure">Loan Tenure (Years)</Label>
              <Input
                id="loan2Tenure"
                type="number"
                placeholder="7"
                value={loan2Tenure}
                onChange={(e) => setLoan2Tenure(Number.parseFloat(e.target.value))}
              />
            </div>
          </Card>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={compareLoans} className="w-full">
          Compare Loans
        </Button>
        {results && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-sm">
            <div className="grid gap-2">
              <h3 className="font-semibold text-base">Loan 1 Results:</h3>
              <div className="flex justify-between">
                <span>Monthly EMI:</span>
                <span className="font-medium">
                  {results.loan1Emi !== null ? `$${results.loan1Emi.toFixed(2)}` : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest:</span>
                <span className="font-medium">
                  {results.loan1TotalInterest !== null ? `$${results.loan1TotalInterest.toFixed(2)}` : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Payment:</span>
                <span className="font-medium">
                  {results.loan1TotalPayment !== null ? `$${results.loan1TotalPayment.toFixed(2)}` : "N/A"}
                </span>
              </div>
            </div>
            <div className="grid gap-2">
              <h3 className="font-semibold text-base">Loan 2 Results:</h3>
              <div className="flex justify-between">
                <span>Monthly EMI:</span>
                <span className="font-medium">
                  {results.loan2Emi !== null ? `$${results.loan2Emi.toFixed(2)}` : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Interest:</span>
                <span className="font-medium">
                  {results.loan2TotalInterest !== null ? `$${results.loan2TotalInterest.toFixed(2)}` : "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Payment:</span>
                <span className="font-medium">
                  {results.loan2TotalPayment !== null ? `$${results.loan2TotalPayment.toFixed(2)}` : "N/A"}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function TaxCalculator() {
  const [income, setIncome] = useState<number>(0)
  const [deductions, setDeductions] = useState<number>(0)
  const [taxableIncome, setTaxableIncome] = useState<number | null>(null)
  const [taxAmount, setTaxAmount] = useState<number | null>(null)
  const [taxRegime, setTaxRegime] = useState<"old" | "new">("old") // 'old' or 'new'

  const calculateTax = () => {
    const netTaxableIncome = Math.max(0, income - deductions)
    setTaxableIncome(netTaxableIncome)

    let calculatedTax = 0

    if (taxRegime === "old") {
      // Simplified Old Regime (example for illustrative purposes, actual slabs vary by country/year)
      if (netTaxableIncome <= 250000) {
        calculatedTax = 0
      } else if (netTaxableIncome <= 500000) {
        calculatedTax = (netTaxableIncome - 250000) * 0.05
      } else if (netTaxableIncome <= 1000000) {
        calculatedTax = 12500 + (netTaxableIncome - 500000) * 0.2
      } else {
        calculatedTax = 112500 + (netTaxableIncome - 1000000) * 0.3
      }
    } else {
      // Simplified New Regime (example for illustrative purposes, actual slabs vary by country/year)
      if (netTaxableIncome <= 300000) {
        calculatedTax = 0
      } else if (netTaxableIncome <= 600000) {
        calculatedTax = (netTaxableIncome - 300000) * 0.05
      } else if (netTaxableIncome <= 900000) {
        calculatedTax = 15000 + (netTaxableIncome - 600000) * 0.1
      } else if (netTaxableIncome <= 1200000) {
        calculatedTax = 45000 + (netTaxableIncome - 900000) * 0.15
      } else if (netTaxableIncome <= 1500000) {
        calculatedTax = 90000 + (netTaxableIncome - 1200000) * 0.2
      } else {
        calculatedTax = 150000 + (netTaxableIncome - 1500000) * 0.3
      }
    }

    setTaxAmount(calculatedTax)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Tax Calculator</CardTitle>
        <CardDescription>Estimate your income tax based on different regimes.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="income">Annual Income ($)</Label>
          <Input
            id="income"
            type="number"
            placeholder="500000"
            value={income}
            onChange={(e) => setIncome(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="deductions">Deductions/Exemptions ($)</Label>
          <Input
            id="deductions"
            type="number"
            placeholder="100000"
            value={deductions}
            onChange={(e) => setDeductions(Number.parseFloat(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="taxRegime">Tax Regime</Label>
          <Select value={taxRegime} onValueChange={(value: "old" | "new") => setTaxRegime(value)}>
            <SelectTrigger id="taxRegime">
              <SelectValue placeholder="Select regime" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="old">Old Regime</SelectItem>
              <SelectItem value="new">New Regime</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={calculateTax} className="w-full">
          Calculate Tax
        </Button>
        {taxAmount !== null && (
          <div className="grid gap-2 w-full text-sm">
            <div className="flex justify-between">
              <span>Taxable Income:</span>
              <span className="font-medium">${taxableIncome?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax:</span>
              <span className="font-medium">${taxAmount.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}

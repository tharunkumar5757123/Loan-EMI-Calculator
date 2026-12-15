export function calculateEmi(principal, annualRate, tenureYears) {
  const monthlyRate = annualRate / 12 / 100
  const months = tenureYears * 12

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(tenureYears) ||
    principal <= 0 ||
    annualRate < 0 ||
    tenureYears <= 0
  ) {
    return null
  }

  if (monthlyRate === 0) {
    const emi = principal / months
    return {
      emi,
      totalPayment: emi * months,
      totalInterest: 0,
    }
  }

  const compoundFactor = (1 + monthlyRate) ** months
  const emi =
    (principal * monthlyRate * compoundFactor) / (compoundFactor - 1)
  const totalPayment = emi * months

  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  }
}

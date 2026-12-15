import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateEmi } from './emi.js'

test('calculates EMI, total payment and interest', () => {
  const result = calculateEmi(500000, 10.5, 5)

  assert.equal(Math.round(result.emi), 10747)
  assert.equal(Math.round(result.totalPayment), 644817)
  assert.equal(Math.round(result.totalInterest), 144817)
})

test('handles a zero interest rate', () => {
  const result = calculateEmi(120000, 0, 2)

  assert.equal(result.emi, 5000)
  assert.equal(result.totalPayment, 120000)
  assert.equal(result.totalInterest, 0)
})

test('rejects invalid inputs', () => {
  assert.equal(calculateEmi(0, 10, 5), null)
  assert.equal(calculateEmi(100000, -1, 5), null)
  assert.equal(calculateEmi(100000, 10, 0), null)
  assert.equal(calculateEmi(Number.NaN, 10, 5), null)
})

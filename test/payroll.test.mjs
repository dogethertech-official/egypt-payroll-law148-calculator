import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateEgyptSocialInsurance,
  calculateEgyptNetSalary,
  calculateEgyptOvertime,
} from '../src/index.mjs'

test('Law 148/2019 caps insurable wage at NOSI ceiling', () => {
  const res = calculateEgyptSocialInsurance({
    grossMonthlyEgp: 30000,
    insurableFloorEgp: 2300,
    insurableCeilingEgp: 14500,
  })
  assert.equal(res.insurableWageEgp, 14500)
  assert.equal(res.employeeShareEgp, 1595)
  assert.equal(res.employerShareEgp, 2719)
})

test('Law 148/2019 applies NOSI floor for low salaries', () => {
  const res = calculateEgyptSocialInsurance({
    grossMonthlyEgp: 1500,
    insurableFloorEgp: 2300,
    insurableCeilingEgp: 14500,
  })
  assert.equal(res.insurableWageEgp, 2300)
  assert.equal(res.employeeShareEgp, 253)
})

test('Full net salary & company cost breakdown for 30,000 EGP gross', () => {
  const res = calculateEgyptNetSalary({
    grossMonthlyEgp: 30000,
    insurableFloorEgp: 2300,
    insurableCeilingEgp: 14500,
  })
  assert.equal(res.employeeShareEgp, 1595)
  assert.equal(res.employerShareEgp, 2719)
  assert.equal(res.monthlyTaxEgp, 4745)
  assert.equal(res.netSalaryEgp, 23660)
  assert.equal(res.totalCompanyCostEgp, 32719)
})

test('Labor Law 12/2003 overtime multipliers', () => {
  const res = calculateEgyptOvertime({
    hourlyWageEgp: 100,
    daytimeHours: 2,
    nighttimeHours: 2,
    holidayHours: 1,
  })
  assert.equal(res.daytimeOvertimeEgp, 270)
  assert.equal(res.nighttimeOvertimeEgp, 340)
  assert.equal(res.holidayOvertimeEgp, 200)
  assert.equal(res.totalOvertimeEgp, 810)
})

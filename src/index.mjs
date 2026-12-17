/**
 * @dogethertech/egypt-payroll-law148-calculator
 * Zero-dependency educational/engineering estimator for Egyptian payroll rules:
 * - Social Insurance & Pensions Law No. 148/2019 (11% employee / 18.75% employer on bounded insurable wage)
 * - Income Tax Law No. 91/2005 as amended by Law No. 7/2024 (20,000 EGP personal exemption + progressive brackets)
 * - Labor Law No. 12/2003 overtime multipliers (35% daytime, 70% nighttime, 100% weekly rest/holiday)
 *
 * Interactive Web Calculator: https://dogethertech.com/hr-payroll-software#egypt-payroll-tax-calculator
 * Maintained by DoGether Tech (https://dogethertech.com)
 */

export const EGYPT_SOCIAL_INSURANCE_RATES = Object.freeze({
  employeeRate: 0.11,
  employerRate: 0.1875,
})

export const EGYPT_OVERTIME_MULTIPLIERS = Object.freeze({
  daytime: 1.35,
  nighttime: 1.7,
  weeklyRestOrHoliday: 2.0,
})

/**
 * Computes Egyptian monthly social insurance shares under Law No. 148/2019.
 * Pass the active annual NOSI floor/ceiling (updated every January under Article 2).
 */
export function calculateEgyptSocialInsurance({
  grossMonthlyEgp,
  insurableFloorEgp = 2300,
  insurableCeilingEgp = 14500,
}) {
  const safeGross = Math.max(0, Number(grossMonthlyEgp) || 0)
  const floor = Math.max(0, Number(insurableFloorEgp) || 0)
  const ceiling = Math.max(floor, Number(insurableCeilingEgp) || floor)

  const insurableWageEgp =
    safeGross === 0 ? 0 : Math.min(Math.max(safeGross, floor), ceiling)

  const employeeShareEgp = Math.round(insurableWageEgp * EGYPT_SOCIAL_INSURANCE_RATES.employeeRate)
  const employerShareEgp = Math.round(insurableWageEgp * EGYPT_SOCIAL_INSURANCE_RATES.employerRate)

  return {
    insurableWageEgp,
    employeeShareEgp,
    employerShareEgp,
    totalSocialInsuranceEgp: employeeShareEgp + employerShareEgp,
  }
}

/**
 * Estimates annual and monthly Egyptian payroll income tax under Law No. 91/2005
 * as amended by Law No. 7/2024 (personal annual exemption = 20,000 EGP).
 */
export function calculateEgyptPayrollTax({
  grossMonthlyEgp,
  employeeInsuranceEgp,
  annualPersonalExemptionEgp = 20000,
}) {
  const safeGross = Math.max(0, Number(grossMonthlyEgp) || 0)
  const safeIns = Math.max(0, Number(employeeInsuranceEgp) || 0)
  const annualTaxableBaseEgp = Math.max(
    0,
    (safeGross - safeIns) * 12 - Math.max(0, Number(annualPersonalExemptionEgp) || 0)
  )

  let annualTaxEgp = 0
  if (annualTaxableBaseEgp <= 40000) {
    annualTaxEgp = 0
  } else if (annualTaxableBaseEgp <= 55000) {
    annualTaxEgp = (annualTaxableBaseEgp - 40000) * 0.1
  } else if (annualTaxableBaseEgp <= 70000) {
    annualTaxEgp = 15000 * 0.1 + (annualTaxableBaseEgp - 55000) * 0.15
  } else if (annualTaxableBaseEgp <= 200000) {
    annualTaxEgp = 15000 * 0.1 + 15000 * 0.15 + (annualTaxableBaseEgp - 70000) * 0.2
  } else if (annualTaxableBaseEgp <= 400000) {
    annualTaxEgp =
      15000 * 0.1 +
      15000 * 0.15 +
      130000 * 0.2 +
      (annualTaxableBaseEgp - 200000) * 0.225
  } else if (annualTaxableBaseEgp <= 600000) {
    annualTaxEgp =
      15000 * 0.1 +
      15000 * 0.15 +
      130000 * 0.2 +
      200000 * 0.225 +
      (annualTaxableBaseEgp - 400000) * 0.25
  } else {
    annualTaxEgp = 400000 * 0.225 + (annualTaxableBaseEgp - 400000) * 0.25
  }

  return {
    annualTaxableBaseEgp: Math.round(annualTaxableBaseEgp),
    annualTaxEgp: Math.round(annualTaxEgp),
    monthlyTaxEgp: Math.round(annualTaxEgp / 12),
  }
}

/**
 * Computes overtime pay under Egyptian Labor Law No. 12/2003.
 */
export function calculateEgyptOvertime({
  hourlyWageEgp,
  daytimeHours = 0,
  nighttimeHours = 0,
  holidayHours = 0,
}) {
  const rate = Math.max(0, Number(hourlyWageEgp) || 0)
  const dayPay = Math.max(0, Number(daytimeHours) || 0) * rate * EGYPT_OVERTIME_MULTIPLIERS.daytime
  const nightPay = Math.max(0, Number(nighttimeHours) || 0) * rate * EGYPT_OVERTIME_MULTIPLIERS.nighttime
  const holidayPay = Math.max(0, Number(holidayHours) || 0) * rate * EGYPT_OVERTIME_MULTIPLIERS.weeklyRestOrHoliday

  return {
    daytimeOvertimeEgp: Math.round(dayPay),
    nighttimeOvertimeEgp: Math.round(nightPay),
    holidayOvertimeEgp: Math.round(holidayPay),
    totalOvertimeEgp: Math.round(dayPay + nightPay + holidayPay),
  }
}

/**
 * Full monthly payroll breakdown combining Law 148/2019 social insurance & Law 7/2024 income tax.
 */
export function calculateEgyptNetSalary({
  grossMonthlyEgp,
  insurableFloorEgp = 2300,
  insurableCeilingEgp = 14500,
  annualPersonalExemptionEgp = 20000,
}) {
  const safeGross = Math.max(0, Number(grossMonthlyEgp) || 0)
  const insurance = calculateEgyptSocialInsurance({
    grossMonthlyEgp: safeGross,
    insurableFloorEgp,
    insurableCeilingEgp,
  })
  const tax = calculateEgyptPayrollTax({
    grossMonthlyEgp: safeGross,
    employeeInsuranceEgp: insurance.employeeShareEgp,
    annualPersonalExemptionEgp,
  })

  const netSalaryEgp = Math.max(0, Math.round(safeGross - insurance.employeeShareEgp - tax.monthlyTaxEgp))
  const totalCompanyCostEgp = Math.round(safeGross + insurance.employerShareEgp)

  return {
    grossMonthlyEgp: safeGross,
    ...insurance,
    ...tax,
    netSalaryEgp,
    totalCompanyCostEgp,
  }
}

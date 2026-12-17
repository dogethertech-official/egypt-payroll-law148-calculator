export declare const EGYPT_SOCIAL_INSURANCE_RATES: Readonly<{
  employeeRate: 0.11
  employerRate: 0.1875
}>

export declare const EGYPT_OVERTIME_MULTIPLIERS: Readonly<{
  daytime: 1.35
  nighttime: 1.7
  weeklyRestOrHoliday: 2.0
}>

export interface SocialInsuranceInput {
  grossMonthlyEgp: number
  insurableFloorEgp?: number
  insurableCeilingEgp?: number
}

export interface SocialInsuranceResult {
  insurableWageEgp: number
  employeeShareEgp: number
  employerShareEgp: number
  totalSocialInsuranceEgp: number
}

export interface PayrollTaxInput {
  grossMonthlyEgp: number
  employeeInsuranceEgp: number
  annualPersonalExemptionEgp?: number
}

export interface PayrollTaxResult {
  annualTaxableBaseEgp: number
  annualTaxEgp: number
  monthlyTaxEgp: number
}

export interface OvertimeInput {
  hourlyWageEgp: number
  daytimeHours?: number
  nighttimeHours?: number
  holidayHours?: number
}

export interface OvertimeResult {
  daytimeOvertimeEgp: number
  nighttimeOvertimeEgp: number
  holidayOvertimeEgp: number
  totalOvertimeEgp: number
}

export interface NetSalaryResult extends SocialInsuranceResult, PayrollTaxResult {
  grossMonthlyEgp: number
  netSalaryEgp: number
  totalCompanyCostEgp: number
}

export declare function calculateEgyptSocialInsurance(input: SocialInsuranceInput): SocialInsuranceResult
export declare function calculateEgyptPayrollTax(input: PayrollTaxInput): PayrollTaxResult
export declare function calculateEgyptOvertime(input: OvertimeInput): OvertimeResult
export declare function calculateEgyptNetSalary(
  input: SocialInsuranceInput & { annualPersonalExemptionEgp?: number }
): NetSalaryResult

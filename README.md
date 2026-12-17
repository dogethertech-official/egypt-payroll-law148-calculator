# Egypt Payroll, Social Insurance (Law 148/2019) & Income Tax (Law 7/2024) Calculator

Zero-dependency MIT-licensed Node.js / TypeScript calculation engine for Egyptian HR & Payroll software engineering — built and open-sourced by **[DoGether Tech](https://dogethertech.com/en/egypt/software-companies)**.

> 🌐 **Try the Live Free Web Calculator (Arabic, No Sign-up):**
> [https://dogethertech.com/hr-payroll-software#egypt-payroll-tax-calculator](https://dogethertech.com/hr-payroll-software#egypt-payroll-tax-calculator)

## Statutory Rules Implemented
1. **Egypt Social Insurance & Pensions Law No. 148/2019 (NOSI):**
   - Employee statutory share: **`11%`** of bounded insurable wage.
   - Employer statutory share: **`18.75%`** of bounded insurable wage.
   - Configurable annual NOSI floor and ceiling (updated each January under Article 2 of Law 148/2019).
2. **Egypt Income Tax Law No. 91/2005 (as amended by Law No. 7/2024):**
   - Annual personal exemption (`20,000 EGP`) + progressive annual brackets converted to monthly payroll withholding.
3. **Egypt Labor Law No. 12/2003 Overtime Multipliers:**
   - Daytime overtime: **`1.35×`** (`+35%`)
   - Nighttime overtime: **`1.70×`** (`+70%`)
   - Weekly rest day / official public holiday: **`2.00×`** (`+100%`)

## Usage

```js
import { calculateEgyptNetSalary, calculateEgyptOvertime } from './src/index.mjs'

const salary = calculateEgyptNetSalary({
  grossMonthlyEgp: 30000,
  insurableFloorEgp: 2300,
  insurableCeilingEgp: 14500,
})

console.log(salary)
// {
//   grossMonthlyEgp: 30000,
//   insurableWageEgp: 14500,
//   employeeShareEgp: 1595,
//   employerShareEgp: 2719,
//   monthlyTaxEgp: 4745,
//   netSalaryEgp: 23660,
//   totalCompanyCostEgp: 32719
// }

const overtime = calculateEgyptOvertime({
  hourlyWageEgp: 100,
  daytimeHours: 2,
  nighttimeHours: 2,
  holidayHours: 1,
})
console.log(overtime.totalOvertimeEgp) // 810
```

## Run Tests

```bash
npm test
```

## Related Open-Source Compliance Tools by DoGether Tech
- **Live HR, Payroll & ZKTeco Biometric Attendance Architecture (Egypt):** [dogethertech.com/hr-payroll-software](https://dogethertech.com/hr-payroll-software)
- **Egypt ETA e-Receipt SHA-256 Hasher (npm):** [`@dogethertech/egypt-eta-ereceipt-hasher`](https://github.com/dogethertech-official/egypt-eta-ereceipt-hasher) · [Live ETA Checker](https://dogethertech.com/tools/eta-compliance-checker)
- **Saudi ZATCA Phase 2 TLV Validator (npm):** [`@dogethertech/zatca-phase2-tlv-validator`](https://github.com/dogethertech-official/zatca-phase2-tlv-validator) · [Live ZATCA Validator](https://dogethertech.com/en/tools/zatca-compliance-checker)
- **2026 Egypt Software Companies & Website Cost Benchmarks (EN):** [Software Companies in Egypt](https://dogethertech.com/en/egypt/software-companies) · [Website Development Cost in Egypt](https://dogethertech.com/en/egypt/website-development-cost)

> *Disclaimer: Provided as an engineering reference for HR/payroll system builders. Consult a licensed Egyptian chartered accountant for exempt allowances, Martyrs Fund (`0.05%`), and current annual NOSI limits.*

## License
MIT © [DoGether Tech](https://dogethertech.com)

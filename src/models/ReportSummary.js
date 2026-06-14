// src/stores/reports.js
import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useRickshawsStore } from './rickshaws'
import { useOperatorsStore } from './operators'
import { useFinanceStore } from './finance'
import { ReportSummary } from './ReportSummary'

export const useReportsStore = defineStore('reports', () => {
  const rickshawsStore = useRickshawsStore()
  const operatorsStore = useOperatorsStore()
  const financeStore = useFinanceStore()

  /**
   * Generates a structural snapshot summary for any arbitrary date range
   * @param {String} startDate - YYYY-MM-DD
   * @param {String} endDate - YYYY-MM-DD
   * @returns {ReportSummary} Instantiated dataclass model payload
   */
  function generateRangeReport(startDate, endDate) {
    const start = new Date(startDate)
    const end = new Date(endDate)

    // 1. Slice Financial Collections inside the targeted chronological window
    const rangeRemittances = financeStore.remittancesList.filter(r => {
      const txnDate = new Date(r.date)
      return txnDate >= start && txnDate <= end
    })

    const rangeExpenses = financeStore.expensesList.filter(e => {
      const expDate = new Date(e.date)
      return expDate >= start && expDate <= end
    })

    // 2. Compute Aggregates
    const totalRevenue = rangeRemittances.reduce((sum, r) => sum + r.amountPaid, 0)
    const totalExpenses = rangeExpenses.reduce((sum, e) => sum + e.amount, 0)
    const accumulatedDeficit = rangeRemittances.reduce((sum, r) => sum + r.deficit, 0)

    // 3. Extract Fleet Size & Statuses
    const totalFleetSize = rickshawsStore.registry.length
    const activeUnitsCount = rickshawsStore.registry.filter(t => t.status === 'Active').length
    
    // Calculate breakdown frequency occurring strictly within this range
    let totalUnscheduledBreakdowns = 0
    rickshawsStore.registry.forEach(tuk => {
      const rangeBreakdowns = tuk.services.filter(s => {
        const svcDate = new Date(s.date)
        return s.category === 'Unscheduled' && svcDate >= start && svcDate <= end
      })
      totalUnscheduledBreakdowns += rangeBreakdowns.length
    })

    // Return the clean domain model instance
    return new ReportSummary({
      periodLabel: `${startDate} to ${endDate}`,
      totalRevenue,
      totalExpenses,
      totalFleetSize,
      activeUnitsCount,
      totalUnscheduledBreakdowns,
      accumulatedDeficit
    })
  }

  /**
   * Ranks operators by financial compliance and settlement rate
   */
  const driverPerformanceLeaderboard = computed(() => {
    return operatorsStore.list.map(driver => {
      const driverTxns = financeStore.remittancesList.filter(r => r.driverId === driver.id)
      const expected = driverTxns.reduce((sum, r) => sum + r.amountExpected, 0)
      const paid = driverTxns.reduce((sum, r) => sum + r.amountPaid, 0)
      const totalDeficit = driverTxns.reduce((sum, r) => sum + r.deficit, 0)
      
      const settlementRate = expected > 0 ? (paid / expected) * 100 : 0

      return {
        driverId: driver.id,
        name: driver.name,
        expected,
        paid,
        totalDeficit,
        settlementRate: Number(settlementRate.toFixed(1)) // e.g., 94.5%
      }
    }).sort((a, b) => b.settlementRate - a.settlementRate)
  })

  /**
   * Ranks individual vehicles by net profitability and maintenance drag
   */
  const vehicleEfficiencyMatrix = computed(() => {
    return rickshawsStore.registry.map(tuk => {
      const netProfit = financeStore.getAssetNetProfit(tuk.plate)
      const maintenanceCost = tuk.totalMaintenanceCost
      const breakdowns = tuk.unscheduledBreakdownCount

      // Calculates a basic score of net cash flow relative to maintenance expenses
      const returnOnInvestmentScore = maintenanceCost > 0 
        ? Number((netProfit / maintenanceCost).toFixed(2)) 
        : netProfit

      return {
        plate: tuk.plate,
        status: tuk.status,
        netProfit,
        maintenanceCost,
        breakdowns,
        roiScore: returnOnInvestmentScore
      }
    }).sort((a, b) => b.netProfit - a.netProfit)
  })

  return {
    generateRangeReport,
    driverPerformanceLeaderboard,
    vehicleEfficiencyMatrix
  }
})
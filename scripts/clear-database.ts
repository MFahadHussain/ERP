import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🗑️  Starting database cleanup...')

  try {
    // Delete in order to respect foreign key constraints
    // Delete child records first, then parent records

    console.log('Deleting Social Charges Payments...')
    const deletedPayments = await prisma.socialChargesPayment.deleteMany({})
    console.log(`✅ Deleted ${deletedPayments.count} social charges payments`)

    console.log('Deleting Social Charges Ledger...')
    const deletedLedger = await prisma.socialChargesLedger.deleteMany({})
    console.log(`✅ Deleted ${deletedLedger.count} social charges ledger entries`)

    console.log('Deleting Payroll records...')
    const deletedPayrolls = await prisma.payroll.deleteMany({})
    console.log(`✅ Deleted ${deletedPayrolls.count} payroll records`)

    console.log('Deleting Attendance records...')
    const deletedAttendance = await prisma.attendance.deleteMany({})
    console.log(`✅ Deleted ${deletedAttendance.count} attendance records`)

    console.log('Deleting Employee Project Assignments...')
    const deletedAssignments = await prisma.employeeProjectAssignment.deleteMany({})
    console.log(`✅ Deleted ${deletedAssignments.count} assignments`)

    console.log('Deleting Employees...')
    const deletedEmployees = await prisma.employee.deleteMany({})
    console.log(`✅ Deleted ${deletedEmployees.count} employees`)

    console.log('Deleting Projects...')
    const deletedProjects = await prisma.project.deleteMany({})
    console.log(`✅ Deleted ${deletedProjects.count} projects`)

    console.log('🎉 Database cleanup completed successfully!')
    console.log('\nSummary:')
    console.log(`- Social Charges Payments: ${deletedPayments.count}`)
    console.log(`- Social Charges Ledger: ${deletedLedger.count}`)
    console.log(`- Payroll Records: ${deletedPayrolls.count}`)
    console.log(`- Attendance Records: ${deletedAttendance.count}`)
    console.log(`- Assignments: ${deletedAssignments.count}`)
    console.log(`- Employees: ${deletedEmployees.count}`)
    console.log(`- Projects: ${deletedProjects.count}`)
  } catch (error) {
    console.error('❌ Error during cleanup:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error('❌ Error clearing database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


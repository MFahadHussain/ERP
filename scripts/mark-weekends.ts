import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('📅 Starting weekend attendance marking...')

  // Get current date for reference
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1 // 1-12

  // Get employees
  const jamilHussain = await prisma.employee.findFirst({
    where: { fullName: 'Jamil Hussain' }
  })

  const assadAliKhan = await prisma.employee.findFirst({
    where: { fullName: 'Assad Ali Khan' }
  })

  const ihsanUllah = await prisma.employee.findFirst({
    where: { fullName: 'Ihsan Ullah' }
  })

  // Get projects
  const agesHo = await prisma.project.findFirst({
    where: { name: 'AGES HO' }
  })

  const bthpp = await prisma.project.findFirst({
    where: { name: 'BTHPP' }
  })

  if (!jamilHussain || !assadAliKhan || !ihsanUllah || !agesHo || !bthpp) {
    console.error('❌ Could not find all required employees or projects')
    return
  }

  // Helper function to get all weekends in a month
  const getWeekendsInMonth = (year: number, month: number) => {
    const weekends: Date[] = []
    const firstDay = new Date(year, month - 1, 1)
    const lastDay = new Date(year, month, 0)

    for (let day = firstDay.getDate(); day <= lastDay.getDate(); day++) {
      const date = new Date(year, month - 1, day)
      const dayOfWeek = date.getDay()
      // Saturday = 6, Sunday = 0
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        weekends.push(date)
      }
    }
    return weekends
  }

  // Get all weekends in the current month
  const weekends = getWeekendsInMonth(currentYear, currentMonth)
  console.log(`📆 Found ${weekends.length} weekends in ${currentMonth}/${currentYear}`)

  // Mark weekends for Jamil Hussain - BTHPP
  let jamilCount = 0
  for (const weekendDate of weekends) {
    try {
      // Check if attendance already exists
      const existing = await prisma.attendance.findUnique({
        where: {
          employeeId_date: {
            employeeId: jamilHussain.id,
            date: weekendDate
          }
        }
      })

      if (existing) {
        // Update existing record to BTHPP if it's not already
        if (existing.projectId !== bthpp.id) {
          await prisma.attendance.update({
            where: {
              employeeId_date: {
                employeeId: jamilHussain.id,
                date: weekendDate
              }
            },
            data: {
              projectId: bthpp.id,
              status: 'P' // Present
            }
          })
          jamilCount++
        }
      } else {
        // Create new attendance record
        await prisma.attendance.create({
          data: {
            employeeId: jamilHussain.id,
            projectId: bthpp.id,
            date: weekendDate,
            status: 'P' // Present
          }
        })
        jamilCount++
      }
    } catch (error: any) {
      if (error.code !== 'P2002') {
        console.error(`Error marking weekend for Jamil Hussain on ${weekendDate.toISOString().split('T')[0]}:`, error.message)
      }
    }
  }
  console.log(`✅ Marked ${jamilCount} weekends for Jamil Hussain (BTHPP)`)

  // Mark weekends for Assad Ali Khan - AGES HO
  let assadCount = 0
  for (const weekendDate of weekends) {
    try {
      // Check if attendance already exists
      const existing = await prisma.attendance.findUnique({
        where: {
          employeeId_date: {
            employeeId: assadAliKhan.id,
            date: weekendDate
          }
        }
      })

      if (existing) {
        // Update existing record to AGES HO if it's not already
        if (existing.projectId !== agesHo.id) {
          await prisma.attendance.update({
            where: {
              employeeId_date: {
                employeeId: assadAliKhan.id,
                date: weekendDate
              }
            },
            data: {
              projectId: agesHo.id,
              status: 'P' // Present
            }
          })
          assadCount++
        }
      } else {
        // Create new attendance record
        await prisma.attendance.create({
          data: {
            employeeId: assadAliKhan.id,
            projectId: agesHo.id,
            date: weekendDate,
            status: 'P' // Present
          }
        })
        assadCount++
      }
    } catch (error: any) {
      if (error.code !== 'P2002') {
        console.error(`Error marking weekend for Assad Ali Khan on ${weekendDate.toISOString().split('T')[0]}:`, error.message)
      }
    }
  }
  console.log(`✅ Marked ${assadCount} weekends for Assad Ali Khan (AGES HO)`)

  // Mark weekends for Ihsan Ullah - AGES HO
  let ihsanCount = 0
  for (const weekendDate of weekends) {
    try {
      // Check if attendance already exists
      const existing = await prisma.attendance.findUnique({
        where: {
          employeeId_date: {
            employeeId: ihsanUllah.id,
            date: weekendDate
          }
        }
      })

      if (existing) {
        // Update existing record to AGES HO if it's not already
        if (existing.projectId !== agesHo.id) {
          await prisma.attendance.update({
            where: {
              employeeId_date: {
                employeeId: ihsanUllah.id,
                date: weekendDate
              }
            },
            data: {
              projectId: agesHo.id,
              status: 'P' // Present
            }
          })
          ihsanCount++
        }
      } else {
        // Create new attendance record
        await prisma.attendance.create({
          data: {
            employeeId: ihsanUllah.id,
            projectId: agesHo.id,
            date: weekendDate,
            status: 'P' // Present
          }
        })
        ihsanCount++
      }
    } catch (error: any) {
      if (error.code !== 'P2002') {
        console.error(`Error marking weekend for Ihsan Ullah on ${weekendDate.toISOString().split('T')[0]}:`, error.message)
      }
    }
  }
  console.log(`✅ Marked ${ihsanCount} weekends for Ihsan Ullah (AGES HO)`)

  console.log('🎉 Weekend attendance marking completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error marking weekends:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


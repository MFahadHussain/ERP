import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Get current date for reference
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth() + 1 // 1-12

  // Create Projects
  console.log('📁 Creating projects...')
  
  let agesHo = await prisma.project.findFirst({
    where: { name: 'AGES HO' }
  })
  if (!agesHo) {
    agesHo = await prisma.project.create({
      data: {
        name: 'AGES HO',
        startDate: new Date(currentYear, 0, 1), // January 1st of current year
        description: 'AGES Head Office'
      }
    })
    console.log('✅ Created project: AGES HO')
  } else {
    console.log('ℹ️  Project AGES HO already exists')
  }

  let bthpp = await prisma.project.findFirst({
    where: { name: 'BTHPP' }
  })
  if (!bthpp) {
    bthpp = await prisma.project.create({
      data: {
        name: 'BTHPP',
        startDate: new Date(currentYear, 0, 1), // January 1st of current year
        description: 'BTHPP Project'
      }
    })
    console.log('✅ Created project: BTHPP')
  } else {
    console.log('ℹ️  Project BTHPP already exists')
  }

  // Helper function to create attendance records
  const createAttendanceRecords = async (
    employeeId: string,
    projectId: string,
    days: number,
    startDate: Date = new Date(currentYear, currentMonth - 1, 1)
  ) => {
    const records = []
    let created = 0
    let dayOffset = 0
    
    // Create records for the specified number of working days
    while (created < days) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + dayOffset)
      
      // Skip weekends (Saturday = 6, Sunday = 0)
      const dayOfWeek = date.getDay()
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        dayOffset++
        continue
      }

      try {
        // Check if attendance already exists
        const existing = await prisma.attendance.findUnique({
          where: {
            employeeId_date: {
              employeeId,
              date: date
            }
          }
        })

        if (!existing) {
          const attendance = await prisma.attendance.create({
            data: {
              employeeId,
              projectId,
              date: date,
              status: 'P' // Present
            }
          })
          records.push(attendance)
          created++
        }
      } catch (error: any) {
        // If unique constraint error, record already exists
        if (error.code === 'P2002') {
          // Record already exists, skip
        } else {
          console.error(`Error creating attendance for ${date.toISOString().split('T')[0]}:`, error.message)
        }
      }
      
      dayOffset++
      
      // Safety check to avoid infinite loop
      if (dayOffset > 100) {
        console.warn(`⚠️  Stopped after 100 days, only created ${created} of ${days} records`)
        break
      }
    }
    return records
  }

  // Create Employees and Assignments
  console.log('👥 Creating employees and assignments...')

  // 1. Jamil Hussain - Manager Accounts - BTHPP - 180000 PKR - 31 Days Present
  let jamilHussain = await prisma.employee.findFirst({
    where: { fullName: 'Jamil Hussain' }
  })
  if (!jamilHussain) {
    jamilHussain = await prisma.employee.create({
      data: {
        fullName: 'Jamil Hussain',
        designation: 'Manager Accounts',
        department: 'Accounts',
        baseSalary: 180000,
        joiningDate: new Date(currentYear, 0, 1)
      }
    })
    console.log('✅ Created employee: Jamil Hussain')
  } else {
    console.log('ℹ️  Employee Jamil Hussain already exists')
  }

  let jamilBthppAssignment = await prisma.employeeProjectAssignment.findFirst({
    where: {
      employeeId: jamilHussain.id,
      projectId: bthpp.id
    }
  })
  if (!jamilBthppAssignment) {
    jamilBthppAssignment = await prisma.employeeProjectAssignment.create({
      data: {
        employeeId: jamilHussain.id,
        projectId: bthpp.id,
        role: 'Manager Accounts',
        monthlySalary: 180000,
        startDate: new Date(currentYear, currentMonth - 1, 1)
      }
    })
    console.log('✅ Created assignment: Jamil Hussain -> BTHPP')
  } else {
    console.log('ℹ️  Assignment Jamil Hussain -> BTHPP already exists')
  }

  // Create 31 days of attendance for Jamil Hussain
  await createAttendanceRecords(jamilHussain.id, bthpp.id, 31)
  console.log('✅ Created 31 attendance records for Jamil Hussain (BTHPP)')

  // 2. Assad Ali Khan - Environmental Engineer - BTHPP - 455000 PKR - 9 days
  let assadAliKhan = await prisma.employee.findFirst({
    where: { fullName: 'Assad Ali Khan' }
  })
  if (!assadAliKhan) {
    assadAliKhan = await prisma.employee.create({
      data: {
        fullName: 'Assad Ali Khan',
        designation: 'Environmental Engineer',
        department: 'Engineering',
        baseSalary: 455000,
        joiningDate: new Date(currentYear, 0, 1)
      }
    })
    console.log('✅ Created employee: Assad Ali Khan')
  } else {
    console.log('ℹ️  Employee Assad Ali Khan already exists')
  }

  let assadBthppAssignment = await prisma.employeeProjectAssignment.findFirst({
    where: {
      employeeId: assadAliKhan.id,
      projectId: bthpp.id
    }
  })
  if (!assadBthppAssignment) {
    assadBthppAssignment = await prisma.employeeProjectAssignment.create({
      data: {
        employeeId: assadAliKhan.id,
        projectId: bthpp.id,
        role: 'Environmental Engineer',
        monthlySalary: 455000,
        startDate: new Date(currentYear, currentMonth - 1, 1)
      }
    })
    console.log('✅ Created assignment: Assad Ali Khan -> BTHPP (Environmental Engineer)')
  } else {
    console.log('ℹ️  Assignment Assad Ali Khan -> BTHPP already exists')
  }

  // Create 9 days of attendance for Assad Ali Khan (BTHPP)
  await createAttendanceRecords(assadAliKhan.id, bthpp.id, 9)
  console.log('✅ Created 9 attendance records for Assad Ali Khan (BTHPP)')

  // 3. Assad Ali Khan - Environmentalists - AGES HO - 300000 PKR - 20 days
  let assadAgesHoAssignment = await prisma.employeeProjectAssignment.findFirst({
    where: {
      employeeId: assadAliKhan.id,
      projectId: agesHo.id
    }
  })
  if (!assadAgesHoAssignment) {
    assadAgesHoAssignment = await prisma.employeeProjectAssignment.create({
      data: {
        employeeId: assadAliKhan.id,
        projectId: agesHo.id,
        role: 'Environmentalists',
        monthlySalary: 300000,
        startDate: new Date(currentYear, currentMonth - 1, 1)
      }
    })
    console.log('✅ Created assignment: Assad Ali Khan -> AGES HO (Environmentalists)')
  } else {
    console.log('ℹ️  Assignment Assad Ali Khan -> AGES HO already exists')
  }

  // Create 20 days of attendance for Assad Ali Khan (AGES HO)
  await createAttendanceRecords(assadAliKhan.id, agesHo.id, 20)
  console.log('✅ Created 20 attendance records for Assad Ali Khan (AGES HO)')

  // 4. Ihsan Ullah - Accounts - AGES HO - 140000 PKR - 31 Days present
  let ihsanUllah = await prisma.employee.findFirst({
    where: { fullName: 'Ihsan Ullah' }
  })
  if (!ihsanUllah) {
    ihsanUllah = await prisma.employee.create({
      data: {
        fullName: 'Ihsan Ullah',
        designation: 'Accounts',
        department: 'Accounts',
        baseSalary: 140000,
        joiningDate: new Date(currentYear, 0, 1)
      }
    })
    console.log('✅ Created employee: Ihsan Ullah')
  } else {
    console.log('ℹ️  Employee Ihsan Ullah already exists')
  }

  let ihsanAgesHoAssignment = await prisma.employeeProjectAssignment.findFirst({
    where: {
      employeeId: ihsanUllah.id,
      projectId: agesHo.id
    }
  })
  if (!ihsanAgesHoAssignment) {
    ihsanAgesHoAssignment = await prisma.employeeProjectAssignment.create({
      data: {
        employeeId: ihsanUllah.id,
        projectId: agesHo.id,
        role: 'Accounts',
        monthlySalary: 140000,
        startDate: new Date(currentYear, currentMonth - 1, 1)
      }
    })
    console.log('✅ Created assignment: Ihsan Ullah -> AGES HO')
  } else {
    console.log('ℹ️  Assignment Ihsan Ullah -> AGES HO already exists')
  }

  // Create 31 days of attendance for Ihsan Ullah
  await createAttendanceRecords(ihsanUllah.id, agesHo.id, 31)
  console.log('✅ Created 31 attendance records for Ihsan Ullah (AGES HO)')

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


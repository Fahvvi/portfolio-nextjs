// dump.ts
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const allProjects = await prisma.project.findMany({
    // Kita exclude ID dan CreatedAt karena itu digenerate otomatis
    select: {
        title: true,
        category: true,
        description: true,
        tech: true,
        images: true,
        iconName: true,
        link: true,
        github: true
    }
  })
  
  // Cetak hasilnya ke layar terminal dalam format JSON rapi
  console.log(JSON.stringify(allProjects, null, 2))
}

main()
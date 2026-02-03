import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // 1. Bersihkan data lama (Reset)
  await prisma.project.deleteMany({})

  // 2. Masukkan DATA ASLI Anda di sini
  const projects = [
    // --- PROJECT 1: Web Development ---
      {
    "title": "Website Bantalawana",
    "category": "Web Dev",
    "description": "Web Asset Management dan Organization Profile untuk sebuah ekstrakulikuler di satu sekolah Kab. Bogor",
    "tech": "Laravel 11, Filament, Tailwind",
    "images": "/projects/banta-1.png,/projects/banta-2.png,/projects/banta-3.png",
    "iconName": "Layout",
    "link": "https://bantalawana.rootanroo.my.id",
    "github": "https://github.com/Fahvvi/aset-banta"
  },
  {
    "title": "Optimasi Jaringan Kantor",
    "category": "Networking",
    "description": "Implementasi manajemen bandwidth (QoS) dan failover 2 ISP menggunakan Mikrotik RB4011 untuk 50+ user kantor.",
    "tech": "Mikrotik, RouterOS, VLAN, Failover",
    "images": "/projects/net-1.jpg,/projects/net-2.jpg",
    "iconName": "Wifi",
    "link": "#",
    "github": "https://github.com/Fahvvi"
  },
  {
    "title": "Docker Unifi",
    "category": "DevOps",
    "description": "Membuat Unifi Docker untuk manage 17 AP secara online",
    "tech": "Docker, Portainer, Nginx Proxy Manager",
    "images": "/projects/unifi-1.png,/projects/unifi-2.png",
    "iconName": "Server",
    "link": "#",
    "github": "https://github.com/Fahvvi"
  },
  {
    "title": "Tagihan App",
    "category": "Web Dev",
    "description": "Buat Tagihan secara online dan berikan ke user secara Online. Cocok untuk ujian, tugas dan sejenisnya.",
    "tech": "Laravel 12, MySql, Tailwind",
    "images": "/projects/tagihan-1.png,/projects/tagihan-2.png,/projects/tagihan-3.png",
    "iconName": "Layout",
    "link": "https://tagihan.rootanroo.com",
    "github": "https://github.com/Fahvvi/tagihan-app"
  },
    // ... Silakan copy-paste blok di atas untuk project ke-4, ke-5, dst ...
  ]

  // Proses Input ke Database
  for (const project of projects) {
    await prisma.project.create({
      data: project,
    })
  }
}

main()
  .then(async () => { await prisma.$disconnect() })
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) })
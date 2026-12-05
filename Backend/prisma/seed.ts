import { prisma } from "../src/config/prisma.js";

const jobs = [
  { title: "Frontend Developer", company: "Nusantara Tech Studio", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Mid-level", minSalary: 12000000, maxSalary: 18000000, salaryType: "Monthly", description: "Membangun antarmuka web dengan React dan TypeScript.", skills: ["React", "TypeScript", "Tailwind CSS", "Git"] },
  { title: "Backend Engineer", company: "Kopi Digital Indonesia", location: "Bandung", arrangement: "Remote", type: "Full-time", level: "Senior", minSalary: 20000000, maxSalary: 30000000, salaryType: "Monthly", description: "Merancang REST API dan database untuk platform pembayaran.", skills: ["Node.js", "PostgreSQL", "TypeScript", "Docker"] },
  { title: "Data Analyst", company: "Arunika Analytics", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Junior", minSalary: 8000000, maxSalary: 12000000, salaryType: "Monthly", description: "Mengolah data penjualan dan membuat dashboard untuk tim bisnis.", skills: ["SQL", "Excel", "Python", "Data Visualization"] },
  { title: "Business Analyst", company: "Garuda Konsultan", location: "Jakarta", arrangement: "On-site", type: "Full-time", level: "Mid-level", minSalary: 13000000, maxSalary: 20000000, salaryType: "Monthly", description: "Menerjemahkan kebutuhan bisnis menjadi spesifikasi produk.", skills: ["Analysis", "SQL", "Communication", "Documentation"] },
  { title: "UI/UX Designer", company: "Pelangi Kreatif", location: "Yogyakarta", arrangement: "Remote", type: "Full-time", level: "Mid-level", minSalary: 10000000, maxSalary: 16000000, salaryType: "Monthly", description: "Mendesain alur dan antarmuka aplikasi mobile dan web.", skills: ["Figma", "User Research", "Prototyping"] },
  { title: "Project Manager", company: "Samudra Logistik", location: "Surabaya", arrangement: "On-site", type: "Full-time", level: "Lead", minSalary: 22000000, maxSalary: 32000000, salaryType: "Monthly", description: "Memimpin proyek transformasi digital lintas departemen.", skills: ["Project Management", "Agile", "Communication", "Budgeting"] },
  { title: "Digital Marketing Specialist", company: "Bintang Retail", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Junior", minSalary: 7000000, maxSalary: 11000000, salaryType: "Monthly", description: "Mengelola kampanye iklan digital dan laporan performanya.", skills: ["SEO", "Google Analytics", "Content Strategy"] },
  { title: "QA Engineer", company: "Cakra Software", location: "Malang", arrangement: "Remote", type: "Contract", level: "Mid-level", minSalary: 9000000, maxSalary: 14000000, salaryType: "Monthly", description: "Menulis test otomatis dan memastikan kualitas rilis.", skills: ["Testing", "JavaScript", "API Testing", "Git"] },
  { title: "DevOps Engineer", company: "Awan Nusantara", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Senior", minSalary: 22000000, maxSalary: 35000000, salaryType: "Monthly", description: "Mengelola pipeline CI/CD dan infrastruktur cloud.", skills: ["Docker", "Linux", "CI/CD", "Cloud"] },
  { title: "Operations Analyst", company: "Mitra Manufaktur", location: "Bekasi", arrangement: "On-site", type: "Full-time", level: "Mid-level", minSalary: 9000000, maxSalary: 14000000, salaryType: "Monthly", description: "Menganalisis proses operasional dan mencari efisiensi biaya.", skills: ["Excel", "Process Improvement", "Analysis", "Reporting"] },
  { title: "Customer Success Associate", company: "Lentera SaaS", location: "Jakarta", arrangement: "Remote", type: "Full-time", level: "Junior", minSalary: 6000000, maxSalary: 9000000, salaryType: "Monthly", description: "Mendampingi pelanggan agar berhasil memakai produk.", skills: ["Communication", "Problem Solving", "CRM"] },
  { title: "Machine Learning Engineer", company: "Kala Intelligence", location: "Jakarta", arrangement: "Hybrid", type: "Full-time", level: "Senior", minSalary: 25000000, maxSalary: 40000000, salaryType: "Monthly", description: "Membangun dan men-deploy model prediksi untuk produk keuangan.", skills: ["Python", "Machine Learning", "SQL", "Docker"] },
];

async function main() {
  let added = 0;

  for (const { skills, ...job } of jobs) {
    const exists = await prisma.job.findFirst({
      where: { title: job.title, company: job.company },
      select: { id: true },
    });
    if (exists) continue;

    await prisma.job.create({
      data: { ...job, skills: { create: skills.map((name) => ({ name })) } },
    });
    added++;
  }

  console.log(
    `Seed selesai: ${added} lowongan ditambahkan, ${jobs.length - added} dilewati.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
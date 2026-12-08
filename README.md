# Mongol Poker

Монгол хэл дээрх, үнэгүй виртуал оноотой Texas Hold'em платформын хөгжүүлэлтийн хувилбар.

## Шаардлага

- Node.js 20.9+ (Node.js 22 LTS зөвлөж байна)
- npm 10+

## Windows дээр анх удаа ажиллуулах

1. Төслийн root хавтсыг VS Code дээр нээнэ (`package.json` байгаа үндсэн `mongol-poker` хавтас).
2. Terminal нээгээд дараах командыг ажиллуулна:

```powershell
npm install
Copy-Item .env.example .env
Copy-Item apps/web/.env.local.example apps/web/.env.local
npm run db:setup
npm run dev
```

3. Browser дээр `http://localhost:3000` нээнэ.
4. `/register` руу орж хэрэглэгчийн нэр, и-мэйл, нууц үгээр бүртгүүлнэ. Амжилттай бүртгүүлбэл Lobby руу шилжинэ.

Mac/Linux дээр `.env` болон `apps/web/.env.local` файлыг `cp` командаар хуулж болно.

## Бүртгэл ба нэвтрэлт

- Next.js Route Handlers ашигласан сервер талын API.
- SQLite + Prisma ашиглан хэрэглэгч, session хадгална.
- Нууц үгийг scrypt ашиглан давстай hash хэлбэрээр хадгална.
- Session token-ийг санамсаргүй үүсгэж, зөвхөн hash-ийг database-д хадгална. Browser cookie нь HttpOnly, SameSite=Lax тохиргоотой.
- Давхардсан хэрэглэгчийн нэр/и-мэйлийг шалгана.

## Одоогийн milestone

Энэ хувилбарт responsive нүүр хуудас, lobby preview, бүртгэл/нэвтрэлтийн ажиллах API болон SQLite persistence орсон. Poker ширээний real-time multiplayer, бүрэн тоглоомын урсгал, админ API хараахан холбогдоогүй. Өрөөний мэдээлэл одоогоор жишээ өгөгдөлтэй.

## Game model

Зөвхөн үнэгүй, мөнгөн үнэ цэнгүй, шилжүүлэх/худалдаж авах/буцаан татах боломжгүй виртуал оноо ашиглах зориулалттай. Бодит мөнгө, төлбөр, мөнгөн шагналын боломж байхгүй.

## Хэрэгтэй командууд

```bash
npm run dev          # Хөгжүүлэлтийн сервер
npm run typecheck    # TypeScript шалгалт
npm run build        # Production build
npm run db:generate  # Prisma Client үүсгэх
npm run db:push      # SQLite schema шинэчлэх
```

Database schema: `prisma/schema.prisma`. Local database: `prisma/dev.db` (үүссэний дараа).

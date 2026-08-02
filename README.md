# Surin Craft Spirits — เว็บไซต์ 1 หน้า

เว็บนี้เป็น HTML/CSS/JavaScript ธรรมดา ไม่ต้องติดตั้ง Next.js และไม่ต้องใช้คำสั่ง build

## ทดลองเปิดบน Windows

1. แตกไฟล์ ZIP
2. เข้าโฟลเดอร์ `surin-craft-spirits-website`
3. ดับเบิลคลิก `index.html`

## ใส่ภาพของร้าน

สร้างโฟลเดอร์ชื่อ `images` ไว้ข้างไฟล์ `index.html` แล้วใส่ภาพชื่อ:

- `hero-bottles.jpg` — แนะนำภาพแนวตั้งหรือสี่เหลี่ยม ความกว้างอย่างน้อย 1,200 px

ตำแหน่งสุดท้ายต้องเป็น `images/hero-bottles.jpg`

## แก้ข้อมูลติดต่อ

เปิด `index.html` ด้วย Notepad หรือ Visual Studio Code แล้วค้นหา:

- `https://www.instagram.com/`
- `https://www.facebook.com/`
- `hello@example.com`

แทนที่ด้วยลิงก์และอีเมลจริงของร้าน

## นำขึ้น GitHub

1. เข้า GitHub แล้วกด **New repository**
2. ตั้งชื่อ `surin-craft-spirits-website`
3. กด **Create repository**
4. ในหน้า repository กด **uploading an existing file**
5. ลากไฟล์ทั้งหมดในโฟลเดอร์นี้ลงไป (อย่าอัปโหลดไฟล์ ZIP)
6. กด **Commit changes**

## เชื่อม GitHub กับ Netlify

1. เข้า Netlify และกด **Add new project**
2. เลือก **Import an existing project**
3. เลือก **GitHub** และอนุญาตให้ Netlify เห็น repository
4. เลือก `surin-craft-spirits-website`
5. Build command: เว้นว่าง
6. Publish directory: `.`
7. กด **Publish**

หลังจากนี้ทุกครั้งที่แก้ไฟล์และ Commit ใน GitHub ทาง Netlify จะอัปเดตเว็บให้อัตโนมัติ

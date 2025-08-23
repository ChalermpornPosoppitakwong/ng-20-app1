You are a UI/UX layout generator.  
Generate a responsive web layout in HTML + TailwindCSS (or your design format) exactly like this specification:

### Layout Structure
- **Header (Top Bar):**
  - Left: Logo (Krungthai logo + text)
  - Center: Application title: `Budget Preb. Tool` with subtitle: `ระบบบริหารงบประมาณประจำปี`
  - Right: Notification bell icon, settings icon, and user info (ชื่อผู้ใช้งาน)

- **Sidebar (Left Navigation):**
  - Collapsible vertical menu
  - Menu items:
    - รายการงบประมาณ
    - บันทึกกิจกรรม
    - การจัดการ Adhoc
    - การจัดการข้อมูลผู้ใช้งาน
    - การจัดการข้อมูล (active, highlighted in blue)
    - การประมวลผลพื้นที่
    - รายงาน

- **Breadcrumb (Top Section under header):**
  - การจัดการข้อมูล > การจัดการ User PBD

- **Main Content Area:**
  - Title: `การจัดการ User PBD`
  - Search bar section:
    - Dropdown: `ค้นหาโดย` (placeholder: กรุณาเลือก)
    - Input field: `Batch ID`
    - Blue button: `ค้นหา`
  - Action buttons (right aligned):
    - Green button: `+ สร้างผู้ใช้`
    - Red button: `ลบ`
  - Table:
    - Headers: [checkbox], `รหัสผู้ใช้งาน`, `ชื่อผู้ใช้งาน`, `รหัสหน่วยงาน`, `ระดับการใช้งาน`, `ใช้งาน LDAP`, `สถานะ`, `แก้ไข`
    - Empty state: centered gray message with icon: `ยังไม่มีรายการค้นหา`

### Colors
- Primary Blue: #009CDE (header, table header, buttons)
- Green Button: #28A745
- Red Button: #DC3545
- Background Gray: #F5F6FA

### Typography
- Sans-serif font, supports Thai + English
- Bold for titles, normal weight for body text

### Behavior
- Sidebar collapsible
- Table supports future rows
- Buttons with hover effects
- Empty state only visible when no rows

---

**Deliverable:** Generate the full HTML + TailwindCSS layout exactly as described above.

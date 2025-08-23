# UX/UI Design Analysis for Budget Preb. Tool (User PBD Management)

## Overview
This document analyzes the UX/UI design from the provided screenshot to create a **claud.md** specification file that can be used in **ClaudAI** for generating the exact UI (100% match).

---

## Layout Structure

### **Header (Top Bar)**
- **Left:** Logo (Krungthai + text)
- **Center:** Application title `Budget Preb. Tool` with subtitle `ระบบบริหารงบประมาณประจำปี`
- **Right:** User info with name + notification bell + settings (gfi icon)

### **Navigation Sidebar (Left)**
- Collapsible menu
- Categories:
  - รายการงบประมาณ
  - บันทึกกิจกรรม
  - การจัดการ Adhoc
  - การจัดการข้อมูลผู้ใช้งาน
  - การจัดการข้อมูล *(active section highlighted)*
  - การประมวลผลพื้นที่
  - รายงาน

### **Breadcrumb Navigation (Top Section)**
- การจัดการข้อมูล > การจัดการ User PBD

### **Main Content Area**
- **Title:** `การจัดการ User PBD`
- **Search Section:**
  - Dropdown: `ค้นหาโดย` (placeholder: กรุณาเลือก)
  - Input: `Batch ID`
  - Button: `ค้นหา` (blue)
- **Action Buttons:**
  - Green: `+ สร้างผู้ใช้`
  - Red: `ลบ`
- **Table Header:**
  - Checkbox (select all)
  - รหัสผู้ใช้งาน
  - ชื่อผู้ใช้งาน
  - รหัสหน่วยงาน
  - ระดับการใช้งาน
  - ใช้งาน LDAP
  - สถานะ
  - แก้ไข
- **Table Body:**
  - Empty state with icon + text: `ยังไม่มีรายการค้นหา`

---

## Color Scheme
- **Primary Blue:** Used for buttons, header background, and table headers.
- **Accent Green:** For `+ สร้างผู้ใช้` button.
- **Accent Red:** For `ลบ` button.
- **Gray Background:** For content area.

---

## Typography
- Sans-serif font.
- Thai + English supported.
- Font weight variations for titles and body text.

---

## Components

### **Dropdown**
```json
{
  "type": "dropdown",
  "label": "ค้นหาโดย",
  "placeholder": "กรุณาเลือก",
  "options": []
}
```

### **Input Field**
```json
{
  "type": "input",
  "label": "Batch ID",
  "placeholder": ""
}
```

### **Buttons**
```json
[
  {
    "type": "button",
    "style": "primary",
    "label": "ค้นหา"
  },
  {
    "type": "button",
    "style": "success",
    "label": "+ สร้างผู้ใช้"
  },
  {
    "type": "button",
    "style": "danger",
    "label": "ลบ"
  }
]
```

### **Table**
```json
{
  "type": "table",
  "headers": [
    "checkbox",
    "รหัสผู้ใช้งาน",
    "ชื่อผู้ใช้งาน",
    "รหัสหน่วยงาน",
    "ระดับการใช้งาน",
    "ใช้งาน LDAP",
    "สถานะ",
    "แก้ไข"
  ],
  "rows": []
}
```

### **Empty State**
```json
{
  "type": "empty",
  "icon": "search",
  "message": "ยังไม่มีรายการค้นหา"
}
```

---

## UX Notes
1. Clear separation between **search/filter** and **actions**.
2. Buttons use strong color coding for better recognition.
3. Table-first layout makes it scalable for large datasets.
4. Empty state message ensures clarity.

---

## Deliverable (claud.md)
This spec can be directly provided to **ClaudAI** to generate the same UI page 100% identical.

# Admin React Core

Admin React Core là bộ khung dashboard admin dùng React, Vite và TypeScript, được thiết kế để làm nền tảng triển khai nhanh các hệ thống quản trị nội bộ, SaaS dashboard, back office, CRM, ERP mini, CMS hoặc các module vận hành có CRUD, phân quyền, bảng dữ liệu, biểu mẫu và báo cáo.

Mục tiêu của core là cung cấp sẵn một kiến trúc frontend rõ ràng, UI hiện đại, khả năng mở rộng module tốt và các workflow phổ biến của admin dashboard mà không phải dựng lại từ đầu ở mỗi dự án.

## Định Hướng Thiết Kế

Core theo phong cách Modern SaaS Admin, lấy cảm hứng từ Linear, Vercel, Stripe Dashboard, GitHub và shadcn/ui:

- Giao diện tối giản, sạch, chuyên nghiệp.
- Hệ thống màu dùng design tokens và CSS variables.
- Hỗ trợ Light Mode, Dark Mode và System Mode.
- Sidebar, header, card, table, form, dialog, drawer đồng bộ token theme.
- Animation nhẹ, nhanh, tôn trọng `prefers-reduced-motion`.
- Layout responsive, hỗ trợ desktop và mobile.
- Ưu tiên cảm giác nhanh, rõ ràng, ít nhiễu thị giác.

## Stack Chính

- React 19
- Vite
- TypeScript
- Tailwind CSS v4
- shadcn-compatible Radix UI primitives
- React Router DOM
- TanStack React Query
- TanStack React Table
- React Hook Form
- Zod
- Zustand
- Axios
- Sonner
- Recharts
- Lucide React
- Motion
- Vaul
- React Select
- React Dropzone
- React Currency Input Field

## Tính Năng Core

### Layout Admin

Core có sẵn hai kiểu layout:

- Vertical layout: sidebar bên trái, header trên content.
- Horizontal layout: menu chính nằm ngang trong header.

Layout được điều khiển realtime từ Appearance Settings và lưu vào `localStorage`.

Các phần layout chính:

- Sidebar desktop fixed.
- Mobile drawer menu dùng Vaul.
- Header sticky có blur nhẹ.
- Breadcrumb theo route.
- User dropdown.
- Notification dropdown.
- Theme toggle.
- Appearance drawer.

### Theme Và Appearance

Core có hệ thống theme hoàn chỉnh:

- Light mode.
- Dark mode.
- System mode theo `prefers-color-scheme`.
- Chống flash theme khi app load.
- Lưu cấu hình vào `localStorage` key `admin-core-appearance`.
- Áp dụng realtime không reload.

Người dùng có thể chỉnh:

- Primary color.
- Layout vertical/horizontal.
- Sidebar mode.
- Header fixed/static.
- Border radius.
- Density.
- Light/Dark/System theme.

Các token quan trọng:

- `background`
- `foreground`
- `card`
- `popover`
- `primary`
- `secondary`
- `muted`
- `accent`
- `border`
- `input`
- `ring`
- `destructive`
- `success`
- `warning`
- `sidebar`
- `header`
- `surface`

### Animation System

Core tích hợp animation nhẹ cho dashboard:

- Page transition.
- Sidebar collapse/expand.
- Drawer mobile/settings.
- Dialog và alert dialog.
- Dropdown menu.
- Table row enter/hover.
- Card hover.
- Dashboard stat cards.
- Empty state icon.
- Loading skeleton.

Animation dùng config chung tại:

```txt
src/config/animation.config.ts
```

Reduced motion được xử lý tại:

```txt
src/hooks/use-reduced-motion.ts
```

### Data Table

Core có bảng dữ liệu dùng chung bằng TanStack React Table:

```txt
src/components/table/app-data-table.tsx
```

Hỗ trợ:

- Column config.
- Custom cell render.
- Loading state.
- Empty state.
- Error state.
- Search.
- Sorting.
- Server-side pagination.
- Column visibility.
- Row selection.
- Bulk action slot.
- Row actions.
- Sticky header optional.
- Responsive overflow.
- Status/date/currency column helpers.

Column helpers nằm tại:

```txt
src/types/table.ts
```

Các helper chính:

- `createTextColumn`
- `createStatusColumn`
- `createDateColumn`
- `createCurrencyColumn`
- `createActionsColumn`
- `createSelectColumn`

### Forms

Core dùng React Hook Form và Zod cho toàn bộ form.

Form components dùng chung:

```txt
src/components/form/
```

Bao gồm:

- Input.
- Textarea.
- Select.
- React Select.
- Checkbox.
- Switch.
- Date picker.
- Upload.
- Currency input.

Các form production nên:

- Dùng schema Zod.
- Không tự quản lý validation thủ công.
- Hiển thị error dưới field.
- Disable submit khi mutation đang chạy.
- Gọi API qua feature hooks, không gọi trực tiếp trong page.

### CRUD Module Mẫu

Core có module Users làm chuẩn CRUD:

```txt
src/features/users/
```

Module này thể hiện đầy đủ pattern:

- API client riêng trong feature.
- React Query hooks.
- Zod schema.
- TypeScript types.
- List page.
- Create page.
- Edit page.
- Detail page.
- Server-side search/sort/pagination.
- Status badge.
- Row actions.
- Confirm delete.
- Toast success/error.

Đây là module tham chiếu để tạo Products, Orders, Transactions, Reports hoặc các module business khác.

### Profile Module

Core có module Profile:

```txt
src/features/profile/
```

Bao gồm:

- Profile page hai tab.
- Thông tin cá nhân.
- Avatar upload.
- Change password.
- Password strength indicator.
- Show/hide password.
- Logout all devices qua confirm dialog.
- React Query hooks.
- Zod validation.

### Pages Có Sẵn

Core đã có các màn hình nền tảng:

- Login.
- Forgot password.
- Dashboard overview.
- Users list.
- User create/edit/detail.
- Settings.
- Appearance settings.
- Profile.
- Notifications.
- Activity log.
- Table demo.
- Form demo.
- Chart demo.
- Component preview.
- Empty state.
- Maintenance.
- Error 403.
- Error 404.
- Error 500.

## Cấu Trúc Thư Mục

```txt
src/
  app/
    providers/
    routes/
  components/
    appearance/
    chart/
    common/
    core/
    form/
    motion/
    table/
    ui/
  config/
  features/
    auth/
    dashboard/
    profile/
    users/
  hooks/
  layouts/
  lib/
  stores/
  types/
```

## Luồng Kiến Trúc

Core tuân theo luồng rõ ràng:

```txt
Route/Page
  -> Feature Hook
    -> Feature API
      -> Shared API Client
```

Quy tắc:

- Page chỉ compose UI và gọi hooks.
- Không gọi API trực tiếp trong page.
- API nằm trong `src/features/<module>/api`.
- Query/mutation hooks nằm trong `src/features/<module>/hooks`.
- Schema nằm trong `schemas`.
- Type nằm trong `types`.
- Component business nằm trong `components`.
- Route đăng ký tại `src/app/routes/index.tsx`.

## Cách Chạy

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Preview build:

```bash
npm run preview
```

Hiện project chưa có script `npm run test`.

## Cách Thêm Module CRUD Mới

Ví dụ thêm module Products:

```txt
src/features/products/
  api/
    products.api.ts
  components/
    product-form.tsx
    products-table.tsx
  hooks/
    use-products.ts
  pages/
    products-page.tsx
    product-create-page.tsx
    product-edit-page.tsx
    product-detail-page.tsx
  schemas/
    product.schema.ts
  types/
    product.types.ts
```

Các bước:

1. Tạo API client trong `api`.
2. Tạo React Query hooks trong `hooks`.
3. Tạo Zod schema trong `schemas`.
4. Tạo TypeScript model trong `types`.
5. Dùng form components chung để build form.
6. Dùng `AppDataTable` để build list.
7. Dùng confirm dialog cho action nguy hiểm.
8. Dùng Sonner toast trong mutation hooks.
9. Thêm route vào `src/app/routes/index.tsx`.
10. Thêm menu item vào `src/config/menu.config.ts`.
11. Thêm permission nếu cần vào `src/config/permission.config.ts`.

## Quy Ước Mở Rộng

- Không duplicate table/form riêng cho từng module nếu core component đã đáp ứng.
- Không hardcode màu trong component, dùng token theme.
- Không tạo toast system mới, dùng Sonner.
- Không tạo confirm dialog riêng, dùng shared confirm flow.
- Không đưa business logic vào layout.
- Không để table/form core phụ thuộc domain cụ thể.
- Không lưu password hoặc secret trong state lâu hơn cần thiết.
- Với mutation nguy hiểm, luôn confirm trước khi gọi API.

## Giá Trị Của Core

Admin React Core giúp đội dự án:

- Khởi tạo dashboard nhanh hơn.
- Giữ kiến trúc feature nhất quán.
- Giảm duplicate UI và business plumbing.
- Dễ thêm module CRUD mới.
- Dễ đổi theme/layout theo yêu cầu khách hàng.
- Có sẵn pattern cho bảng, form, query, mutation, confirm, toast, profile và settings.
- Giữ UI chuyên nghiệp, nhẹ và dễ bảo trì.

Core này phù hợp làm nền cho nhiều hệ thống admin khác nhau, từ nội bộ vận hành đến sản phẩm SaaS có nhiều tenant, phân quyền và dữ liệu dạng bảng.

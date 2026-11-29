# API and Integration Notes

The application is designed around server-owned operations. Browser code must not receive Supabase service-role keys or payment secrets.

## Core resources

- `profiles`, `business_accounts`, `addresses`
- `categories`, `brands`, `products`, `product_images`
- `orders`, `order_items`, `payments`
- `quotations`, `quotation_items`, `quotation_attachments`
- `inventory_movements`, `suppliers`, `purchase_orders`
- `delivery_records`, `delivery_notes`
- `procurement_enquiries`, `procurement_documents`
- `support_tickets`, `support_messages`
- `audit_logs`, `notifications`, `site_settings`

## Recommended Next.js server routes

- `POST /api/checkout` validates prices and stock, creates an order, and reserves inventory in a transaction.
- `POST /api/payments/mpesa/stk-push` creates a pending payment before invoking Daraja.
- `POST /api/payments/mpesa/callback` verifies callback provenance and updates only the matching transaction.
- `POST /api/quotations` creates a reference, stores attachments and sends acknowledgement.
- `POST /api/quotations/[id]/send` generates and emails a PDF.
- `POST /api/quotations/[id]/decision` accepts or declines a sent quotation.
- `GET /api/orders/[id]` checks customer ownership or staff role.
- `POST /api/inventory/move` records stock changes and the audit trail atomically.

## Callback safety

Only confirmed Daraja callback data may mark a payment successful. Require server-side verification, idempotency keys and reconciliation records. Never update an order as paid merely after initiating STK Push.

## Future integration boundary

Keep Daraja, SMS, email, WhatsApp and PDF providers behind service interfaces so deployments can replace providers without changing UI components.

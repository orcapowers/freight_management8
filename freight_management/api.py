
import frappe

@frappe.whitelist()
def create_subcontractor_pi(job: str):
    pi = frappe.new_doc('Purchase Invoice')
    pi.supplier = frappe.db.get_single_value('Buying Settings', 'supplier') or 'Test Supplier'
    pi.update({'custom_job_reference': job})
    pi.append('items', {'item_name': 'Freight Service', 'qty': 1, 'rate': 0})
    pi.insert(ignore_permissions=True)
    return pi.name

@frappe.whitelist()
def create_sales_invoice(job: str):
    si = frappe.new_doc('Sales Invoice')
    si.customer = frappe.db.get_single_value('Selling Settings', 'customer') or 'Test Customer'
    si.update({'custom_job_reference': job})
    si.append('items', {'item_name': 'Freight Service', 'qty': 1, 'rate': 0})
    si.insert(ignore_permissions=True)
    return si.name


// Set naming series based on Mode; add action buttons
frappe.ui.form.on('Job', {
  refresh(frm) {
    if (!frm.doc.__islocal) {
      frm.add_custom_button('Create Subcontractor PI', () => {
        frappe.call({
          method: 'freight_management.freight_management.api.create_subcontractor_pi',
          args: { job: frm.doc.name },
          callback: (r) => {
            if (r.message) frappe.set_route('Form', 'Purchase Invoice', r.message);
          },
        });
      }, 'Actions');

      frm.add_custom_button('Create Sales Invoice', () => {
        frappe.call({
          method: 'freight_management.freight_management.api.create_sales_invoice',
          args: { job: frm.doc.name },
          callback: (r) => {
            if (r.message) frappe.set_route('Form', 'Sales Invoice', r.message);
          },
        });
      }, 'Actions');
    }
  },

  mode(frm) {
    const m = frm.doc.mode;
    const map = { 'Sea': 'SEA-.YYYY.-.####', 'Air': 'AIR-.YYYY.-.####', 'Land': 'LND-.YYYY.-.####', 'Courier': 'CR-.YYYY.-.####' };
    if (map[m]) frm.set_value('naming_series', map[m]);
  }
});

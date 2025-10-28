
frappe.ui.form.on('Job Costing Item', {
    qty(frm, cdt, cdn) { calc(cdt, cdn); },
    cost_rate(frm, cdt, cdn) { calc(cdt, cdn); },
    sales_rate(frm, cdt, cdn) { calc(cdt, cdn); },
    exchange_rate(frm, cdt, cdn) { calc(cdt, cdn); },
});
function calc(cdt, cdn) {
    const r = frappe.get_doc(cdt, cdn);
    const ex = r.exchange_rate || 1;
    frappe.model.set_value(cdt, cdn, 'cost_amount', (r.qty||0)*(r.cost_rate||0)*ex);
    frappe.model.set_value(cdt, cdn, 'sales_amount', (r.qty||0)*(r.sales_rate||0)*ex);
}

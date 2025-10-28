
app_name = "freight_management"
app_title = "Freight Management"
app_publisher = "Logicon Technologies"
app_description = "Freight and logistics workflow for ERPNext"
app_email = "support@example.com"
app_license = "MIT"
app_version = "0.3.1"

fixtures = [
    {"doctype": "Print Format", "filters": [["module", "=", "Freight Management"]]}
]

doctype_js = {
    "Job": "public/js/job.js",
    "Job Costing Item": "public/js/job_costing_item.js"
}

override_whitelisted_methods = {}

export default function AutomationWebsite() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h1 className="text-4xl font-bold">
            Automation Services for Busy Teams
          </h1>

          <h1 className="text-4xl font-bold text-red-600 mt-4">
            🚀 AUTOMATION WEBSITE IS LIVE
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl">
            I help businesses automate Excel, Google Sheets, reports,
            dashboards, and PPTs using Python, VBA, and modern tools.
          </p>

          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg">
            Get a Free Consultation
          </button>
        </div>
      </section>
{/* Services Section */}
<section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-3xl font-semibold">Services</h2>

  <div className="mt-8 grid gap-6 md:grid-cols-3">
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">Excel Automation</h3>
      <p className="mt-2 text-gray-600">
        Automated reports, formulas, VBA scripts, and dashboards.
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">Reporting & Dashboards</h3>
      <p className="mt-2 text-gray-600">
        Daily / weekly reports generated automatically from raw data.
      </p>
    </div>

    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">PPT & Doc Automation</h3>
      <p className="mt-2 text-gray-600">
        Auto-create presentations from Excel, CSVs, or databases.
      </p>
    </div>
  </div>
</section>
{/* Pricing Section */}
<section className="bg-white">
  <div className="max-w-6xl mx-auto px-6 py-16">
    <h2 className="text-3xl font-semibold">Pricing</h2>
    <p className="mt-2 text-gray-600">
      Transparent starting prices. Final cost depends on complexity.
    </p>

    <div className="mt-8 grid gap-6 md:grid-cols-3">
      <div className="rounded-xl border p-6">
        <h3 className="text-lg font-semibold">Starter Automation</h3>
        <p className="mt-2 text-gray-600">
          Small Excel or report automation
        </p>
        <p className="mt-4 text-2xl font-bold">₹5,000+</p>
      </div>

      <div className="rounded-xl border p-6">
        <h3 className="text-lg font-semibold">Business Automation</h3>
        <p className="mt-2 text-gray-600">
          Multi-step workflows, dashboards, PPT automation
        </p>
        <p className="mt-4 text-2xl font-bold">₹15,000+</p>
      </div>

      <div className="rounded-xl border p-6">
        <h3 className="text-lg font-semibold">Custom Automation</h3>
        <p className="mt-2 text-gray-600">
          End-to-end automation tailored to your business
        </p>
        <p className="mt-4 text-2xl font-bold">Custom</p>
      </div>
    </div>
  </div>
</section>

      {/* Contact Section */}
      <section className="bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h3 className="text-2xl font-semibold">
            Ready to automate your work?
          </h3>

          <p className="mt-3 text-gray-600 max-w-xl">
            Tell me what you want to automate and I’ll get back to you within 24 hours.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="mailto:yourname@email.com"
              className="px-6 py-3 bg-black text-white rounded-lg"
            >
              Email Me
            </a>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="px-6 py-3 bg-green-600 text-white rounded-lg"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

    </main>
    
  );
}

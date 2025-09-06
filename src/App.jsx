import React, { useRef, useState } from 'react'
import InvoiceForm from './components/InvoiceForm'
import InvoicePreview from './components/InvoicePreview'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function App() {
  const [formData, setFormData] = useState({
    invoiceNo: '',
    invoiceDate: '',
    billedTo: { name: '', address: '', country: '' },
    servicedBy: {
      name: 'Tyanem Authority',
      address: 'Dhaka, Bangladesh'
    }
  })

  const [items, setItems] = useState([])
  const [paymentMethod, setPaymentMethod] = useState('')

  // hidden/visible preview ref for PDF capture
  const previewRef = useRef(null)

  const handleGeneratePdf = async () => {
    // নিশ্চিত হয়ে নিই প্রিভিউ DOM রেডি আছে
    const node = previewRef.current
    if (!node) return

    const canvas = await html2canvas(node, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    })
    const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF('p', 'pt', 'a4')
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    // fit image to width, keep aspect
    const imgWidth = pageWidth
    const imgHeight = canvas.height * (imgWidth / canvas.width)

    let y = 0
    if (imgHeight <= pageHeight) {
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
    } else {
      // multi-page if content exceeds one page
      let heightLeft = imgHeight
      while (heightLeft > 0) {
        pdf.addImage(imgData, 'PNG', 0, y, imgWidth, imgHeight)
        heightLeft -= pageHeight
        if (heightLeft > 0) {
          pdf.addPage()
          y -= pageHeight
        }
      }
    }

    const filename = `${formData.invoiceNo || 'invoice'}.pdf`
    pdf.save(filename)
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-extrabold mb-6">Tyanem — Invoice Builder</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Form */}
        <div>
          <InvoiceForm
            formData={formData}
            setFormData={setFormData}
            items={items}
            setItems={setItems}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            onGeneratePdf={handleGeneratePdf}
          />
        </div>

        {/* Right: Live preview (same layout as PDF) */}
        <div>
          <div className="bg-white rounded-2xl shadow p-4">
            <div className="text-sm text-gray-500 mb-2">Live Preview</div>
            <div className="overflow-auto border rounded-xl">
              <InvoicePreview
                ref={previewRef}
                formData={formData}
                items={items}
                paymentMethod={paymentMethod}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import React, { forwardRef, useMemo } from 'react'

const InvoicePreview = forwardRef(function InvoicePreview(
  { formData, items, paymentMethod },
  ref
) {
  const subtotal = useMemo(
    () => items.reduce((s, it) => s + (Number(it.price) || 0), 0),
    [items]
  )
  const tax = useMemo(() => +(subtotal * 0.00).toFixed(2), [subtotal])
  const total = useMemo(() => +(subtotal + tax).toFixed(2), [subtotal, tax])

  return (
    <div ref={ref} className="bg-white text-gray-900 p-8 w-[800px] mx-auto">



      {/* Top header */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col items-left justify-center mt-5">
          <div className="text-xl mt-5 font-bold">INVOICE NO: <span className="font-semibold">{formData.invoiceNo || 'TYA-XXXX'}</span></div>
          <div className="border-t-2 border-green-600 my-2" />
          <div className="text-xl font-bold">INVOICE DATE: <span className="font-semibold">{formData.invoiceDate || 'mm/dd/yyyy'}</span></div>
        </div>
        <div className="text-right">
          <img src="/Tyanem_Logo_Dark.png" alt="logo" className="w-20 h-20 object-contain ml-auto" />
          <div className="font-extrabold text-xl">Tyanem</div>
          <div className="text-sm">auth@tyanem.com</div>
        </div>
      </div>






      {/* divider */}
      <div className="h-1 bg-green-600 my-4" />






      {/* Parties */}
      <div className="grid grid-cols-2 gap-20 mt-8">
        <div>
          <div className="font-semibold mb-2">Billed To</div>
          <div className="text-sm leading-6">
            <div>{formData.billedTo.name || 'Name'}</div>
            <div className="whitespace-pre-wrap">{formData.billedTo.address || 'Address'}</div>
            <div>{formData.billedTo.country || 'Country'}</div>
          </div>
        </div>
        <div>
          <div className="font-semibold mb-2">Serviced By</div>
          <div className="text-sm leading-6">
            <div>{formData.servicedBy.name}</div>
            <div className="whitespace-pre-wrap">{formData.servicedBy.address}</div>
          </div>
        </div>
      </div>







      {/* Items table */}
      <div className="mt-8">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-green-700 to-orange-600 text-white">
            <tr>
              <th className="text-left px-3 py-2">Sl No.</th>
              <th className="text-left px-3 py-2">Description</th>
              <th className="text-right px-3 py-2">Validity</th>
              <th className="text-right px-3 py-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-3 py-4 text-center text-gray-500">No items</td>
              </tr>
            ) : (
            items.map(it => (
              <tr key={it.id} className="border-b border-gray-200 last:border-b-0">
                <td className="px-3 py-2 align-top">{it.sl}</td>
                <td className="px-3 py-2 align-top">{it.description}</td>
                <td className="px-3 py-2 text-right align-top">{it.validity}</td>
                <td className="px-3 py-2 text-right align-top">৳ {Number(it.price || 0).toFixed(2)}</td>
              </tr>
            ))
        )}
          </tbody>
        </table>

        {/* light divider under each item (no borders around table) */}
        {items.map(it => (
          <div key={it.id + '-div'} className="h-[1px] bg-gray-200" />
        ))}
      </div>





      {/* Totals */}
      <div className="mt-6 flex justify-end">
        <div className="text-right">
          <div>Sub Total: <span className="font-semibold">৳ {subtotal.toFixed(2)}</span></div>
          <div>Tax (0%): <span className="font-semibold">৳ {tax.toFixed(2)}</span></div>
        </div>
      </div>




      {/* INVOICE TOTAL */}
      <div className="mt-6 grid grid-cols-2 items-end">
        <div className="text-4xl font-extrabold">INVOICE TOTAL</div>
        <div className="text-right text-4xl font-extrabold">৳ {total.toFixed(2)}</div>
      </div>


      <div className="h-1 bg-green-600 my-4" />




      {/* Payment + Terms */}
      <div className="gap-1 flex flex-col">
          <div className="font-semibold mb-2">Payment Method: <span className="text-sm">{paymentMethod || 'Credit Card'}</span></div>
          <div className="font-semibold mb-2">Terms & Condition: <span className="text-sm">Payment will not be refundable.</span></div>
      </div>




      {/* Signature */}
      <div className="mt-12 flex justify-end">
        <div className="text-right">
          <div className="h-px bg-gray-300 mb-1" />
          <img src="/signature.png" alt="signature" className="h-10 object-contain ml-auto -mt-9" />
          <div className="text-sm">Authorised Signature</div>
        </div>
      </div>
    </div>
  )
})

export default InvoicePreview

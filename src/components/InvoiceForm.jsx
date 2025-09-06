import React, { useMemo } from 'react'
import { ITEM_CATALOG } from '../data/items'

export default function InvoiceForm({
  formData,
  setFormData,
  items,
  setItems,
  paymentMethod,
  setPaymentMethod,
  onGeneratePdf
}) {

  const subtotal = useMemo(
    () => items.reduce((s, it) => s + (Number(it.price) || 0), 0),
    [items]
  )
  const tax = useMemo(() => +(subtotal * 0.00).toFixed(2), [subtotal])
  const total = useMemo(() => +(subtotal + tax).toFixed(2), [subtotal, tax])

  const handleTopChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const addItem = () => {
    setItems(prev => ([
      ...prev,
      { id: crypto.randomUUID(), sl: prev.length + 1, description: '', validity: '', price: '' }
    ]))
  }

  const removeItem = (id) => {
    const filtered = items.filter(i => i.id !== id)
    // re-index sl numbers
    setItems(filtered.map((it, idx) => ({ ...it, sl: idx + 1 })))
  }

  const onDescChange = (id, value) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, description: value } : it))
  }

  const onDescSelect = (id, value) => {
    const found = ITEM_CATALOG.find(x => x.description === value)
    if (found) {
      setItems(prev => prev.map(it => it.id === id
        ? { ...it, description: found.description, validity: found.validity, price: found.price }
        : it))
    }
  }

  const onFieldChange = (id, field, value) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, [field]: value } : it))
  }

  const suggestions = (q) => {
    if (!q) return []
    const s = q.toLowerCase()
    return ITEM_CATALOG
      .filter(x => x.description.toLowerCase().includes(s))
      .slice(0, 6)
  }

  return (
    <div className="space-y-6">





      {/* Invoice details */}
      <div className="bg-white rounded-2xl shadow p-4 md:p-6">
        <h2 className="text-lg font-semibold mb-4">Invoice Details</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Invoice No</label>
            <input
              name="invoiceNo"
              value={formData.invoiceNo}
              onChange={handleTopChange}
              placeholder="TYA-XXXX"
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring w-full"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">Invoice Date</label>
            <input
              type="date"
              name="invoiceDate"
              value={formData.invoiceDate}
              onChange={handleTopChange}
              placeholder="Demo: 2025-09-06"
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring w-full"
            />
          </div>
        </div>
      </div>










      {/* Parties */}
      <div className="bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Billed To</h3>
            <div className="space-y-3">
              <input
                className="border rounded-xl px-3 py-2 w-full"
                placeholder="Name"
                value={formData.billedTo.name}
                onChange={e => setFormData(p => ({ ...p, billedTo: { ...p.billedTo, name: e.target.value } }))}
              />
              <textarea
                className="border rounded-xl px-3 py-2 w-full"
                placeholder="Address"
                rows={3}
                value={formData.billedTo.address}
                onChange={e => setFormData(p => ({ ...p, billedTo: { ...p.billedTo, address: e.target.value } }))}
              />
              <input
                className="border rounded-xl px-3 py-2 w-full"
                placeholder="Country"
                value={formData.billedTo.country}
                onChange={e => setFormData(p => ({ ...p, billedTo: { ...p.billedTo, country: e.target.value } }))}
              />
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Serviced By</h3>
            <div className="space-y-3 opacity-90">
              <input className="border rounded-xl px-3 py-2 w-full bg-gray-100" value={formData.servicedBy.name} readOnly />
              <textarea className="border rounded-xl px-3 py-2 w-full bg-gray-100" rows={3} value={formData.servicedBy.address} readOnly />
            </div>
            <p className="text-xs text-gray-500 mt-1">Note: Company fields are fixed (non-editable).</p>
          </div>
        </div>
      </div>








      {/* Items table */}
      <div className="bg-white rounded-2xl shadow p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Items</h3>
          <button onClick={addItem} className="no-print px-3 py-2 rounded-xl bg-black text-white">
            Add Item
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
              <tr>
                <th className="text-left px-3 py-2">Sl No.</th>
                <th className="text-left px-3 py-2">Description</th>
                <th className="text-left px-3 py-2">Validity</th>
                <th className="text-left px-3 py-2">Price</th>
                <th className="text-left px-3 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} className="border-b last:border-b-0">
                  <td className="px-3 py-2">{it.sl}</td>
                  <td className="px-3 py-2">
                    <div className="relative">
                      <input
                        className="border rounded-xl px-3 py-2 w-full"
                        value={it.description}
                        placeholder="Type to search..."
                        onChange={e => onDescChange(it.id, e.target.value)}
                        onBlur={e => onDescSelect(it.id, e.target.value)}
                      />
                      {/* simple dropdown suggestions */}
                      {it.description && suggestions(it.description).length > 0 && (
                        <div className="absolute z-20 bg-white border rounded-xl mt-1 w-full shadow max-h-40 overflow-auto">
                          {suggestions(it.description).map(sug => (
                            <div
                              key={sug.description}
                              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                              onMouseDown={() => onDescSelect(it.id, sug.description)}
                            >
                              {sug.description}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      className="border rounded-xl px-3 py-2 w-full"
                      value={it.validity}
                      placeholder="e.g., 30 days"
                      onChange={e => onFieldChange(it.id, 'validity', e.target.value)}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      className="border rounded-xl px-3 py-2 w-full"
                      value={it.price}
                      placeholder="0"
                      onChange={e => onFieldChange(it.id, 'price', e.target.value)}
                    />
                  </td>
                  <td className="px-3 py-2">
                    <button
                      className="no-print text-red-600 font-medium"
                      onClick={() => removeItem(it.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-gray-500 py-6">
                    No items yet. Click “Add Item”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Payment method */}
        <div className="mt-6">
          <label className="text-sm text-gray-600 mb-1 block">Payment Method</label>
          <input
            className="border rounded-xl px-3 py-2 w-full"
            placeholder="e.g., Credit Card"
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value)}
          />
        </div>

        {/* Totals (live) */}
        <div className="mt-6 flex justify-end">
          <div className="text-right">
            <div>Sub Total: <span className="font-semibold">৳ {subtotal.toFixed(2)}</span></div>
            <div>Tax (0%): <span className="font-semibold">৳ {tax.toFixed(2)}</span></div>
            <div className="text-lg mt-1">Total: <span className="font-bold">৳ {total.toFixed(2)}</span></div>
          </div>
        </div>

        {/* Generate button */}
        <div className="mt-6 flex justify-end">
          <button
            className="no-print px-4 py-2 rounded-xl bg-indigo-600 text-white"
            onClick={onGeneratePdf}
          >
            Generate Invoice PDF
          </button>
        </div>
      </div>
    </div>
  )
}

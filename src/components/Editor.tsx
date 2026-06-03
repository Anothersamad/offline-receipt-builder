import type { BusinessDoc, DocType, LineItem, Party } from "../types";
import { emptyItem } from "../defaults";
import { CURRENCIES } from "../currencies";

interface Props {
  doc: BusinessDoc;
  onChange: (doc: BusinessDoc) => void;
}

export function Editor({ doc, onChange }: Props) {
  const set = (patch: Partial<BusinessDoc>) => onChange({ ...doc, ...patch });

  const setParty = (key: "from" | "to", patch: Partial<Party>) =>
    onChange({ ...doc, [key]: { ...doc[key], ...patch } });

  const setItem = (id: string, patch: Partial<LineItem>) =>
    onChange({
      ...doc,
      items: doc.items.map((it) => (it.id === id ? { ...it, ...patch } : it)),
    });

  const addItem = () => onChange({ ...doc, items: [...doc.items, emptyItem()] });

  const removeItem = (id: string) =>
    onChange({ ...doc, items: doc.items.filter((it) => it.id !== id) });

  const onLogo = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set({ logo: String(reader.result) });
    reader.readAsDataURL(file);
  };

  const isInvoice = doc.type === "invoice";

  return (
    <div className="editor">
      <fieldset className="field-group">
        <legend>Document</legend>
        <div className="seg">
          {(["invoice", "receipt"] as DocType[]).map((t) => (
            <button
              key={t}
              type="button"
              className={doc.type === t ? "seg-btn active" : "seg-btn"}
              onClick={() => set({ type: t })}
            >
              {t === "invoice" ? "Invoice" : "Receipt"}
            </button>
          ))}
        </div>
        <div className="row">
          <label>
            Number
            <input
              value={doc.number}
              onChange={(e) => set({ number: e.target.value })}
            />
          </label>
          <label>
            Currency
            <select
              value={doc.currency}
              onChange={(e) => set({ currency: e.target.value })}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="row">
          <label>
            Date
            <input
              type="date"
              value={doc.date}
              onChange={(e) => set({ date: e.target.value })}
            />
          </label>
          {isInvoice && (
            <label>
              Due date
              <input
                type="date"
                value={doc.dueDate}
                onChange={(e) => set({ dueDate: e.target.value })}
              />
            </label>
          )}
        </div>
        <div className="row">
          <label>
            Logo
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onLogo(e.target.files?.[0])}
            />
          </label>
          <label>
            Accent color
            <input
              type="color"
              value={doc.accentColor}
              onChange={(e) => set({ accentColor: e.target.value })}
            />
          </label>
        </div>
        {doc.logo && (
          <button type="button" className="link-btn" onClick={() => set({ logo: null })}>
            Remove logo
          </button>
        )}
      </fieldset>

      <fieldset className="field-group">
        <legend>From (your business)</legend>
        <PartyFields party={doc.from} onChange={(p) => setParty("from", p)} />
      </fieldset>

      <fieldset className="field-group">
        <legend>{isInvoice ? "Bill to (client)" : "Received from (client)"}</legend>
        <PartyFields party={doc.to} onChange={(p) => setParty("to", p)} />
      </fieldset>

      <fieldset className="field-group">
        <legend>Line items</legend>
        {doc.items.map((item) => (
          <div className="item-row" key={item.id}>
            <input
              className="item-desc"
              placeholder="Description"
              value={item.description}
              onChange={(e) => setItem(item.id, { description: e.target.value })}
            />
            <input
              className="item-num"
              type="number"
              min="0"
              step="1"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) =>
                setItem(item.id, { quantity: parseFloat(e.target.value) || 0 })
              }
            />
            <input
              className="item-num"
              type="number"
              min="0"
              step="0.01"
              placeholder="Unit price"
              value={item.unitPrice}
              onChange={(e) =>
                setItem(item.id, { unitPrice: parseFloat(e.target.value) || 0 })
              }
            />
            <button
              type="button"
              className="icon-btn"
              aria-label="Remove item"
              onClick={() => removeItem(item.id)}
              disabled={doc.items.length === 1}
            >
              ×
            </button>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addItem}>
          + Add item
        </button>
      </fieldset>

      <fieldset className="field-group">
        <legend>Totals</legend>
        <div className="row">
          <label>
            Tax rate (%)
            <input
              type="number"
              min="0"
              step="0.1"
              value={doc.taxRate}
              onChange={(e) => set({ taxRate: parseFloat(e.target.value) || 0 })}
            />
          </label>
          <label>
            Discount (%)
            <input
              type="number"
              min="0"
              step="0.1"
              value={doc.discountRate}
              onChange={(e) => set({ discountRate: parseFloat(e.target.value) || 0 })}
            />
          </label>
        </div>
        <div className="row">
          <label>
            Amount paid
            <input
              type="number"
              min="0"
              step="0.01"
              value={doc.amountPaid}
              onChange={(e) => set({ amountPaid: parseFloat(e.target.value) || 0 })}
            />
          </label>
          {!isInvoice && (
            <label>
              Payment method
              <input
                value={doc.paymentMethod}
                onChange={(e) => set({ paymentMethod: e.target.value })}
              />
            </label>
          )}
        </div>
      </fieldset>

      <fieldset className="field-group">
        <legend>Notes & payment details</legend>
        <label>
          Notes
          <textarea
            rows={2}
            value={doc.notes}
            onChange={(e) => set({ notes: e.target.value })}
          />
        </label>
        {isInvoice && (
          <label>
            Payment details
            <textarea
              rows={3}
              value={doc.paymentInfo}
              onChange={(e) => set({ paymentInfo: e.target.value })}
            />
          </label>
        )}
      </fieldset>
    </div>
  );
}

function PartyFields({
  party,
  onChange,
}: {
  party: Party;
  onChange: (patch: Partial<Party>) => void;
}) {
  return (
    <>
      <label>
        Name
        <input value={party.name} onChange={(e) => onChange({ name: e.target.value })} />
      </label>
      <div className="row">
        <label>
          Email
          <input
            value={party.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </label>
        <label>
          Phone
          <input
            value={party.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </label>
      </div>
      <label>
        Address
        <textarea
          rows={2}
          value={party.address}
          onChange={(e) => onChange({ address: e.target.value })}
        />
      </label>
    </>
  );
}

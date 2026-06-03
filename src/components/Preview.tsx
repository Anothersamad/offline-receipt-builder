import type { BusinessDoc } from "../types";
import { computeTotals } from "../calc";
import { formatMoney } from "../currencies";

interface Props {
  doc: BusinessDoc;
}

function formatDate(value: string): string {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function Preview({ doc }: Props) {
  const totals = computeTotals(doc);
  const isInvoice = doc.type === "invoice";
  const title = isInvoice ? "INVOICE" : "RECEIPT";

  return (
    <div className="page" id="document-page">
      <div className="doc" style={{ "--accent": doc.accentColor } as React.CSSProperties}>
        <header className="doc-header">
          <div className="doc-brand">
            {doc.logo ? (
              <img className="doc-logo" src={doc.logo} alt="Business logo" />
            ) : (
              <div className="doc-logo-placeholder">{doc.from.name.slice(0, 1) || "B"}</div>
            )}
            <div>
              <div className="doc-business-name">{doc.from.name}</div>
              <div className="doc-muted multiline">{doc.from.address}</div>
              {doc.from.email && <div className="doc-muted">{doc.from.email}</div>}
              {doc.from.phone && <div className="doc-muted">{doc.from.phone}</div>}
            </div>
          </div>
          <div className="doc-title-block">
            <div className="doc-title">{title}</div>
            <div className="doc-meta">
              <span className="doc-muted">No.</span>
              <span>{doc.number || "—"}</span>
              <span className="doc-muted">Date</span>
              <span>{formatDate(doc.date)}</span>
              {isInvoice && (
                <>
                  <span className="doc-muted">Due</span>
                  <span>{formatDate(doc.dueDate)}</span>
                </>
              )}
            </div>
          </div>
        </header>

        <section className="doc-billto">
          <div className="doc-muted label">{isInvoice ? "Bill to" : "Received from"}</div>
          <div className="doc-client-name">{doc.to.name}</div>
          <div className="doc-muted multiline">{doc.to.address}</div>
          {doc.to.email && <div className="doc-muted">{doc.to.email}</div>}
          {doc.to.phone && <div className="doc-muted">{doc.to.phone}</div>}
        </section>

        <table className="doc-table">
          <thead>
            <tr>
              <th className="col-desc">Description</th>
              <th className="col-num">Qty</th>
              <th className="col-num">Unit price</th>
              <th className="col-num">Amount</th>
            </tr>
          </thead>
          <tbody>
            {doc.items.map((item) => (
              <tr key={item.id}>
                <td>{item.description || "—"}</td>
                <td className="col-num">{item.quantity}</td>
                <td className="col-num">{formatMoney(item.unitPrice, doc.currency)}</td>
                <td className="col-num">
                  {formatMoney(item.quantity * item.unitPrice, doc.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="doc-totals">
          <div className="totals-grid">
            <span className="doc-muted">Subtotal</span>
            <span>{formatMoney(totals.subtotal, doc.currency)}</span>
            {doc.discountRate > 0 && (
              <>
                <span className="doc-muted">Discount ({doc.discountRate}%)</span>
                <span>-{formatMoney(totals.discountAmount, doc.currency)}</span>
              </>
            )}
            {doc.taxRate > 0 && (
              <>
                <span className="doc-muted">Tax ({doc.taxRate}%)</span>
                <span>{formatMoney(totals.taxAmount, doc.currency)}</span>
              </>
            )}
            <span className="totals-total-label">Total</span>
            <span className="totals-total-value">
              {formatMoney(totals.total, doc.currency)}
            </span>
            {(!isInvoice || doc.amountPaid > 0) && (
              <>
                <span className="doc-muted">Amount paid</span>
                <span>{formatMoney(doc.amountPaid, doc.currency)}</span>
                <span className="totals-total-label">Balance due</span>
                <span className="totals-total-value">
                  {formatMoney(totals.balanceDue, doc.currency)}
                </span>
              </>
            )}
          </div>
        </div>

        {!isInvoice && doc.paymentMethod && (
          <div className="doc-paidvia doc-muted">
            Paid via <strong>{doc.paymentMethod}</strong>
          </div>
        )}

        <footer className="doc-footer">
          {doc.notes && (
            <div className="doc-note">
              <div className="doc-muted label">Notes</div>
              <div className="multiline">{doc.notes}</div>
            </div>
          )}
          {isInvoice && doc.paymentInfo && (
            <div className="doc-note">
              <div className="doc-muted label">Payment details</div>
              <div className="multiline">{doc.paymentInfo}</div>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}

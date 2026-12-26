
import { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

function formatDate(date) {
  if (!date) return "";

  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}

function BarcodeLabel({ product }) {
  const barcodeRef = useRef(null);

  useEffect(() => {
    if (!product || !barcodeRef.current) return;

    try {
      JsBarcode(barcodeRef.current, product.barcode, {
        format: product.barcodeType || "CODE128",
        width: 1.3,
        height: 22,
        displayValue: true,
        fontSize: 8,
        fontOptions: "bold",
        textMargin: 1,
        margin: 0,
        background: "#ffffff",
        lineColor: "#000000",
      });
    } catch (error) {
      console.error("Barcode generation error:", error);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="barcode-label">

      {/* SHOP NAME */}
      <div className="label-shop-name">
        SHENZIL MADEENA GROCERY
      </div>

      {/* PRODUCT NAME */}
      <div className="label-product-name">
        {product.name}
      </div>

      {/* BARCODE */}
      <div className="label-barcode-container">
        <svg ref={barcodeRef}></svg>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="label-details">

        <span>
          {product.weight} {product.weightUnit}
        </span>

        {product.price !== "" && (
          <span>
            AED {Number(product.price).toFixed(2)}
          </span>
        )}

      </div>

      {/* DATES */}
      <div className="label-dates">
        <span>
          MFG: {formatDate(product.productionDate)}
        </span>

        <span>
          EXP: {formatDate(product.expiryDate)}
        </span>
      </div>

    </div>
  );
}

export default BarcodeLabel;

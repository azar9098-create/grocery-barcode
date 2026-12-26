
import { useState } from "react";
import BarcodeLabel from "./components/BarcodeLabel";
import {
  generateBarcode,
  validateBarcode,
} from "./utils/barcode";

const initialForm = {
  name: "",
  barcode: "",
  productionDate: "",
  expiryDate: "",
  price: "",
  weight: "",
  weightUnit: "g",
  quantity: 1,
};

function App() {
  const [barcodeMode, setBarcodeMode] = useState("generate");
  const [barcodeType, setBarcodeType] = useState("CODE128");

  const [form, setForm] = useState(initialForm);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Barcode mode handler
  const handleModeChange = (e) => {
    const mode = e.target.value;

    setBarcodeMode(mode);
    setError("");

    if (mode === "generate") {
      setBarcodeType("CODE128");

      setForm((prev) => ({
        ...prev,
        barcode: "",
      }));
    }
  };

  // Generate barcode
  const handleGenerate = (e) => {
    e.preventDefault();
    setError("");

    // Product name validation
    if (!form.name.trim()) {
      setError("Please enter product name.");
      return;
    }

    // Weight validation
    if (
      form.weight === "" ||
      !Number.isFinite(Number(form.weight)) ||
      Number(form.weight) <= 0
    ) {
      setError("Please enter a valid product weight.");
      return;
    }

    // PRICE IS MANDATORY
    if (
      form.price.trim() === "" ||
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      setError("Please enter a valid product price greater than AED 0.");
      return;
    }

    // Production date validation
    if (!form.productionDate) {
      setError("Please select production date.");
      return;
    }

    // Expiry date validation
    if (!form.expiryDate) {
      setError("Please select expiry date.");
      return;
    }

    // Date comparison
    if (form.expiryDate < form.productionDate) {
      setError("Expiry date cannot be before production date.");
      return;
    }

    // Quantity validation
    const quantity = Number(form.quantity);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 500
    ) {
      setError("Quantity must be between 1 and 500.");
      return;
    }

    // Barcode generation or validation
    let barcode;

    if (barcodeMode === "generate") {
      barcode = generateBarcode();
    } else {
      barcode = form.barcode.trim();

      const barcodeError = validateBarcode(
        barcode,
        barcodeType
      );

      if (barcodeError) {
        setError(barcodeError);
        return;
      }
    }

    // Product information
    const productData = {
      ...form,
      name: form.name.trim(),
      barcode,
      barcodeType:
        barcodeMode === "generate" ? "CODE128" : barcodeType,
      weight: Number(form.weight),
      price: Number(form.price),
      quantity,
    };

    setProduct(productData);
    setShowPreview(true);
  };

  // Close preview popup
  const handleClosePreview = () => {
    setShowPreview(false);
  };

  // Print labels
  const handlePrint = () => {
    if (!product) return;

    window.print();
  };

  // Reset form
  const handleReset = () => {
    setForm(initialForm);
    setBarcodeMode("generate");
    setBarcodeType("CODE128");
    setProduct(null);
    setError("");
    setShowPreview(false);
  };

  // Styling classes
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const sectionClass =
    "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7";

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">

      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-10">

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <span className="text-2xl">▥</span>
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                Shenzil Madeena
              </h1>

              <p className="text-xs font-medium text-slate-500">
                Grocery Barcode Generator
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-emerald-700">
              Ready to print
            </span>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1500px] px-5 py-8 lg:px-10 lg:py-10">

        {/* PAGE TITLE */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Barcode management
          </p>

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Create Product Labels
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter product information, configure your barcode,
            and print professional grocery labels.
          </p>
        </div>

        <form onSubmit={handleGenerate}>

          {/* TWO COLUMN GRID */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            {/* LEFT COLUMN */}
            <section className={sectionClass}>

              <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  <span>▤</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Product Information
                  </h3>

                  <p className="text-xs text-slate-500">
                    Enter the details of your grocery product
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                {/* PRODUCT NAME */}
                <div>
                  <label className={labelClass}>
                    Product Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Basmati Rice"
                    className={inputClass}
                  />
                </div>

                {/* WEIGHT */}
                <div>
                  <label className={labelClass}>
                    Product Weight <span className="text-red-500">*</span>
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="number"
                      name="weight"
                      value={form.weight}
                      onChange={handleChange}
                      placeholder="Enter weight"
                      min="0"
                      step="any"
                      className={inputClass}
                    />

                    <select
                      name="weightUnit"
                      value={form.weightUnit}
                      onChange={handleChange}
                      className={`${inputClass} max-w-32`}
                    >
                      <option value="g">Grams (g)</option>
                      <option value="kg">Kilograms (kg)</option>
                    </select>
                  </div>
                </div>

                {/* PRICE - MANDATORY */}
                <div>
                  <label className={labelClass}>
                    Product Price <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
                      AED
                    </span>

                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="Enter product price"
                      min="0.01"
                      step="0.01"
                      required
                      className={`${inputClass} pl-16`}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Product price is required.
                  </p>
                </div>

                {/* QUANTITY */}
                <div>
                  <label className={labelClass}>
                    Number of Labels
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    min="1"
                    max="500"
                    className={inputClass}
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    You can print between 1 and 500 labels.
                  </p>
                </div>

              </div>
            </section>

            {/* RIGHT COLUMN */}
            <section className={sectionClass}>

              <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl text-purple-600">
                  <span>▥</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Barcode Configuration
                  </h3>

                  <p className="text-xs text-slate-500">
                    Choose barcode type and product dates
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                {/* BARCODE MODE */}
                <div>
                  <label className={labelClass}>
                    Barcode Mode
                  </label>

                  <select
                    value={barcodeMode}
                    onChange={handleModeChange}
                    className={inputClass}
                  >
                    <option value="generate">
                      Generate New Barcode
                    </option>

                    <option value="existing">
                      Enter Existing Barcode
                    </option>
                  </select>
                </div>

                {/* EXISTING BARCODE */}
                {barcodeMode === "existing" && (
                  <>
                    <div>
                      <label className={labelClass}>
                        Barcode Format
                      </label>

                      <select
                        value={barcodeType}
                        onChange={(e) =>
                          setBarcodeType(e.target.value)
                        }
                        className={inputClass}
                      >
                        <option value="CODE128">CODE128</option>
                        <option value="EAN13">EAN-13</option>
                        <option value="EAN8">EAN-8</option>
                      </select>
                    </div>

                    <div>
                      <label className={labelClass}>
                        Existing Barcode Number
                      </label>

                      <input
                        type="text"
                        name="barcode"
                        value={form.barcode}
                        onChange={handleChange}
                        placeholder="Enter barcode number"
                        className={inputClass}
                      />
                    </div>
                  </>
                )}

                {/* DATE GRID */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Production Date
                      <span className="text-red-500"> *</span>
                    </label>

                    <input
                      type="date"
                      name="productionDate"
                      value={form.productionDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Expiry Date
                      <span className="text-red-500"> *</span>
                    </label>

                    <input
                      type="date"
                      name="expiryDate"
                      value={form.expiryDate}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* LABEL SIZE */}
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-blue-900">
                        Thermal Label Size
                      </p>

                      <p className="mt-1 text-xs text-blue-700">
                        Configured for your label printer
                      </p>
                    </div>

                    <div className="rounded-lg bg-white px-4 py-2 text-sm font-extrabold text-blue-700 shadow-sm">
                      50 × 25 mm
                    </div>
                  </div>
                </div>

              </div>
            </section>

          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
              <span className="text-lg">!</span>
              {error}
            </div>
          )}

          {/* ACTION BAR */}
          <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">

            <div>
              <p className="font-bold text-slate-800">
                Ready to create your label?
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Check your information before generating.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={handleReset}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-[0.98]"
              >
                <span>▥</span>
                Generate Barcode
              </button>

            </div>
          </div>

        </form>
      </main>

      {/* BARCODE PREVIEW MODAL */}
      {showPreview && product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              handleClosePreview();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Label generated
                </p>

                <h2
                  id="preview-title"
                  className="mt-1 text-xl font-extrabold text-slate-900"
                >
                  Barcode Preview
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClosePreview}
                aria-label="Close preview"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-600 transition hover:bg-red-100 hover:text-red-600"
              >
                ×
              </button>

            </div>

            {/* MODAL BODY */}
            <div className="p-6">

              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6">

                <p className="mb-5 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                  Actual label preview · 50 × 25 mm
                </p>

                <div className="flex justify-center overflow-x-auto">
                  <div className="bg-white shadow-md">
                    <BarcodeLabel product={product} />
                  </div>
                </div>

              </div>

              {/* PRODUCT SUMMARY */}
              <div className="mt-5 grid grid-cols-2 gap-3">

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Product
                  </p>

                  <p className="mt-1 truncate text-sm font-bold text-slate-800">
                    {product.name}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Barcode
                  </p>

                  <p className="mt-1 break-all text-sm font-bold text-slate-800">
                    {product.barcode}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Weight
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {product.weight} {product.weightUnit}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Product Price
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    AED {product.price.toFixed(2)}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">
                    Number of labels
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {product.quantity}
                  </p>
                </div>

              </div>

              {/* MODAL BUTTONS */}
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={handleClosePreview}
                  className="flex-1 rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                >
                  Back to Edit
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-700"
                >
                  Print {product.quantity} Labels
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* PRINT AREA */}
      {product && (
        <div className="print-area">
          {Array.from(
            { length: product.quantity },
            (_, index) => (
              <BarcodeLabel
                key={index}
                product={product}
              />
            )
          )}
        </div>
      )}

    </div>
  );
}

export default App;

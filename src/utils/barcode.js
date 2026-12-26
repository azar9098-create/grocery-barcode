export const generateBarcode = () => {
  return `20${Date.now()}`;
};

const isValidEAN = (value) => {
  const digits = value.split("").map(Number);

  const checkDigit = digits.pop();

  const sum = digits.reduce((total, digit, index) => {
    const positionFromRight = digits.length - index;

    return total + digit * (positionFromRight % 2 === 0 ? 3 : 1);
  }, 0);

  return (10 - (sum % 10)) % 10 === checkDigit;
};

export const validateBarcode = (value, type) => {
  if (!value.trim()) {
    return "Please enter a barcode";
  }

  if (type === "EAN13") {
    if (!/^\d{13}$/.test(value)) {
      return "EAN-13 requires 13 digits";
    }

    if (!isValidEAN(value)) {
      return "Invalid EAN-13 check digit";
    }
  }

  if (type === "EAN8") {
    if (!/^\d{8}$/.test(value)) {
      return "EAN-8 requires 8 digits";
    }

    if (!isValidEAN(value)) {
      return "Invalid EAN-8 check digit";
    }
  }

  if (
    type === "CODE128" &&
    !/^[\x20-\x7E]+$/.test(value)
  ) {
    return "Invalid CODE128 characters";
  }

  return null;
};
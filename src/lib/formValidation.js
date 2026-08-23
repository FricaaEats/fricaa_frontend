import {
  runValidators,
  validateName,
  validateEmail,
  validatePhone,
  validateAddressLine,
  validateCity,
  validatePostalCode,
  validateSelect,
  validateLicenseNumber,
  validateMinOrder,
  validateDaysSelected,
} from "./validators.js";

export function validateCookStep1(form) {
  return runValidators(form, {
    firstName: (v) => validateName(v, "First name"),
    lastName: (v) => validateName(v, "Last name"),
    email: validateEmail,
    phone: validatePhone,
    pickupStreet: (v) => validateAddressLine(v, "Pickup street address"),
    pickupCity: (v) => validateCity(v, "City"),
    pickupPostalCode: validatePostalCode,
  });
}

export function validateCookStep3(form) {
  return runValidators(form, {
    turnaround: (v) => validateSelect(v, "turnaround time"),
    minOrder: validateMinOrder,
    availableDays: validateDaysSelected,
  });
}

export function validateDriverForm(form) {
  return runValidators(form, {
    firstName: (v) => validateName(v, "First name"),
    lastName: (v) => validateName(v, "Last name"),
    email: validateEmail,
    phone: validatePhone,
    vehicleType: (v) => validateSelect(v, "vehicle type"),
    licenseNumber: validateLicenseNumber,
  });
}

export function validateCheckoutForm(form) {
  return runValidators(form, {
    name: (v) => validateName(v, "Full name"),
    email: validateEmail,
    phone: validatePhone,
    address: (v) => validateAddressLine(v, "Delivery address"),
  });
}

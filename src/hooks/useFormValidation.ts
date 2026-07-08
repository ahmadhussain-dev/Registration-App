import { Contact } from "lucide-react";
import { useState } from "react";

export const useFormValidation = () => {
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
    contact: "",
  });

  const validateField = (
    field: string,
    value: string,
    formData: any
  ) => {
    let error = "";

    switch (field) {
      case "name":
        if (!value.trim()) error = "Name is required";
        else if (value.length < 3)
          error = "Minimum 3 characters";
        break;

      case "contact":
  if (!/^03\d{9}$/.test(value))
    error = "Enter a valid contact number (e.g. 03001234567)";
  break;

      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email";
        break;

      case "password":
        if (value.length < 8)
          error = "Minimum 8 characters";
        break;

      case "confirmpassword":
        if (value !== formData.password)
          error = "Passwords do not match";
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  return {
    errors,
    validateField,
  };
};
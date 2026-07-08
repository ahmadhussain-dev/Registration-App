"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import FormInput from "../components/ui/FormInput";
import { useFormValidation } from "@/hooks/useFormValidation";
import {
  UserPen,
  Mail,
  Contact,
  Key,
  Eye,
  EyeOff,
} from "lucide-react";

interface RegistrationFormData {
  name: string;
  email: string;
  contact: string;
  password: string;
  confirmpassword: string;
}

export default function RegisterEdit() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const index = Number(searchParams.get("index"));

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState<RegistrationFormData>({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmpassword: "",
  });

  const { errors, validateField } = useFormValidation();

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users[index]) {
      setFormData(users[index]);
    }
  }, [index]);

  const handleInputChange = (
    field: keyof RegistrationFormData,
    value: string
  ) => {
    const updatedData = {
      ...formData,
      [field]: value,
    };

    setFormData(updatedData);

    validateField(field, value, updatedData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmpassword) {
      alert("Passwords do not match");
      return;
    }

    if (Object.values(errors).some(Boolean)) {
      alert("Please fix the errors.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    users[index] = formData;

    localStorage.setItem("users", JSON.stringify(users));

    alert("User Updated Successfully!");

    router.push("/users");
  };

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-3">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-lg border border-gray-200 p-8">

        <div className="text-center mb-5">
          <h2 className="text-2xl font-bold">
            Edit Account
          </h2>

          <p className="text-sm text-gray-600 mt-1">
            Modify your profile settings
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <FormInput
            id="name"
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) =>
              handleInputChange("name", e.target.value)
            }
            required
            icon={<UserPen className="w-4 h-4 text-gray-400" />}
            error={errors.name}
          />

          <FormInput
            id="email"
            type="email"
            label="Email Address"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              handleInputChange("email", e.target.value)
            }
            required
            icon={<Mail className="w-4 h-4 text-gray-400" />}
            error={errors.email}
          />

          <FormInput
            id="contact"
            label="Contact"
            placeholder="Enter your contact number"
            value={formData.contact}
            onChange={(e) =>
              handleInputChange("contact", e.target.value)
            }
            required
            icon={<Contact className="w-4 h-4 text-gray-400" />}
            error={errors.contact}
          />

          <FormInput
            id="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              handleInputChange("password", e.target.value)
            }
            required
            icon={<Key className="w-4 h-4 text-gray-400" />}
            rightIcon={
              showPassword ? (
                <Eye className="w-4 h-4 text-gray-400" />
              ) : (
                <EyeOff className="w-4 h-4 text-gray-400" />
              )
            }
            onRightIconClick={() =>
              setShowPassword(!showPassword)
            }
            error={errors.password}
          />

          <FormInput
            id="confirmpassword"
            type={showConfirmPassword ? "text" : "password"}
            label="Confirm Password"
            placeholder="Confirm Password"
            value={formData.confirmpassword}
            onChange={(e) =>
              handleInputChange(
                "confirmpassword",
                e.target.value
              )
            }
            required
            icon={<Key className="w-4 h-4 text-gray-400" />}
            rightIcon={
              showConfirmPassword ? (
                <Eye className="w-4 h-4 text-gray-400" />
              ) : (
                <EyeOff className="w-4 h-4 text-gray-400" />
              )
            }
            onRightIconClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            error={errors.confirmpassword}
          />

          <button
            type="submit"
            className="w-full rounded-md bg-black py-3 font-semibold text-white hover:bg-gray-800"
          >
            Save Changes
          </button>

        </form>
      </div>
    </div>
  );
}
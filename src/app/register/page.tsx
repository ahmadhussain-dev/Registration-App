'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "../components/ui/FormInput";
import { useFormValidation } from "@/hooks/useFormValidation";
import {
  UserPen,
  Mail,
  Contact,
  Key,
  EyeOff,
  Eye,
} from "lucide-react";
import { warnOptionHasBeenDeprecated } from "next/dist/server/config";

interface RegistrationFormData {
  name: string;
  contact: string;
  email: string;
  password: string;
  confirmpassword: string;
}

const Registration = () => {
  const router = useRouter();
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (formData.password !== formData.confirmpassword) {
    alert("Passwords do not match");
    return;
  }

  if (Object.values(errors).some(Boolean)) {
    alert("Please fix the validation errors.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  users.push(formData);

  localStorage.setItem("users", JSON.stringify(users));

  alert("User Registered Successfully!");

 router.push("/users");

  setFormData({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmpassword: "",
   
  });
};
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-3">
      <div className="w-full max-w-sm rounded-xl bg-white shadow-lg border border-gray-200 p-8">

        <div className="text-center mb-5">
          <h2 className="text-2xl font-bold text-gray-900">Join Our Job Portal ⛓️‍💥✨
          </h2>
          <p className="text-sm text-gray-400">Create your account to get started</p>
         
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <FormInput
            id="name"
            label="Full Name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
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
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
            icon={<Mail className="w-4 h-4 text-gray-400" />}
            error={errors.email}
          />

          <FormInput
            id="contact"
            label="Contact"
            placeholder="Enter your contact number"
            value={formData.contact}
            onChange={(e) => handleInputChange("contact", e.target.value)}
            required
            icon={<Contact className="w-4 h-4 text-gray-400" />}
            error={errors.contact}
          />

          <FormInput
            id="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            placeholder="Create a strong password"
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            required
            icon={<Key className="w-4 h-4 text-gray-400" />}
            rightIcon={
              showPassword ? (
                <Eye className="w-4 h-4 text-gray-400" />
              ) : (
                <EyeOff className="w-4 h-4 text-gray-400" />
              )
            }
            onRightIconClick={() => setShowPassword((prev) => !prev)}
            error={errors.password}
          />

          <FormInput
            id="confirmpassword"
            type={showConfirmPassword ? "text" : "password"}
            label="Confirm Password"
            placeholder="Confirm your password"
            value={formData.confirmpassword}
            onChange={(e) =>
              handleInputChange("confirmpassword", e.target.value)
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
              setShowConfirmPassword((prev) => !prev)
            }
            error={errors.confirmpassword}
          />

          <button
            type="submit"
            className="w-full rounded-md bg-black py-3 font-semibold text-white transition hover:bg-gray-800"
          >Register
          </button>

          <p className="text-center text-sm text-gray-500">
            Want to see Users?{" "}
            <a
              href="/users"
              className="font-semibold text-black hover:underline"
            >
              Click Here
            </a>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Registration;


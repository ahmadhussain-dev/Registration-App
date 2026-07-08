"use client";

import React, { memo, ReactNode } from "react";


interface FormInputProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  required?: boolean;
  error?: string;
  icon?: ReactNode; // Left icon
  rightIcon?: ReactNode; // Right icon
  onRightIconClick?: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;}

const FormInput = ({
  id = "",
  type = "text",
  label = "",
  placeholder = "",
  value,
  onChange,
  required = false,
  icon = null,
  rightIcon = null,
  onRightIconClick,
  error,

}: FormInputProps) => {
  return (
    <div className="flex flex-col space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-black">
        {label}
      </label>

      <div className="relative rounded-md text-gray-700 shadow-sm">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          
          className={`w-full ${
            icon ? "pl-10" : "pl-3"
          } ${
            rightIcon ? "pr-10" : "pr-3"
          } py-2 border rounded-md ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />

        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
          >
            {rightIcon}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};


export default memo(FormInput);

"use client";
import { useState } from "react";
import {
  FieldError,
  useFormContext,
  UseFormRegisterReturn,
} from "react-hook-form";

interface LinedTextareaProps {
  id: string;
  register: UseFormRegisterReturn;
  placeholder?: string;
  maxLength?: number;
  lineCount?: number;
  lineHeight?: number;
  error?: FieldError;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  labelClass?: string;
}

function LinedTextarea({
  id,
  register,
  placeholder,
  maxLength = 380,
  lineCount = 6,
  lineHeight = 25,
  error,
  className = "",
  label = "Details*:",
  labelClass,
  style = {},
}: LinedTextareaProps) {
  const { clearErrors } = useFormContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [textValue, setTextValue] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSave = () => {
    // Sync textarea value to react-hook-form field
    register.onChange({ target: { value: textValue } });
    handleCloseModal();
  };

  return (
    <div className={` ${className}`}>
      <label
        htmlFor={id}
        className={`pl-2 block font-semibold border-b border-black ${labelClass}`}
        style={{ color: "#000" }}
      >
        <span className="title block">{label}</span>
      </label>

      <div
        className="relative w-full h-full"
        style={{
          maxHeight: `${
            ((id === "incidentDetails" ? lineCount + 3 : lineCount) + 1) *
            lineHeight
          }px`,
        }}
      >
        {/* Paragraph that shows text value */}
        <p
          onClick={handleOpenModal}
          className="w-full h-full max-w-full max-h-full text-sm p-2 pt-0 bg-transparent resize-none focus:outline-none leading-[25px] tracking-wide cursor-pointer break-words whitespace-pre-wrap overflow-hidden"
          style={style}
        >
          <span className="title block">{textValue || placeholder}</span>
        </p>

        {/* Horizontal lines */}
        {Array.from({ length: lineCount }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 border-t border-black"
            style={{
              top: `${(i + 1) * lineHeight}px`,
            }}
          ></div>
        ))}

        {/* Error message */}
        {error && (
          <p className="absolute right-0 -top-0 text-red-500 text-xs">
            {error.message}
          </p>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white w-[600px] max-w-full rounded-lg shadow-lg p-5 relative">
              <h2 className="text-lg font-semibold mb-3">Edit Content</h2>

              <textarea
                id={id}
                {...register}
                value={textValue}
                autoFocus
                onChange={(e) => {
                  setTextValue(e.target.value);
                  clearErrors(id);
                }}
                placeholder={placeholder}
                maxLength={maxLength}
                className={`w-full min-h-[200px] text-sm p-2 border border-gray-300 rounded-md resize-none focus:outline-none`}
                style={{
                  lineHeight: "25px",
                  overflow: "auto",
                  whiteSpace: "pre-wrap",
                }}
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 bg-[#333232] text-white rounded hover:bg-[#444343]"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LinedTextarea;

// import { FieldError, UseFormRegisterReturn } from "react-hook-form";

// interface LinedTextareaProps {
//   id: string;
//   register: UseFormRegisterReturn;
//   placeholder?: string;
//   maxLength?: number;
//   lineCount?: number;
//   lineHeight?: number;
//   error?: FieldError;
//   className?: string;
//   style?: React.CSSProperties;
// }

// function LinedTextarea({
//   id,
//   register,
//   placeholder = "type here",
//   maxLength = 380,
//   lineCount = 6,
//   lineHeight = 25,
//   error,
//   // style = {},
//   className = "",
// }: LinedTextareaProps) {
//   console.log({
//     id: id,
//     register: register,
//     maxlength: maxLength,
//     linecount: lineCount,
//     lineheight: lineHeight,
//   });
//   return (
//     <div className="relative w-full h-full">
//       <textarea
//         id={id}
//         {...register}
//         placeholder={placeholder}
//         className={`w-full h-full text-sm p-2 pt-0 bg-transparent resize-none focus:outline-none leading-[35px] tracking-wide ${className}`}
//         style={{
//           // height: "200px",
//           lineHeight: "25px",
//           overflow: "visible",
//           whiteSpace: "pre-wrap",
//         }}
//         maxLength={maxLength}
//       />

//       <p className="w-full h-full text-sm p-2 pt-0 bg-transparent resize-none focus:outline-none leading-[25px] tracking-wide"></p>

//       {/* Horizontal lines */}
//       {Array.from({ length: lineCount }).map((_, i) => (
//         <div
//           key={i}
//           className="absolute left-0 right-0 border-t border-black"
//           style={{
//             top: `${(i + 1) * lineHeight}px`,
//           }}
//         ></div>
//       ))}

//       {/* Error message */}
//       {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
//     </div>
//   );
// }

// export default LinedTextarea;

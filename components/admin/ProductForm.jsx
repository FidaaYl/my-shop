// components/admin/ProductForm.jsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productFormSchema } from "@/lib/validations/product.schemas";
import { useRouter } from "next/navigation";
import { Input } from "@/components/common/Input";
import { Button } from "@/components/common/Button";
import { useState } from "react";
import { FiUpload, FiX, FiCheck, FiAlertCircle } from "react-icons/fi";
import Image from "next/image";
import { createClient } from "@/lib/utils/supabase/client"; // ✅ Client-side supabase

export default function ProductForm({ action, categories, initialData }) {
  const router = useRouter();
  const isEditing = !!initialData?.id;
  const [imagePreview, setImagePreview] = useState(
    initialData?.image_url || ""
  );
  const [formError, setFormError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const supabase = createClient(); // ✅ Client-side supabase instance

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      price: initialData?.price || "",
      image_url: initialData?.image_url || "",
      status: initialData?.status || "draft",
      category_id: initialData?.category_id?.toString() || "",
    },
  });

  const watchedImageUrl = watch("image_url");

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setValue("image_url", url);
    setImagePreview(url);
    setSelectedFile(null); // Clear file selection
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setValue("image_url", ""); // Clear URL field
    }
  };

  // ✅ Client-side image upload function
  const uploadImage = async (file) => {
    try {
      console.log(
        `Uploading file: ${file.name} Size: ${file.size} Type: ${file.type}`
      );

      // Check authentication
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        throw new Error("User not authenticated");
      }

      // Generate unique filename
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}_${Math.random()
        .toString(36)
        .substring(2)}.${fileExt}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from("product_images")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) {
        console.error("Upload error:", error);
        throw error;
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("product_images").getPublicUrl(fileName);

      console.log("Upload successful:", publicUrl);
      return publicUrl;
    } catch (error) {
      console.error("Upload failed:", error);
      throw error;
    }
  };

  // ✅ Enhanced form submission with client-side upload
  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    const formData = new FormData(event.target);

    // Validate required fields
    const name = formData.get("name");
    const price = formData.get("price");
    const categoryId = formData.get("category_id");

    if (!name || !price || !categoryId) {
      setFormError(
        "Please fill in all required fields: Name, Price, and Category"
      );
      return;
    }

    // Validate price
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < 0) {
      setFormError("Please enter a valid price (0 or greater)");
      return;
    }

    try {
      let finalImageUrl = formData.get("image_url");

      // ✅ Handle file upload on client-side if file is selected
      if (selectedFile) {
        setIsUploading(true);
        try {
          finalImageUrl = await uploadImage(selectedFile);
          setIsUploading(false);
        } catch (uploadError) {
          setIsUploading(false);
          setFormError(`Image upload failed: ${uploadError.message}`);
          return;
        }
      }

      // Create new FormData with the uploaded image URL
      const finalFormData = new FormData();
      finalFormData.append("name", name);
      finalFormData.append("description", formData.get("description") || "");
      finalFormData.append("price", price);
      finalFormData.append("image_url", finalImageUrl || "");
      finalFormData.append("category_id", categoryId);
      finalFormData.append("status", formData.get("status") || "draft");

      if (isEditing) {
        finalFormData.append("id", initialData.id);
      }

      // ✅ Call server action with final data (no file upload needed)
      const result = await action(finalFormData);
      if (result?.error) {
        setFormError(result.error);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setFormError("An unexpected error occurred. Please try again.");
    }
  };

  const isFormSubmitting = isSubmitting || isUploading;

  return (
    <form onSubmit={handleFormSubmit} className="space-y-8">
      {isEditing && <input type="hidden" name="id" value={initialData.id} />}

      {formError && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
            <FiAlertCircle className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm font-medium">{formError}</p>
          </div>
        </div>
      )}

      {isUploading && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <p className="text-sm font-medium">Uploading image...</p>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          Product Name *
        </label>
        <Input
          id="name"
          name="name"
          {...register("name")}
          placeholder="Enter product name"
          className="w-full"
          error={errors.name}
          required
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Describe your product..."
          defaultValue={initialData?.description || ""}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
        />
        {errors.description && (
          <p className="text-sm text-red-500 flex items-center gap-1">
            <FiAlertCircle className="h-4 w-4" />
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="price"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
        >
          Price *
        </label>
        <Input
          id="price"
          name="price"
          type="number"
          step="0.01"
          min="0"
          {...register("price")}
          placeholder="0.00"
          className="w-full"
          error={errors.price}
          required
        />
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
          Product Image
        </label>
        {imagePreview && (
          <div className="relative inline-block">
            <Image
              src={imagePreview}
              alt="Product preview"
              width={200}
              height={200}
              className="rounded-lg border border-gray-200 dark:border-gray-600 object-cover"
            />
            <button
              type="button"
              onClick={() => {
                setImagePreview("");
                setValue("image_url", "");
                setSelectedFile(null);
              }}
              className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
          <div className="text-center">
            <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
            <div className="mt-4">
              <label htmlFor="image_file" className="cursor-pointer">
                <span className="text-blue-600 hover:text-blue-500 font-medium">
                  Upload an image
                </span>
                <input
                  id="image_file"
                  name="image_file"
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                  disabled={isUploading}
                />
              </label>
              <p className="text-gray-500 text-sm mt-1">
                PNG, JPEG, WebP up to 10MB
              </p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-600" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">
              Or paste image URL
            </span>
          </div>
        </div>
        <Input
          type="url"
          name="image_url"
          placeholder="https://example.com/image.jpg"
          {...register("image_url")}
          onChange={handleImageUrlChange}
          className="w-full"
          error={errors.image_url}
          disabled={isUploading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="status"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={initialData?.status || "draft"}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            disabled={isUploading}
          >
            <option value="published">📢 Published</option>
            <option value="draft">📝 Draft</option>
          </select>
        </div>
        <div className="space-y-2">
          <label
            htmlFor="category_id"
            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
          >
            Category *
          </label>
          <select
            id="category_id"
            name="category_id"
            defaultValue={initialData?.category_id?.toString() || ""}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            required
            disabled={isUploading}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id.toString()}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.category_id && (
            <p className="text-sm text-red-500 flex items-center gap-1">
              <FiAlertCircle className="h-4 w-4" />
              {errors.category_id.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="order-2 sm:order-1"
          disabled={isFormSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isFormSubmitting}
          className="order-1 sm:order-2 flex items-center gap-2"
        >
          {isFormSubmitting ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <FiCheck className="h-4 w-4" />
          )}
          {isUploading
            ? "Uploading image..."
            : isSubmitting
            ? isEditing
              ? "Updating..."
              : "Creating..."
            : isEditing
            ? "Update Product"
            : "Create Product"}
        </Button>
      </div>
    </form>
  );
}

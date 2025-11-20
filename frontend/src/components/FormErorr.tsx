import { CreateFormValues } from "@/features/createForm";
import { useFormContext, useFormState, type FieldPath } from "react-hook-form";

export function FormError({ name }: { name: FieldPath<CreateFormValues> }) {
  const { control } = useFormContext<CreateFormValues>();
  const { errors } = useFormState({ control, name });
  const err = (errors as unknown as Record<string, { message?: unknown }>)[
    name as string
  ]?.message;
  if (!err) return null;
  return <p className="text-sm text-red-600 mt-1">{String(err)}</p>;
}

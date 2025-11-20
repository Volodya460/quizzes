import { useFormContext, useFieldArray } from "react-hook-form";
import type { QuestionInput } from "@/types/quiz";
import { CreateFormValues } from "@/features/createForm";
import { FormError } from "./FormErorr";

export function QuestionCard({
  index,
  onRemove,
}: {
  index: number;
  onRemove: () => void;
}) {
  const { register, watch, setValue, control } =
    useFormContext<CreateFormValues>();
  const path = `questions.${index}` as const;
  const type = watch(`${path}.type`);

  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
  } = useFieldArray({
    control,
    name: `${path}.options` as const,
  });

  return (
    <div className="border rounded p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <label className="text-sm">Type</label>
          {(() => {
            const typeField = register(`${path}.type`);
            return (
              <select
                className="border rounded px-2 py-1"
                {...typeField}
                onChange={(e) => {
                  // 1) синхронизируем поле type в RHF
                  typeField.onChange(e);
                  // 2) подменяем объект вопроса под вибраний union-тип
                  const t = e.target.value as QuestionInput["type"];
                  if (t === "BOOLEAN") {
                    setValue(
                      path,
                      { type: "BOOLEAN", prompt: "", booleanAnswer: false },
                      {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      }
                    );
                  } else if (t === "INPUT") {
                    setValue(
                      path,
                      { type: "INPUT", prompt: "", inputAnswer: "" },
                      {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      }
                    );
                  } else {
                    setValue(
                      path,
                      {
                        type: "CHECKBOX",
                        prompt: "",
                        options: [
                          { text: "", isCorrect: false },
                          { text: "", isCorrect: false },
                        ],
                      },
                      {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      }
                    );
                  }
                }}
              >
                <option value="BOOLEAN">Boolean</option>
                <option value="INPUT">Input</option>
                <option value="CHECKBOX">Checkbox</option>
              </select>
            );
          })()}
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-600 hover:text-red-800"
        >
          Remove
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium">Prompt</label>
        <input
          className="mt-1 w-full border rounded px-3 py-2"
          {...register(`${path}.prompt`)}
        />
        <FormError name={`${path}.prompt`} />
      </div>

      {type === "BOOLEAN" && (
        <div>
          <label className="block text-sm font-medium">Answer</label>
          <select
            className="mt-1 border rounded px-3 py-2"
            {...register(`${path}.booleanAnswer`, {
              setValueAs: (v) => v === "true",
            })}
          >
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        </div>
      )}

      {type === "INPUT" && (
        <div>
          <label className="block text-sm font-medium">Correct Answer</label>
          <input
            className="mt-1 w-full border rounded px-3 py-2"
            {...register(`${path}.inputAnswer`)}
          />
          <FormError name={`${path}.inputAnswer`} />
        </div>
      )}

      {type === "CHECKBOX" && (
        <div className="space-y-2">
          <label className="block text-sm font-medium">Options</label>

          {optionFields.map((opt, optionIndex) => (
            <div key={opt.id} className="flex items-center gap-2">
              <input
                className="flex-1 border rounded px-3 py-2"
                {...register(`${path}.options.${optionIndex}.text`)}
                placeholder={`Option ${optionIndex + 1}`}
              />
              <label className="flex items-center gap-1">
                <input
                  type="checkbox"
                  {...register(`${path}.options.${optionIndex}.isCorrect`)}
                />
                Correct
              </label>
              <button
                type="button"
                className="text-red-600"
                onClick={() => removeOption(optionIndex)}
              >
                x
              </button>
            </div>
          ))}

          <button
            type="button"
            className="underline"
            onClick={() => appendOption({ text: "", isCorrect: false })}
          >
            + Add option
          </button>
          <FormError name={`${path}.options`} />
        </div>
      )}
    </div>
  );
}

import React from "react";
import { useForm, useFieldArray } from "react-hook-form";

export default function App() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      tasks: [{ title: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "tasks",
  });

  const onSubmit = (data) => {
    console.log("Tasks:", data.tasks);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Task List</h2>

      {fields.map((field, index) => (
        <div key={field.id}>
          <input
            placeholder={`Task ${index + 1}`}
            {...register(`tasks.${index}.title`, {
              required: "Task title is required",
            })}
          />

          <button type="button" onClick={() => remove(index)}>
            Remove
          </button>

          {errors.tasks?.[index]?.title && (
            <p>{errors.tasks[index].title.message}</p>
          )}
        </div>
      ))}

      <button type="button" onClick={() => append({ title: "" })}>
        Add task
      </button>

      <button type="submit">Save tasks</button>
    </form>
  );
}
